/**
 * Foto's uit src/assets/foto/ opzoeken op bestandsnaam.
 * Ontbreekt een bestand, dan geeft foto() undefined en toont <Foto> een neutrale plaatshouder
 * (zo bouwt de site ook als nog niet alle foto's van de vorige site binnen zijn).
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/*.{jpg,jpeg,png,webp}', { eager: true });

export function foto(name: string): ImageMetadata | undefined {
  const key = Object.keys(files).find((k) => k.endsWith(`/${name}`));
  return key ? files[key].default : undefined;
}
