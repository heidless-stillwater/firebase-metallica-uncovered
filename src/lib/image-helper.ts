import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

const imageMap = new Map<string, ImagePlaceholder>(
  PlaceHolderImages.map(img => [img.id, img])
);

export function getImageById(id: string): ImagePlaceholder | undefined {
  return imageMap.get(id);
}
