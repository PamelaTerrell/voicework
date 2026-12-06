import { useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { STORY_CATEGORIES, STORY_LIMITS, STORY_NAME_PREFERENCES } from "@/lib/storySubmissionFields";

const USE_STORY_API = import.meta.env.VITE_STORY_SUBMISSION_API === "true";
const STORY_UNAVAILABLE = "Your submission could not be sent right now. Please try again.";

export function StorySubmissionForm() {
  const [storyTitle, setStoryTitle] = useState("");
  const [storyCategory, setStoryCategory] = useState("Something I never forgot");
  const [storyBody, setStoryBody] = useState("");
  const [namePreference, setNamePreference] = useState("Keep me anonymous");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [permissionGranted, setPermissionGranted] = useState(false);
  const pendingStory = useRef<{ payload: string; id: string } | null>(null);
  const [storySubmitting, setStorySubmitting] = useState(false);
  const [storyMessage, setStoryMessage] = useState("");

  async function submitStory(website: string) {
    setStoryMessage("");
    if (!storyBody.trim()) {
      setStoryMessage("Please share your story before submitting.");
      return;
    }
    if (!permissionGranted) {
      setStoryMessage("Please review and check the publishing permission before submitting.");
      return;
    }
    setStorySubmitting(true);
    try {
      const story = {
        story_title: storyTitle.trim() || null,
        story_category: storyCategory,
        story_body: storyBody.trim(),
        permission_granted: permissionGranted,
        name_preference: namePreference,
        submitter_name: submitterName.trim() || null,
        submitter_email: submitterEmail.trim() || null,
      };
      if (USE_STORY_API) {
        const payload = JSON.stringify({ ...story, website });
        if (pendingStory.current?.payload !== payload) {
          pendingStory.current = { payload, id: crypto.randomUUID() };
        }
        const response = await fetch("/api/story-submission", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Idempotency-Key": pendingStory.current.id },
          body: payload,
        });
        if (!response.ok) {
          const result: { message?: unknown } | null = await response.json().catch(() => null);
          setStoryMessage(typeof result?.message === "string" ? result.message : STORY_UNAVAILABLE);
          return;
        }
        if (response.status !== 201) {
          setStoryMessage(STORY_UNAVAILABLE);
          return;
        }
      } else {
        const { error } = await supabase.from("story_submissions").insert(story);
        if (error) { setStoryMessage(STORY_UNAVAILABLE); return; }
      }
      setStoryMessage("Thank you for trusting Stabile USA with your story. Your submission was received.");
      pendingStory.current = null;
      setStoryTitle("");
      setStoryCategory("Something I never forgot");
      setStoryBody("");
      setNamePreference("Keep me anonymous");
      setSubmitterName("");
      setSubmitterEmail("");
      setPermissionGranted(false);
    } catch {
      setStoryMessage(STORY_UNAVAILABLE);
    } finally {
      setStorySubmitting(false);
    }
  }

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const website = new FormData(event.currentTarget).get("website");
      void submitStory(typeof website === "string" ? website : "");
    }} className="space-y-5 rounded-3xl border border-white/10 bg-[#0a1a28] p-6 sm:p-9">
      {USE_STORY_API && (
        <div hidden>
          <label htmlFor="story-website">Leave this field empty</label>
          <input id="story-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      )}
      <div>
        <label htmlFor="story-title" className="text-sm font-medium">Story title</label>
        <Input id="story-title" maxLength={STORY_LIMITS.title} value={storyTitle} onChange={(event) => setStoryTitle(event.target.value)} placeholder="Example: What I wish people understood" className="mt-2 border-white/15 bg-black/20 text-white" />
      </div>
      <div>
        <label htmlFor="story-category" className="text-sm font-medium">What kind of story is this?</label>
        <select id="story-category" value={storyCategory} onChange={(event) => setStoryCategory(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-[#030b13] px-3 text-sm text-white">
          {STORY_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="story-body" className="text-sm font-medium">Your experience</label>
        <textarea id="story-body" value={storyBody} onChange={(event) => setStoryBody(event.target.value)} required maxLength={STORY_LIMITS.body} placeholder="Share the story in your own words..." className="mt-2 min-h-[220px] w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-slate-500 focus:border-[#62cbb0]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name-preference" className="text-sm font-medium">Name to use if published</label>
          <select id="name-preference" value={namePreference} onChange={(event) => setNamePreference(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-[#030b13] px-3 text-sm text-white">
            {STORY_NAME_PREFERENCES.map((preference) => <option key={preference}>{preference}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="submitter-name" className="text-sm font-medium">Name for our review (optional)</label>
          <Input id="submitter-name" maxLength={STORY_LIMITS.name} value={submitterName} onChange={(event) => setSubmitterName(event.target.value)} placeholder="Optional" className="mt-2 border-white/15 bg-black/20 text-white" />
        </div>
      </div>
      <div>
        <label htmlFor="submitter-email" className="text-sm font-medium">Email for follow-up (optional)</label>
        <Input id="submitter-email" maxLength={STORY_LIMITS.email} aria-describedby="story-contact-help" type="email" value={submitterEmail} onChange={(event) => setSubmitterEmail(event.target.value)} placeholder="Only if you'd like us to be able to follow up" className="mt-2 border-white/15 bg-black/20 text-white" />
        <p id="story-contact-help" className="mt-2 text-sm leading-6 text-slate-300">By providing an email, you invite us to contact you about this submission. We receive any name or email you enter for review. An anonymous publication preference applies to the published story.</p>
      </div>
      <label className="flex items-start gap-3 rounded-xl border border-white/15 bg-black/20 p-4 text-sm leading-6 text-slate-300">
        <input type="checkbox" checked={permissionGranted} onChange={(event) => setPermissionGranted(event.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>Yes, I give Stabile USA permission to adapt, edit, narrate, and publish this story. I understand that names, locations, and identifying details may be changed.</span>
      </label>
      <Button type="submit" disabled={storySubmitting} className="rounded-full bg-[#62cbb0] px-6 text-[#041723] hover:bg-[#8ce2ca]">{storySubmitting ? "Submitting..." : "Submit your story"}</Button>
      {storyMessage && <p role="status" aria-live="polite" className="text-sm leading-6 text-slate-200">{storyMessage}</p>}
    </form>
  );
}
