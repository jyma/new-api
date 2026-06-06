/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { cn } from '@/lib/utils'

interface HeaderLogoProps {
  src: string
  alt?: string
  loading: boolean
  logoLoaded: boolean
  className?: string
}

/**
 * Logo component for header with loading state
 * Shows image only when fully loaded for smooth UX
 * Ensures consistent sizing during loading to prevent layout shifts
 */
export function HeaderLogo({
  src,
  alt = 'logo',
  loading,
  logoLoaded,
  className,
}: HeaderLogoProps) {
  return (
    <div className="relative overflow-hidden">
      <img
        src={src}
        alt={alt}
        className={cn(
          'h-full w-full min-h-[24px] min-w-[24px] max-h-[48px] max-w-[48px]',
          'object-contain transition-all duration-300',
          !loading && logoLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
          className
        )}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
        }}
        loading="lazy"
      />
    </div>
  )
}
