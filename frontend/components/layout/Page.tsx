export function Page({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">{title}</h1>
      {children}
    </main>
  )
}
