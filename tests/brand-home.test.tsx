import { createElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import SiteLayout from "../src/components/layout/SiteLayout";
import Home from "../src/pages/Home";

vi.mock("@/lib/supabaseClient", () => ({ supabase: {} }));
vi.mock("@/components/SafeAnalytics", () => ({ SafeAnalytics: () => null }));

async function renderSite(url = "/") {
  const router = createMemoryRouter([{
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "listen", element: <h1>Night Listener</h1> },
    ],
  }], { initialEntries: [url] });
  const stream = await renderToReadableStream(createElement(RouterProvider, { router }));
  await stream.allReady;
  return new Response(stream).text();
}

describe("Stabile USA homepage", () => {
  it("introduces the company before its ventures, creative media, services, and philosophy", async () => {
    const markup = await renderSite();
    const sections = ["home-hero-heading", "ventures-heading", "media-heading", "services-heading", "about-heading"];
    const positions = sections.map((id) => markup.indexOf(`id="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((first, second) => first - second));
    expect(markup).toContain('src="/images/stabile-usa-brand.png" width="1672" height="941"');
    expect(markup).toContain('src="/images/night-listener-brand.png" width="1672" height="941"');
    expect(markup).toMatch(/Flagship venture<\/p><h3>Crime Recordings<\/h3>/);
    expect(markup).toContain("The live preview is in active development.");
    expect(markup).toContain("an independent veterans organization.");
  });

  it("retains the legacy anchors and dedicated listening, membership, and inquiry links", async () => {
    const markup = await renderSite();
    for (const anchor of ["projects", "night-listener", "featured-story", "submit-story"]) {
      expect(markup).toContain(`id="${anchor}"`);
    }
    for (const route of ["/listen", "/join", "/members", "/voice", "/contact", "https://pamelajterrell.com/work-with-me"]) {
      expect(markup).toContain(`href="${route}"`);
    }
    expect(markup).not.toContain("Send magic link");
    expect(markup).toMatch(/<details class="story-disclosure">/);
  });

  it("shows the original responsive Human Experience artwork before Night Listener", async () => {
    const markup = await renderSite();
    const image = markup.match(/<img[^>]*src="\/images\/human-experience-city-hero\.webp"[^>]*>/)?.[0] ?? "";
    expect(image).toContain("/images/human-experience-city-hero-small.webp 836w");
    expect(image).toContain("/images/human-experience-city-hero.webp 1672w");
    expect(image).toContain('width="1672" height="941"');
    expect(image).toContain('loading="lazy"');
    expect(image).toMatch(/alt="[^"]*illuminated apartment windows/);
    expect(markup.indexOf(image)).toBeGreaterThan(markup.indexOf('id="media-heading"'));
    expect(markup.indexOf(image)).toBeLessThan(markup.indexOf('id="night-listener"'));
  });

  it("defers the story form on the homepage and renders it for a legacy submission link", async () => {
    expect(await renderSite()).not.toContain('id="story-body"');
    const markup = await renderSite("/#submit-story");
    expect(markup).toMatch(/<details class="story-disclosure" open="">/);
    expect(markup).toContain('id="story-body"');
    expect(markup).toContain("Keep me anonymous");
  });

  it("links to homepage sections from the primary navigation on a dedicated page", async () => {
    const markup = await renderSite("/listen");
    const navigation = markup.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0];
    for (const section of ["projects", "creative-media", "services", "about"]) {
      expect(navigation).toContain(`href="/#${section}"`);
    }
    expect(navigation).toContain('href="/members"');
    expect(markup).toContain("Send magic link");
  });
});
