export function ProPreviewImage({ id, size }: { id: string; size: number }) {
  return <img src={`/pro-previews/${id}.webp`} width={size} height={size} alt="" />;
}
