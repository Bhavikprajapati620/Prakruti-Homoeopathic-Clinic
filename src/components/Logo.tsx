type LogoProps = {
  className?: string
  size?: 'nav' | 'hero' | 'inline'
}

const sizes = {
  nav: { width: 108, height: 56 },
  hero: { width: 420, height: 219 },
  inline: { width: 123, height: 64 },
}

export function Logo({ className = '', size = 'nav' }: LogoProps) {
  const dims = sizes[size]
  return (
    <img
      className={`site-logo site-logo--${size}${className ? ` ${className}` : ''}`}
      src="/prakriti_logo.png?v=nobg2"
      alt="Prakriti Homoeopathic Clinic"
      width={dims.width}
      height={dims.height}
      decoding="async"
    />
  )
}
