export function SortingHat({ glowing = false }: { glowing?: boolean }) {
  return (
    <img className={`hat-photo ${glowing ? 'is-glowing' : ''}`} src="/art/hat.jpg" alt="" />
  )
}
