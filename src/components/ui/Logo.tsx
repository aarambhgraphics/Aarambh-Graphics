import type { Settings } from '../../lib/types'

export function Logo({ settings }: { settings: Settings }) {
  if (settings.logo_url) return <img src={settings.logo_url} alt={settings.studio_name} className="h-10 w-auto" />
  return (
    <span className="flex items-center gap-3 leading-none">
      {settings.local_name && (
        <span lang="mr" aria-hidden className="font-deva text-[30px] leading-none">
          {settings.local_name}
        </span>
      )}
      <span className={settings.local_name ? 'flex flex-col border-l border-current/30 pl-3' : 'flex flex-col'}>
        <span className="font-serif text-[21px] font-medium tracking-tight">{settings.studio_name}</span>
        {/* hidden on phones, where it would wrap onto three lines */}
        {settings.tagline && <span className="mt-1 hidden text-[8.5px] font-semibold tracking-[0.3em] whitespace-nowrap uppercase opacity-75 sm:block">{settings.tagline}</span>}
      </span>
    </span>
  )
}
