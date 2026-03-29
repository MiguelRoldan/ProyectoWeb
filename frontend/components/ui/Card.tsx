"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"

type CardProps = {
  children: ReactNode
}

function CardRoot({ children }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="rounded-xl border bg-white shadow-sm overflow-hidden"
    >
      {children}
    </motion.div>
  )
}


function CardHeader({ children }: CardProps) {
  return (
    <div className="border-b px-6 py-4 font-semibold">
      {children}
    </div>
  )
}

function CardBody({ children }: CardProps) {
  return (
    <div className="px-6 py-4 text-gray-700">
      {children}
    </div>
  )
}

function CardFooter({ children }: CardProps) {
  return (
    <div className="border-t px-6 py-4 flex gap-2 justify-end">
      {children}
    </div>
  )
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
})
