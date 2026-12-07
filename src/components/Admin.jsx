import React, { useCallback, useEffect, useState } from "react";

const emptyDraft = {
  id: null,
  kind: "hero",
  title: "",
  description: "",
  image_url: "",
  published: false,
};

const labels = {
  hero: "Homepage photo",
  result: "Student achievement",
  review: "Owner-approved feedback",
  faq: "FAQ answer",
};
const leadsPerPage = 20;
const themeOptions = ["auto", "light", "dark"];

export default function Admin({ content, theme }) {
  const db = content.db;
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(Boolean(db));
  const [items, setItems] = useState([]);
  const [leads, setLeads] = useState([]);
  const [leadCount, setLeadCount] = useState(0);
  const [leadPage, setLeadPage] = useState(0);
  const [leadError, setLeadError] = useState("");
  const [activeTab, setActiveTab] = useState("leads");
  const [draft, setDraft] = useState(emptyDraft);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const loadItems = useCallback(async () => {
    if (!db) return;
    const { data, error } = await db
      .from("site_content")
      .select("id,kind,title,description,image_url,published,created_at")
      .order("created_at", { ascending: false });
    if (error) setStatus(error.message);
    else setItems(data || []);
  }, [db]);

  const loadLeads = useCallback(async (page = 0) => {
    if (!db) return;
    const { data, count, error } = await db
      .from("site_leads")
      .select("id,parent_name,phone,student_class,subject,preferred_time,source,status,created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(page * leadsPerPage, (page + 1) * leadsPerPage - 1);
    if (error) {
      setLeadError("Leads could not load. Run the updated supabase-setup.sql in the Supabase SQL Editor.");
      return;
    }
    setLeads(data || []);
    setLeadCount(count || 0);
    setLeadPage(page);
    setLeadError("");
  }, [db]);

  useEffect(() => {
    if (!db) return;
    let active = true;
    async function verify(nextSession) {
      if (!nextSession) {
        if (active) {
          setSession(null);
          setItems([]);
          setLeads([]);
          setLeadCount(0);
          setChecking(false);
        }
        return;
      }
      const { data: allowed, error } = await db.rpc("is_site_admin");
      if (!active) return;
      if (error || !allowed) {
        await db.auth.signOut();
        setStatus(error ? "Admin setup is incomplete. Run supabase-setup.sql in the project SQL Editor." : "This account does not have admin access.");
        setSession(null);
      } else {
        setSession(nextSession);
        void loadItems();
        void loadLeads(0);
      }
      setChecking(false);
    }
    db.auth.getSession().then(({ data }) => verify(data.session));
    const { data } = db.auth.onAuthStateChange((event, nextSession) => {
      if (event === "SIGNED_OUT") void verify(null);
      if (event === "SIGNED_IN") setTimeout(() => void verify(nextSession), 0);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [db, loadItems, loadLeads]);

  async function signIn(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus("");
    const values = Object.fromEntries(new FormData(form));
    const { error } = await db.auth.signInWithPassword({
      email: values.email.trim(),
      password: values.password,
    });
    if (error) setStatus(error.message);
    form.reset();
    setBusy(false);
  }

  async function save(event) {
    event.preventDefault();
    if (!session) return;
    setBusy(true);
    setStatus("");
    const form = event.currentTarget;
    const file = new FormData(form).get("image");
    let uploadedPath = null;
    try {
      if (file?.size) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10485760)
          throw new Error("Choose a JPEG, PNG, or WebP image smaller than 10 MB.");
        uploadedPath = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "-")}`;
        const { error } = await db.storage.from("site-media").upload(uploadedPath, file);
        if (error) throw error;
      }
      if (draft.kind === "hero" && !uploadedPath && !draft.image_url)
        throw new Error("Choose a homepage photo.");
      const row = {
        kind: draft.kind,
        title: draft.title.trim() || "Homepage hero",
        description: draft.description.trim(),
        image_url: uploadedPath
          ? db.storage.from("site-media").getPublicUrl(uploadedPath).data.publicUrl
          : draft.image_url || null,
        published: draft.published,
      };
      const query = draft.id
        ? db.from("site_content").update(row).eq("id", draft.id)
        : db.from("site_content").insert(row);
      const { error } = await query;
      if (error) throw error;
      await Promise.all([loadItems(), content.reload()]);
      setDraft(emptyDraft);
      form.reset();
      setStatus("Content saved.");
    } catch (error) {
      if (uploadedPath) await db.storage.from("site-media").remove([uploadedPath]);
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    setBusy(true);
    const { error } = await db.from("site_content").delete().eq("id", item.id);
    if (error) setStatus(error.message);
    else {
      if (draft.id === item.id) setDraft(emptyDraft);
      await Promise.all([loadItems(), content.reload()]);
      setStatus("Content deleted.");
    }
    setBusy(false);
  }

  async function updateLeadStatus(lead, nextStatus) {
    setBusy(true);
    const { error } = await db.from("site_leads").update({ status: nextStatus }).eq("id", lead.id);
    if (error) setStatus(error.message);
    else {
      await loadLeads(leadPage);
      setStatus("Lead updated.");
    }
    setBusy(false);
  }

  async function deleteLead(lead) {
    if (!window.confirm(`Delete the enquiry from ${lead.parent_name}?`)) return;
    setBusy(true);
    const { error } = await db.from("site_leads").delete().eq("id", lead.id);
    if (error) setStatus(error.message);
    else {
      await loadLeads(leads.length === 1 && leadPage > 0 ? leadPage - 1 : leadPage);
      setStatus("Lead deleted.");
    }
    setBusy(false);
  }

  return (
    <section className={`section admin-page ${session ? "" : "admin-page--guest"}`} data-theme={theme.active}>
      <div className="wrap">
        <div className="admin-intro">
          <div className="admin-heading">
            <div className="kicker">INSPIRE CONTENT MANAGER</div>
            <h1>Admin panel</h1>
            <p>Manage enquiries and keep your website content current.</p>
          </div>
          <div className="admin-theme-control">
            <span>Appearance</span>
            <div className="admin-theme-options" role="group" aria-label="Admin color theme">
              {themeOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={theme.preference === option}
                  onClick={() => theme.choose(option)}
                >
                  {option === "auto" ? "Auto" : option === "light" ? "Light" : "Dark"}
                </button>
              ))}
            </div>
            <small>{theme.preference === "auto" ? `Following device: ${theme.active}` : `Previewing ${theme.active} mode`}</small>
          </div>
        </div>
        {!db ? (
          <p role="alert">Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY values to .env.local.</p>
        ) : checking ? (
          <p role="status">Checking admin access…</p>
        ) : !session ? (
          <form className="enquiry-form admin-login" onSubmit={signIn}>
            <span className="admin-login-mark" aria-hidden="true">✦</span>
            <h2>Sign in</h2>
            <p>Welcome back. Enter your admin account details.</p>
            <label>
              Admin email
              <input type="email" name="email" autoComplete="username" defaultValue="inspire@admin.com" required />
            </label>
            <label>
              Password
              <input type="password" name="password" autoComplete="current-password" required />
            </label>
            <button className="button orange" disabled={busy}>Sign in</button>
          </form>
        ) : (
          <>
            <div className="admin-toolbar">
              <p>Signed in as {session.user.email}</p>
              <button className="button outline" onClick={async () => {
                const { error } = await db.auth.signOut();
                setStatus(error ? error.message : "Signed out.");
              }}>Sign out</button>
            </div>
            <div className="admin-stats">
              <div><span>Enquiries</span><strong>{leadCount}</strong><small>Received through site forms</small></div>
              <div><span>Published content</span><strong>{items.filter((item) => item.published).length}</strong><small>Visible to visitors</small></div>
              <div><span>Draft content</span><strong>{items.filter((item) => !item.published).length}</strong><small>Ready for review</small></div>
            </div>
            <div className="admin-tabs" role="group" aria-label="Admin sections">
              <button type="button" aria-pressed={activeTab === "leads"} onClick={() => setActiveTab("leads")}>Enquiries</button>
              <button type="button" aria-pressed={activeTab === "content"} onClick={() => setActiveTab("content")}>Website content</button>
            </div>
            {activeTab === "leads" ? (
              <section className="admin-leads" aria-label="Enquiries">
                <div className="admin-section-heading">
                  <div><h2>Captured <span>leads</span></h2><p>Latest submissions from the contact page and enquiry popup.</p></div>
                  <button type="button" className="button outline" disabled={busy} onClick={() => loadLeads(leadPage)}>Refresh</button>
                </div>
                {leadError && <p role="alert" className="admin-alert">{leadError}</p>}
                {!leadError && leads.length === 0 && <div className="admin-empty">No enquiries have been submitted yet.</div>}
                <div className="admin-lead-grid">
                  {leads.map((lead) => <article className="admin-lead-card" key={lead.id}>
                    <div className="admin-lead-top">
                      <div><span className="admin-lead-source">{lead.source === "dialog" ? "Enquiry popup" : "Contact page"}</span><h3>{lead.parent_name}</h3></div>
                      <span className={`admin-status admin-status--${lead.status}`}>{lead.status}</span>
                    </div>
                    <dl>
                      <div><dt>Phone</dt><dd><a href={`tel:${lead.phone}`}>{lead.phone}</a></dd></div>
                      <div><dt>Class</dt><dd>{lead.student_class}</dd></div>
                      <div><dt>Subject</dt><dd>{lead.subject}</dd></div>
                      <div><dt>Preferred time</dt><dd>{lead.preferred_time}</dd></div>
                      <div><dt>Received</dt><dd>{new Date(lead.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</dd></div>
                    </dl>
                    <div className="admin-lead-actions">
                      <label>Status <select value={lead.status} disabled={busy} onChange={(event) => updateLeadStatus(lead, event.target.value)}>
                        <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
                      </select></label>
                      <button type="button" disabled={busy} onClick={() => deleteLead(lead)}>Delete</button>
                    </div>
                  </article>)}
                </div>
                {leadCount > leadsPerPage && <div className="admin-pagination">
                  <button type="button" className="button outline" disabled={busy || leadPage === 0} onClick={() => loadLeads(leadPage - 1)}>Previous</button>
                  <span>Page {leadPage + 1} of {Math.ceil(leadCount / leadsPerPage)}</span>
                  <button type="button" className="button outline" disabled={busy || (leadPage + 1) * leadsPerPage >= leadCount} onClick={() => loadLeads(leadPage + 1)}>Next</button>
                </div>}
              </section>
            ) : (
            <div className="admin-layout">
              <form className="enquiry-form admin-editor" onSubmit={save}>
                <h2>{draft.id ? "Edit content" : "Add content"}</h2>
                <label>
                  Content type
                  <select value={draft.kind} onChange={(event) => setDraft({ ...emptyDraft, kind: event.target.value })}>
                    {Object.entries(labels).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
                  </select>
                </label>
                {draft.kind !== "hero" && <label>
                  {draft.kind === "review" ? "Reviewer name" : draft.kind === "faq" ? "Question" : "Achievement title"}
                  <input value={draft.title} maxLength={100} required onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
                </label>}
                {draft.kind !== "hero" && <label>
                  {draft.kind === "faq" ? "Answer" : draft.kind === "review" ? "Exact review text" : "Achievement details"}
                  <textarea value={draft.description} maxLength={3000} required onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
                </label>}
                {(draft.kind === "hero" || draft.kind === "result") && <label>
                  Image {draft.kind === "result" && "(optional)"}
                  <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
                </label>}
                {draft.image_url && <a href={draft.image_url} target="_blank" rel="noopener noreferrer">View current image</a>}
                <label className="checkbox-label">
                  <input type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} />
                  Publish on site
                </label>
                {draft.published && (draft.kind === "result" || draft.kind === "review") && <label className="checkbox-label">
                  <input type="checkbox" required />
                  I have permission to publish this content.
                </label>}
                <button className="button orange" disabled={busy}>{busy ? "Saving…" : "Save content"}</button>
                {draft.id && <button type="button" className="button outline" onClick={() => setDraft(emptyDraft)}>Cancel edit</button>}
              </form>
              <div className="admin-list">
                <h2>Saved content</h2>
                {items.length === 0 && <p>No content yet.</p>}
                {items.map((item) => <article key={item.id}>
                  <small>{labels[item.kind] || item.kind} · {item.published ? "Published" : "Draft"}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="actions">
                    <button type="button" className="button outline" disabled={busy} onClick={() => setDraft(item)}>Edit</button>
                    <button type="button" className="button outline" disabled={busy} onClick={() => remove(item)}>Delete</button>
                  </div>
                </article>)}
              </div>
            </div>
            )}
          </>
        )}
        <p role="status">{status}</p>
      </div>
    </section>
  );
}
