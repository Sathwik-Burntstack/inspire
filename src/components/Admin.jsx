import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function Admin({ content }) {
  const [open, setOpen] = useState(true);
  const [db, setDb] = useState(content.db);
  const [session, setSession] = useState(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (content.db) setDb(content.db);
  }, [content.db]);
  useEffect(() => {
    if (!db) return;
    db.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = db.auth.onAuthStateChange((_event, next) =>
      setSession(next),
    );
    return () => data.subscription.unsubscribe();
  }, [db]);
  async function signIn(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    try {
      const client = createClient(values.url.trim(), values.key.trim());
      const { error } = await client.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });
      if (error) throw error;
      setDb(client);
      content.setConfig({ url: values.url.trim(), key: values.key.trim() });
      try {
        localStorage.setItem("inspire_sb_url", values.url.trim());
        localStorage.setItem("inspire_sb_key", values.key.trim());
      } catch {
        /* Storage may be disabled. */
      }
      setStatus("Signed in.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function save(event, kind) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setBusy(true);
    setStatus("Saving…");
    try {
      if (!db || !session) throw new Error("Sign in first.");
      let image_url;
      if (kind !== "review") {
        const file = values.image;
        if (
          !file?.size ||
          !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
          file.size > 10485760
        )
          throw new Error(
            "Choose a JPEG, PNG, or WebP image smaller than 10 MB.",
          );
        const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "-")}`;
        const { error } = await db.storage
          .from("site-media")
          .upload(path, file);
        if (error) throw error;
        image_url = db.storage.from("site-media").getPublicUrl(path)
          .data.publicUrl;
      }
      const row = {
        kind,
        title: values.title?.trim() || "Homepage hero",
        description: values.description?.trim() || "",
        published: true,
        ...(image_url ? { image_url } : {}),
      };
      // Review text is shown as owner-shared feedback; Google provenance is reserved for sourced records.
      const { error } = await db.from("site_content").insert(row);
      if (error) throw error;
      await content.reload();
      form.reset();
      setStatus("Published content saved.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="admin-section">
      <div className="wrap">
        <button
          className="textbtn"
          aria-expanded={open}
          aria-controls="admin-panel"
          onClick={() => setOpen(!open)}
        >
          Admin panel
        </button>
        {open && (
          <div id="admin-panel">
            <h2>Content manager</h2>
            {!session ? (
              <form className="enquiry-form" onSubmit={signIn}>
                <div className="admin-grid">
                  <label>
                    Supabase project URL
                    <input
                      type="url"
                      name="url"
                      defaultValue={content.config.url}
                      required
                    />
                  </label>
                  <label>
                    Publishable key
                    <input
                      name="key"
                      defaultValue={content.config.key}
                      required
                    />
                  </label>
                  <label>
                    Admin email
                    <input
                      type="email"
                      name="email"
                      autoComplete="username"
                      required
                    />
                  </label>
                  <label>
                    Password
                    <input
                      type="password"
                      name="password"
                      autoComplete="current-password"
                      required
                    />
                  </label>
                </div>
                <button className="button orange" disabled={busy}>
                  Sign in
                </button>
              </form>
            ) : (
              <>
                <p>Signed in as {session.user.email}</p>
                <button
                  className="button outline"
                  onClick={async () => {
                    const { error } = await db.auth.signOut();
                    setStatus(error ? error.message : "Signed out.");
                  }}
                >
                  Sign out
                </button>
                {[
                  ["hero", "Homepage photo"],
                  ["result", "Student achievement"],
                  ["review", "Owner-approved feedback"],
                ].map(([kind, label]) => (
                  <form
                    key={kind}
                    className="enquiry-form admin-content-form"
                    onSubmit={(event) => save(event, kind)}
                  >
                    <h3>{label}</h3>
                    {kind !== "hero" && (
                      <>
                        <label>
                          {kind === "review" ? "Reviewer name" : "Result title"}
                          <input name="title" required maxLength={100} />
                        </label>
                        <label>
                          {kind === "review"
                            ? "Exact review text"
                            : "Achievement details"}
                          <textarea
                            name="description"
                            required
                            maxLength={3000}
                          />
                        </label>
                      </>
                    )}
                    {kind !== "review" && (
                      <label>
                        Image
                        <input
                          name="image"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          required
                        />
                      </label>
                    )}
                    {kind !== "hero" && (
                      <label className="checkbox-label">
                        <input type="checkbox" required /> I have permission to
                        publish this content.
                      </label>
                    )}
                    <button disabled={busy} className="button orange">
                      {busy ? "Saving…" : `Publish ${label.toLowerCase()}`}
                    </button>
                  </form>
                ))}
              </>
            )}
            <p role="status">{status}</p>
          </div>
        )}
      </div>
    </section>
  );
}
