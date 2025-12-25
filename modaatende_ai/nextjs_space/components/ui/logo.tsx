import Image from 'next/image'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  altText?: string
}

export default function Logo({ className = '', size = 'md', altText = 'ModaAtende AI Logo' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14'
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/logo.svg"
        alt={altText}
        width={40}
        height={40}
        className={sizeClasses[size] ?? sizeClasses.md}
      />
      <span className="font-display text-2xl font-bold text-gray-900">
        Moda<span className="text-[#E9A5B3]">Atende</span> <span className="text-[#D4AF37]">AI</span>
      </span>
    </div>
  )
}
