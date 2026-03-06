export default function GifPlayer({ src, alt }) {
  return (
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-auto"
    />
  )
}
