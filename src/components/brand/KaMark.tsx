type KaMarkProps = {
  className?: string;
  title?: string;
};

export function KaMark({ className, title = "Kenan Alim" }: KaMarkProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <path d="M18 14h18v38L68 14h23L57 55l45 51H78L45 68l-9 10v28H18V14Z" fill="currentColor" />
      <path d="M71 106 90 48l20 58H92l-3-12H74l-4 12H71Zm8-28h7l-3-13-4 13Z" fill="var(--blue)" />
    </svg>
  );
}
