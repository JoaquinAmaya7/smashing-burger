"use client"

import Image from "next/image"
import { useState } from "react"

type SmashingLogoProps = {
  className?: string
  fallbackClassName?: string
}

export function SmashingLogo({
  className = "",
  fallbackClassName = "",
}: SmashingLogoProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center rounded-[24px] bg-white/15 text-4xl ${fallbackClassName}`}
      >
        🍔
      </div>
    )
  }

  return (
    <Image
      src="/logo.png"
      alt="Logo de Smashing Burger"
      width={160}
      height={160}
      className={className}
      onError={() => setHasError(true)}
    />
  )
}
