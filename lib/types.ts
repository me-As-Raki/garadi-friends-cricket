export interface Player {
  id: string; name: string; role: string; avatar_url: string | null
  jersey_number: number; matches: number; runs: number; wickets: number
  strike_rate: number; average: number; catches: number
  description: string | null; created_at: string; updated_at: string
}
export type PlayerRole = 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper'
export const ROLES: PlayerRole[] = ['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper']

export function getRoleBadgeClass(role: string): string {
  if (role === 'Batsman') return 'badge-batsman'
  if (role === 'Bowler') return 'badge-bowler'
  if (role === 'All-Rounder') return 'badge-allrounder'
  if (role === 'Wicket-Keeper') return 'badge-keeper'
  return 'badge-allrounder'
}
export function getAvatarUrl(name: string): string {
  const seed = name.toLowerCase().replace(/\s+/g, '')
  return `https://api.dicebear.com/8.x/initials/svg?seed=${seed}&backgroundColor=111827&textColor=f0f0f0&fontSize=40&bold=true&radius=50`
}
