import { HoverLink } from './ui/HoverLink'

interface NavProps {
  basePath?: string
}

export function Nav({ basePath = '' }: NavProps) {
  return (
    <nav className="nav">
      <HoverLink href={`${basePath}/#research`}>research</HoverLink>
      <HoverLink href={`${basePath}/#writing`}>writing</HoverLink>
      <HoverLink href={`${basePath}/#contact`}>contact</HoverLink>
    </nav>
  )
}
