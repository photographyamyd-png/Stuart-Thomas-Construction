export function Kicker({ num, children }: { num?: string; children: React.ReactNode }) {
  return (
    <p className="sx-kicker">
      {num ? <span className="sx-kicker__num">{num}</span> : null}
      {children}
    </p>
  );
}
