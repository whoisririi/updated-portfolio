const tones = {
  pink: 'bg-primary-200',
  blue: 'bg-secondary-200',
  mix: 'bg-primary-100',
}

export default function Artwork({ src, alt, tone = 'mix', className = '', children }) {
  if (src) {
    return <img src={src} alt={alt} draggable={false} className={`object-cover ${className}`} />
  }
  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`${tones[tone]} ${className}`}
    >
      {children}
    </div>
  )
}