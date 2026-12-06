import { useCallback, useEffect, useState } from "react";

export function useContent() {
  const [config, setConfig] = useState(() => {
    let saved = {};
    try {
      saved = {
        url: localStorage.getItem("inspire_sb_url"),
        key: localStorage.getItem("inspire_sb_key"),
      };
    } catch {
      /* Storage may be disabled. */
    }
    return {
      url:
        import.meta.env.VITE_SUPABASE_URL ||
        window.INSPIRE_SUPABASE?.url ||
        saved.url ||
        "",
      key:
        import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
        window.INSPIRE_SUPABASE?.key ||
        saved.key ||
        "",
    };
  });
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [db, setDb] = useState(null);
  useEffect(() => {
    let active = true;
    setDb(null);
    if (config.url && config.key)
      import("@supabase/supabase-js")
        .then(({ createClient }) => {
          if (active) setDb(createClient(config.url, config.key));
        })
        .catch(() => {
          if (active)
            setError(
              "Unable to connect to published content. Please check the Supabase configuration.",
            );
        });
    return () => {
      active = false;
    };
  }, [config]);
  const reload = useCallback(async () => {
    if (!db) return;
    const { data, error } = await db
      .from("site_content")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) {
      setError(
        "Published content is temporarily unavailable. Please contact Inspire for the latest updates.",
      );
      return;
    }
    setRows(data || []);
    setError("");
  }, [db]);
  useEffect(() => {
    let active = true;
    if (!db) return;
    db.from("site_content")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error)
          setError(
            "Published content is temporarily unavailable. Please contact Inspire for the latest updates.",
          );
        else {
          setRows(data || []);
          setError("");
        }
      });
    return () => {
      active = false;
    };
  }, [db]);
  return { db, config, setConfig, rows, error, reload };
}
