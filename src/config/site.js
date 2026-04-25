export const SITE_NAME = 'Compress Image Online';

const configuredSiteUrl =
  import.meta.env.PUBLIC_SITE_URL || 'https://compressimage.com.tr';

// ❗ artık throw yok (build patlatmayacak)
const rawUrl = configuredSiteUrl || 'http://localhost:4321';

export const SITE_URL = rawUrl.replace(/\/+$/, '');

export const SITE_DESCRIPTION =
  'Compress JPEG, PNG, and WebP images in your browser. Files stay on your device.';

export const OG_IMAGE_PATH = '/og-image.svg';

export const SITE_PATHS = [
  '/',
  '/compress-image-for-whatsapp',
  '/compress-image-for-email',
  '/compress-image-without-uploading',
  '/compress-jpg-under-200kb',
  '/reduce-image-size-under-1mb',
  '/reduce-image-size-under-500kb',
  '/privacy',
];

export function toAbsoluteUrl(pathname = '/') {
  const normalizedPath = pathname.startsWith('/')
    ? pathname
    : `/${pathname}`;

  return new URL(normalizedPath, `${SITE_URL}/`).href;
}