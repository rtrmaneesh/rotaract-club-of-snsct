/**
 * Helper utility to parse and transform image URLs from various sources,
 * including Google Drive share links, Google Sheets cell values, relative paths,
 * and direct web links into reliable browser-renderable image URLs.
 */

export function extractGoogleDriveId(url: string): string | null {
  if (!url) return null;
  const str = String(url).trim();

  // Pattern 1: drive.google.com/file/(u/0/)d/{ID}/...
  const matchFileD = str.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/);
  if (matchFileD && matchFileD[1]) return matchFileD[1];

  // Pattern 1b: drive.google.com/d/{ID}/...
  const matchDirectD = str.match(/drive\.google\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (matchDirectD && matchDirectD[1]) return matchDirectD[1];

  // Pattern 2: id={ID} query parameter
  const matchIdParam = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchIdParam && matchIdParam[1]) return matchIdParam[1];

  // Pattern 3: lh3.googleusercontent.com/d/{ID}
  const matchLh3 = str.match(/googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (matchLh3 && matchLh3[1]) return matchLh3[1];

  // Pattern 4: /open?id={ID}
  const matchOpenId = str.match(/\/open\?id=([a-zA-Z0-9_-]+)/);
  if (matchOpenId && matchOpenId[1]) return matchOpenId[1];

  // Pattern 5: raw Google Drive ID string (25-45 alphanumeric characters with _ and -)
  if (/^[a-zA-Z0-9_-]{25,45}$/.test(str)) {
    return str;
  }

  return null;
}

export function resolveImageUrl(src?: string | null, fallback?: string): string {
  if (!src || src.trim() === '') {
    return fallback || '/assets/logo.png';
  }

  const cleanSrc = src.trim();

  // Check if it is a Google Drive Link
  const driveId = extractGoogleDriveId(cleanSrc);
  if (driveId) {
    // lh3.googleusercontent.com/d/ provides high reliability and CORS-friendly loading
    return `https://lh3.googleusercontent.com/d/${driveId}`;
  }

  // If it's already a full HTTP/HTTPS or data URI or local path
  if (
    cleanSrc.startsWith('http://') ||
    cleanSrc.startsWith('https://') ||
    cleanSrc.startsWith('data:') ||
    cleanSrc.startsWith('blob:')
  ) {
    return cleanSrc;
  }

  // If relative path
  if (cleanSrc.startsWith('/')) {
    return cleanSrc;
  }

  return `/${cleanSrc}`;
}

export function getAlternativeImageUrls(src?: string | null, fallback?: string): string[] {
  const urls: string[] = [];

  const addUrl = (url: string | null | undefined) => {
    if (!url) return;
    const resolved = resolveImageUrl(url);
    if (resolved && !urls.includes(resolved)) {
      urls.push(resolved);
    }
  };

  const processSrc = (item?: string | null) => {
    if (!item || item.trim() === '') return;
    const clean = item.trim();
    const driveId = extractGoogleDriveId(clean);

    if (driveId) {
      addUrl(`https://lh3.googleusercontent.com/d/${driveId}`);
      addUrl(`https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`);
      addUrl(`https://drive.google.com/uc?export=view&id=${driveId}`);
    } else {
      addUrl(clean);
      // If team asset path, add both /assets/team/ and /members/ aliases
      if (clean.includes('/assets/team/')) {
        addUrl(clean.replace('/assets/team/', '/members/'));
      } else if (clean.includes('/members/')) {
        addUrl(clean.replace('/members/', '/assets/team/'));
      }
    }
  };

  processSrc(src);
  processSrc(fallback);

  // Ensure default fallback exists
  if (!urls.includes('/assets/logo.png')) {
    urls.push('/assets/logo.png');
  }

  return urls;
}
