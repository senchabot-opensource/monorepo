import {
  CloudIcon,
  FileIcon,
  MessagesSquareIcon,
  WrenchIcon,
} from 'lucide-react'

import { CLOUD_URL } from '@/lib/edition'

import { NavLinkItem } from './nav-link-item'
import { UserDropdown } from './user-dropdown'

export function BottomNav() {
  return (
    <nav className="space-y-1">
      {[
        {
          label: 'Tools',
          href: '/dashboard/tools',
          icon: WrenchIcon,
        },
        {
          label: 'Docs',
          href: '/docs',
          icon: FileIcon,
        },
        {
          label: 'Community',
          href: '/discord',
          icon: MessagesSquareIcon,
        },
        {
          label: 'Cloud version',
          href: CLOUD_URL,
          icon: CloudIcon,
        },
      ].map((item) => {
        const ItemIcon = item.icon
        return (
          <NavLinkItem
            href={item.href}
            target="_blank"
            prefetch={false}
            key={item.href}
          >
            <ItemIcon className="size-4" />
            <span>{item.label}</span>
          </NavLinkItem>
        )
      })}
      <UserDropdown />
    </nav>
  )
}
