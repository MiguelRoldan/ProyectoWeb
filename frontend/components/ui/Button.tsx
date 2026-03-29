import { ReactNode } from "react"

type ButtonProps = {
  children: ReactNode
  variant?: "primary" | "secondary"
}

export function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 font-medium transition"

  const variants = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
  }

  return (
    <button className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  )
}
