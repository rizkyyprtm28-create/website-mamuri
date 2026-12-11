import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

export default function SmartImage({ src, alt, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(!src)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-[#FFF5F5] ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-red-200">
        <ImageIcon className="h-7 w-7" />
      </div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
