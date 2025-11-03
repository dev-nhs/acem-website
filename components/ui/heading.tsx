import React from 'react'
import { cn } from '@/lib/utils'

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: React.ReactNode
  className?: string
  id?: string
}

export function Heading({ level, children, className, id }: HeadingProps) {
  const Component = `h${level}` as keyof JSX.IntrinsicElements
  
  const baseStyles = {
    1: "text-4xl lg:text-6xl font-bold leading-tight",
    2: "text-3xl lg:text-4xl font-bold leading-tight",
    3: "text-2xl lg:text-3xl font-bold leading-tight", 
    4: "text-xl lg:text-2xl font-semibold leading-tight",
    5: "text-lg lg:text-xl font-semibold leading-tight",
    6: "text-base lg:text-lg font-semibold leading-tight"
  }

  return (
    <Component 
      id={id}
      className={cn(baseStyles[level], className)}
    >
      {children}
    </Component>
  )
}