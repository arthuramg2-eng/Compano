// Halo lumineux discret posé derrière une surface colorée.
// Purement décoratif : masqué aux lecteurs d'écran, et figé si l'utilisateur
// a demandé moins d'animations (voir prefers-reduced-motion dans globals.css).
interface GlowFieldProps {
  /** « light » pour les fonds kaki foncés, « warm » pour les panneaux lin. */
  variant?: 'light' | 'warm'
  className?: string
}

export default function GlowField({ variant = 'light', className = '' }: GlowFieldProps) {
  return (
    <div
      className={`glow-field ${variant === 'warm' ? 'glow-field--warm' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className="glow-orb glow-orb-1" />
      <span className="glow-orb glow-orb-2" />
      <span className="glow-orb glow-orb-3" />
    </div>
  )
}
