import { useState } from 'react'

// Renders an image; if the file isn't present yet it shows a labelled
// placeholder block instead of a broken-image icon.
const Img = ({ src, alt = '', label, className = '', style }) => {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`img-ph ${className}`} style={style}>
        {label || alt || 'image'}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  )
}

export default Img
