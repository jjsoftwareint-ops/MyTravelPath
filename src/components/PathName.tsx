// A path name like "Gunsan: the 1930s port town" shows the place in bold and the
// explanation after the colon in normal weight (user, 2026-12-12).
export default function PathName({ name }: { name: string }) {
  const i = name.indexOf(': ')
  if (i < 0) return <>{name}</>
  return (
    <>
      {name.slice(0, i)}
      <span className="card-title-sub">{name.slice(i)}</span>
    </>
  )
}
