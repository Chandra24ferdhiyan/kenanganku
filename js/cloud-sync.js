/**
 * Cloud Sync Adapter (Supabase REST API - Zero Extra SDK Required)
 * Allows Chandra & Reva to sync config, memories, likes, voice notes, and bucket list
 * across phones & laptops. Gracefully falls back to localStorage when unconfigured.
 */
(function (window) {
  const CREDS_KEY = 'cr_supabase_creds_v1';
  const ROW_ID = 'main';
  const DEFAULT_CREDS = {
    url: 'https://icyxqsojmblnffubqpii.supabase.co',
    anonKey: 'sb_publishable_lQ-34mFTOTSdPXFR3Hr5cg_BHn9fiLT'
  };

  function getCreds() {
    try {
      const raw = localStorage.getItem(CREDS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.url && parsed.anonKey) {
          return {
            url: parsed.url.replace(/\/+$/, ''),
            anonKey: parsed.anonKey.trim()
          };
        }
      }
    } catch (e) {}
    return DEFAULT_CREDS;
  }

  function saveCreds(url, anonKey) {
    const cleanUrl = (url || '').trim().replace(/\/+$/, '');
    const cleanKey = (anonKey || '').trim();
    if (!cleanUrl || !cleanKey) {
      localStorage.removeItem(CREDS_KEY);
      return null;
    }
    const creds = { url: cleanUrl, anonKey: cleanKey };
    localStorage.setItem(CREDS_KEY, JSON.stringify(creds));
    return creds;
  }

  function clearCreds() {
    localStorage.removeItem(CREDS_KEY);
  }

  function isConfigured() {
    return !!getCreds();
  }

  function buildHeaders(creds) {
    const headers = {
      'apikey': creds.anonKey,
      'Content-Type': 'application/json'
    };
    if (!creds.anonKey.startsWith('sb_')) {
      headers['Authorization'] = `Bearer ${creds.anonKey}`;
    }
    return headers;
  }

  async function pull() {
    const creds = getCreds();
    if (!creds) return { ok: false, reason: 'unconfigured' };

    try {
      const endpoint = `${creds.url}/rest/v1/memoir_state?id=eq.${ROW_ID}&select=payload,updated_at`;
      const resp = await fetch(endpoint, { headers: buildHeaders(creds) });
      if (!resp.ok) {
        return { ok: false, reason: `HTTP ${resp.status}`, status: resp.status };
      }
      const rows = await resp.json();
      if (!rows || rows.length === 0) {
        return { ok: true, empty: true, data: null };
      }
      return {
        ok: true,
        empty: false,
        data: rows[0].payload,
        updatedAt: rows[0].updated_at
      };
    } catch (err) {
      return { ok: false, reason: err.message || 'network_error' };
    }
  }

  async function push(payload) {
    const creds = getCreds();
    if (!creds) return { ok: false, reason: 'unconfigured' };

    try {
      const endpoint = `${creds.url}/rest/v1/memoir_state?on_conflict=id`;
      const body = {
        id: ROW_ID,
        payload: payload,
        updated_at: new Date().toISOString()
      };
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          ...buildHeaders(creds),
          'Prefer': 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(body)
      });
      if (!resp.ok) {
        return { ok: false, reason: `HTTP ${resp.status}`, status: resp.status };
      }
      return { ok: true, updatedAt: body.updated_at };
    } catch (err) {
      return { ok: false, reason: err.message || 'network_error' };
    }
  }

  async function getUpdatedAt() {
    const creds = getCreds();
    if (!creds) return { ok: false, reason: 'unconfigured' };
    try {
      const endpoint = `${creds.url}/rest/v1/memoir_state?id=eq.${ROW_ID}&select=updated_at`;
      const resp = await fetch(endpoint, { headers: buildHeaders(creds) });
      if (!resp.ok) return { ok: false, reason: `HTTP ${resp.status}` };
      const rows = await resp.json();
      return { ok: true, updatedAt: (rows && rows[0] && rows[0].updated_at) || null };
    } catch (err) {
      return { ok: false, reason: err.message || 'network_error' };
    }
  }

  async function uploadMedia(blob, folder = 'photos', ext = 'webp') {
    const creds = getCreds();
    if (!creds || !blob) return { ok: false, reason: 'unconfigured' };
    try {
      const safeFolder = String(folder).replace(/[^a-z0-9_-]/gi, '');
      const safeExt = String(ext).replace(/[^a-z0-9]/gi, '').toLowerCase() || 'webp';
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
      const objectPath = `${safeFolder}/${fileName}`;
      const endpoint = `${creds.url}/storage/v1/object/memoir-media/${objectPath}`;
      const headers = {
        'apikey': creds.anonKey,
        'Content-Type': blob.type || 'application/octet-stream',
        'x-upsert': 'false'
      };
      if (!creds.anonKey.startsWith('sb_')) {
        headers['Authorization'] = `Bearer ${creds.anonKey}`;
      }
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: blob
      });
      if (!resp.ok) {
        return { ok: false, reason: `HTTP ${resp.status}` };
      }
      const publicUrl = `${creds.url}/storage/v1/object/public/memoir-media/${objectPath}`;
      return { ok: true, url: publicUrl };
    } catch (err) {
      return { ok: false, reason: err.message || 'upload_error' };
    }
  }

  window.CloudSync = {
    getCreds,
    saveCreds,
    clearCreds,
    isConfigured,
    pull,
    push,
    getUpdatedAt,
    uploadMedia
  };
})(window);
