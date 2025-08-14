// Image placeholders and constants
export const IMAGE_PLACEHOLDERS = {
  AVATAR: 'https://via.placeholder.com/150x150/cccccc/666666?text=Avatar',
  PRODUCT: 'https://via.placeholder.com/300x200/cccccc/666666?text=Product',
  BANNER: 'https://via.placeholder.com/1200x400/cccccc/666666?text=Banner',
  THUMBNAIL: 'https://via.placeholder.com/100x100/cccccc/666666?text=Thumb',
} as const;

export const IMAGE_SIZES = {
  AVATAR: { width: 150, height: 150 },
  PRODUCT: { width: 300, height: 200 },
  BANNER: { width: 1200, height: 400 },
  THUMBNAIL: { width: 100, height: 100 },
} as const;

export type ImageType = keyof typeof IMAGE_PLACEHOLDERS;
export type ImageSize = keyof typeof IMAGE_SIZES;
