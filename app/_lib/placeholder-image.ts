// Deterministic stand-in photos (picsum.photos) until real shots are ready.
// Swap any call site over to real assets by dropping this import.
export function placeholderImage(seed: string, width: number, height: number) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}
