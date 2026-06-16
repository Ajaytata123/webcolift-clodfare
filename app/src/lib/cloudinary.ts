const CLOUDINARY_UPLOAD_BASE = 'https://res.cloudinary.com/dvqdk3dqt/image/upload';

export const BRAND_LOGO = `${CLOUDINARY_UPLOAD_BASE}/v1781625278/Logo-webcolift_zup1iq.png`;

export const withCloudinaryTransforms = (url: string, transforms: string): string =>
  url.replace('/upload/', `/upload/${transforms}/`);

export const cloudinaryImage = (url: string, transforms: string): string =>
  withCloudinaryTransforms(url, transforms);

export const cloudinarySrcSet = (
  url: string,
  widths: number[],
  transforms: string
): string =>
  widths
    .map((width) => `${withCloudinaryTransforms(url, `${transforms},w_${width}`)} ${width}w`)
    .join(', ');
