import type { ImgHTMLAttributes } from 'react'
import { asset } from '@/lib/base'

type Props = {
  cover: string
  /** `desktop`: 16:10 at 640/1280w. `phone`: 390×844. */
  kind?: 'desktop' | 'phone'
  sizes?: string
  alt: string
  priority?: boolean
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height' | 'alt'>

/** A project screenshot from public/work (made from the live site; WebP with a JPEG fallback). */
export function WorkShot({ cover, kind = 'desktop', sizes, alt, priority, ...img }: Props) {
  const u = (s: string) => asset(`/work/${cover}-${s}`)
  const phone = kind === 'phone'
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={phone ? u('m.webp') : `${u('640.webp')} 640w, ${u('1280.webp')} 1280w`}
        sizes={phone ? undefined : sizes}
      />
      <img
        src={phone ? u('m.jpg') : u('1280.jpg')}
        srcSet={phone ? undefined : `${u('640.jpg')} 640w, ${u('1280.jpg')} 1280w`}
        sizes={phone ? undefined : sizes}
        alt={alt}
        width={phone ? 390 : 1280}
        height={phone ? 844 : 800}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...img}
      />
    </picture>
  )
}
