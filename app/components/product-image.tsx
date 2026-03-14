import Image from "next/image"

type ProductImageProps = {
  src: string
  alt: string
  priority?: boolean
  className?: string
}

export function ProductImage({
  src,
  alt,
  priority = false,
  className = "",
}: ProductImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border border-black/8 bg-[linear-gradient(180deg,#fff5dc,#f6e7c8)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  )
}
