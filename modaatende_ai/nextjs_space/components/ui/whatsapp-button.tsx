'use client'

import { MessageCircle } from 'lucide-react'

interface WhatsAppButtonProps {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function WhatsAppButton({
  variant = 'primary',
  children,
  className = '',
  size = 'md'
}: WhatsAppButtonProps) {
  const handleClick = () => {
    window.open('https://wa.me/5524999843158', '_blank')
  }

  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl'
  
  const variantClasses = {
    primary: 'bg-[#E9A5B3] text-white hover:bg-[#d88fa0] shadow-lg',
    secondary: 'bg-white text-[#E9A5B3] border-2 border-[#E9A5B3] hover:bg-[#FFF5F7]'
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${variantClasses[variant] ?? variantClasses.primary} ${sizeClasses[size] ?? sizeClasses.md} ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      {children}
    </button>
  )
}
