/**
 * Utility functions for handling media URLs (Cloudinary, external, and local).
 */

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'df0tt0qsf';
const CLOUDINARY_BASE_URL = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}`;

/**
 * Checks if a string is a valid direct video URL (e.g. mp4, webm, Cloudinary video).
 */
export const isDirectVideoUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  const lower = trimmed.toLowerCase();
  const videoExtensions = ['.mp4', '.webm', '.mov', '.ogg', '.m4v'];
  const hasVideoExt = videoExtensions.some((ext) => lower.includes(ext));
  const isCloudinaryVideo =
    lower.includes('cloudinary.com') && lower.includes('/video/');

  return hasVideoExt || isCloudinaryVideo;
};

/**
 * Checks if a URL points to an external video/social service (Instagram, YouTube, etc.)
 */
export const isExternalServiceUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const lower = url.toLowerCase();
  return (
    lower.includes('instagram.com') ||
    lower.includes('youtube.com') ||
    lower.includes('youtu.be') ||
    lower.includes('vimeo.com')
  );
};

/**
 * Resolves a full media URL from a raw path or full URL.
 * Handles images, videos, relative paths, and prevents duplicate domains.
 */
export const getMediaUrl = (path, resourceType = 'auto') => {
  if (!path) return undefined;

  // If path is an object (e.g. Cloudinary object or file object)
  if (typeof path === 'object') {
    path = path.url || path.secure_url || path.path || path.public_id;
    if (!path || typeof path !== 'string') return undefined;
  }

  const trimmed = String(path).trim();
  if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return undefined;

  // Already a full HTTP/HTTPS URL
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  // Protocol-relative URL (e.g. //res.cloudinary.com/...)
  if (trimmed.startsWith('//')) {
    return `https:${trimmed}`;
  }

  // If it contains the Cloudinary domain without protocol
  if (trimmed.includes('res.cloudinary.com')) {
    const domainIndex = trimmed.indexOf('res.cloudinary.com');
    return `https://${trimmed.slice(domainIndex)}`;
  }

  // Strip leading slashes to prevent double slashes
  const cleanPath = trimmed.replace(/^\/+/, '');

  // If the path already has resource prefix like 'video/upload/' or 'image/upload/'
  if (
    cleanPath.startsWith('video/upload/') ||
    cleanPath.startsWith('image/upload/') ||
    cleanPath.startsWith('raw/upload/')
  ) {
    return `${CLOUDINARY_BASE_URL}/${cleanPath}`;
  }

  // If it starts with 'upload/', prepend resource type
  if (cleanPath.startsWith('upload/')) {
    const type = resourceType === 'video' ? 'video' : 'image';
    return `${CLOUDINARY_BASE_URL}/${type}/${cleanPath}`;
  }

  // For plain public IDs, if resourceType is 'video', route to video/upload/
  if (resourceType === 'video') {
    return `${CLOUDINARY_BASE_URL}/video/upload/${cleanPath}`;
  }

  // Default path resolution
  return `${CLOUDINARY_BASE_URL}/${cleanPath}`;
};

/**
 * Resolves the primary playable video URL from a reel or work item.
 * Adheres strictly to priority:
 * 1. Prefer `video_url` when it contains a valid full video URL.
 * 2. If `video_url` is unavailable, safely handle the `video` field.
 * 3. If `video` is a relative Cloudinary path, construct a valid Cloudinary URL.
 * 4. Avoid adding the Cloudinary domain twice.
 * 5. Do not treat an empty or invalid URL as a valid video.
 * 6. Use the `link` field as a fallback ONLY when it is a valid direct video URL.
 */
export const getVideoUrl = (item) => {
  if (!item) return null;

  // If item is passed as a string directly
  if (typeof item === 'string') {
    const resolved = getMediaUrl(item, 'video');
    return isDirectVideoUrl(resolved) ? resolved : null;
  }

  // 1. Prefer item.video_url if present and valid
  if (item.video_url && typeof item.video_url === 'string') {
    const candidate = item.video_url.trim();
    if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
      return candidate;
    }
    const resolved = getMediaUrl(candidate, 'video');
    if (resolved) return resolved;
  }

  // 2. If video_url is unavailable, safely handle item.video
  if (item.video) {
    const resolved = getMediaUrl(item.video, 'video');
    if (resolved) return resolved;
  }

  // 3. Fallback to item.link ONLY if it is a valid direct video URL (not Instagram/YouTube)
  if (item.link && typeof item.link === 'string') {
    const candidate = item.link.trim();
    if (isDirectVideoUrl(candidate) && !isExternalServiceUrl(candidate)) {
      return candidate.startsWith('http') ? candidate : getMediaUrl(candidate, 'video');
    }
  }

  return null;
};

/**
 * Resolves a thumbnail or poster image URL for a reel or work item.
 * If no explicit thumbnail is present, generates a poster from Cloudinary video URLs.
 */
export const getVideoThumbnail = (item, videoUrl = null) => {
  if (!item) return undefined;

  // 1. Explicit thumbnail or image fields
  const explicitImage =
    item.thumbnail_url ||
    item.thumbnail ||
    item.image_url ||
    item.image;

  if (explicitImage) {
    const resolved = getMediaUrl(explicitImage, 'image');
    if (resolved) return resolved;
  }

  // 2. Derive thumbnail from Cloudinary video URL if available
  const activeVideoUrl = videoUrl || getVideoUrl(item);
  if (activeVideoUrl && typeof activeVideoUrl === 'string') {
    if (
      activeVideoUrl.includes('res.cloudinary.com') &&
      activeVideoUrl.includes('/video/upload/')
    ) {
      // Replace video extension (.mp4, .mov, etc.) with .jpg
      return activeVideoUrl.replace(/\.[^/.]+$/, '.jpg');
    }
  }

  return undefined;
};
