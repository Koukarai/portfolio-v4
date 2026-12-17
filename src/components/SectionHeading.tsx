export default function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-sm font-mono tracking-[0.3em] text-muted">{title}</h2>
    </div>
  );
}
