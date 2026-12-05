interface CloudinaryOptions {
  width?: number;
  quality?: number | 'auto';
  format?: 'auto' | 'jpg' | 'png' | 'webp';
}

export function cloudinaryUrl(
  identifier: string,
  { width, quality = 'auto', format = 'auto' }: CloudinaryOptions = {},
): string {
  const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME as string | undefined;

  if (!cloudName) {
    return '/placeholder.svg';
  }

  const transformations = [
    'f_' + format,
    'q_' + quality,
    width ? 'w_' + width : null,
    'c_limit',
  ].filter(Boolean).join(',');

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${identifier}`;
}
