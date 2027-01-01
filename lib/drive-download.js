'use strict';
/* v84: derive a one-click direct-download URL from the owner's
   stored Google Drive FILE link at serve time. The stored link is
   never changed. Folder links and anything unrecognised return
   null so the customer keeps the "Open Drive Access" fallback.
   confirm=t skips Google's large-file virus-scan warning page,
   which is where APK downloads were stalling. */
const FILE_ID = /^[A-Za-z0-9_-]{10,128}$/;

function driveFileId(link) {
  if (!link || typeof link !== 'string') return null;
  let url;
  try { url = new URL(link.trim()); } catch { return null; }
  if (url.protocol !== 'https:') return null;
  const host = url.hostname.toLowerCase();
  if (host === 'drive.google.com') {
    const file = url.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)(?:\/|$)/);
    if (file && FILE_ID.test(file[1])) return file[1];
    if (/^\/(?:open|uc)$/.test(url.pathname)) {
      const id = url.searchParams.get('id') || '';
      if (FILE_ID.test(id)) return id;
    }
    return null; // folders (/drive/folders/...) and everything else
  }
  if (host === 'drive.usercontent.google.com' && url.pathname === '/download') {
    const id = url.searchParams.get('id') || '';
    if (FILE_ID.test(id)) return id;
  }
  return null;
}

function directDownloadUrl(link) {
  const id = driveFileId(link);
  if (!id) return null;
  return 'https://drive.usercontent.google.com/download?id=' +
    encodeURIComponent(id) + '&export=download&confirm=t';
}

module.exports = { driveFileId, directDownloadUrl };
