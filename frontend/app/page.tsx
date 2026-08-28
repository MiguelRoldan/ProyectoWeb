import HomeContent from "./HomeContent"

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    codigo?: string
  }>
}) {
  const params = await searchParams
  const codigo = params.codigo ?? ""

  return <HomeContent codigo={codigo} />
}