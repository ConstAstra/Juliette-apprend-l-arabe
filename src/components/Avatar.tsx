import { avatarById, colorById } from '../data/avatars'
import type { Profile } from '../store/profiles'
import { SeaAnimal } from './SeaAnimal'

const SIZES = {
  sm: 'size-9',
  md: 'size-14',
  lg: 'size-24',
}

export function Avatar({ profile, size = 'md', className = '' }: { profile: Pick<Profile, 'avatar' | 'color'>; size?: keyof typeof SIZES; className?: string }) {
  const animal = avatarById(profile.avatar)
  return (
    <span
      role="img"
      aria-label={animal.fr}
      className={`inline-flex shrink-0 items-center justify-center rounded-full ring-2 ring-or-400/40 ${colorById(profile.color).className} ${SIZES[size]} ${className}`}
    >
      <SeaAnimal id={animal.id} still={size === 'sm'} className="w-[78%]" />
    </span>
  )
}
