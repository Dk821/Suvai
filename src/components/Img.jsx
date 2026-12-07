const files = import.meta.glob('../assets/images/*.webp', { eager: true, query: '?url', import: 'default' })
const url = (name, w) => files[`../assets/images/${name}-${w}.webp`]

export default function Img({ name, alt, sizes = '100vw', eager = false, className = '' }) {
  const srcSet = [640, 1280, 1920].filter((w) => url(name, w)).map((w) => `${url(name, w)} ${w}w`).join(', ')
  return (
    <img
      src={url(name, 1280)} srcSet={srcSet} sizes={sizes} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
