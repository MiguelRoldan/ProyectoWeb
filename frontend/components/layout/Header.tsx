import Link from "next/link"

export function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex gap-6 font-medium">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/ui">UI</Link>
      </nav>
    </header>
  )
}
