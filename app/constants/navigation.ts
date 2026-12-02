import type { NavigationMenuItem } from '@nuxt/ui'

export const navigationItems: NavigationMenuItem[] = [
  {
    label: 'Home',
    icon: 'i-lucide-home',
    to: '/',
  },
  {
    label: 'About',
    icon: 'i-lucide-user',
    to: '/about',
  },
  {
    label: 'Projects',
    icon: 'i-lucide-rocket',
    to: '/projects',
  },
  {
    label: 'Articles',
    icon: 'i-lucide-file-text',
    to: '/#articles',
  },
  {
    label: 'Contact',
    icon: 'i-lucide-mail',
    to: '/contact',
  },
]

export const socialLinks = [
  { label: 'Twitter', icon: 'i-lucide-twitter', href: 'https://twitter.com', target: '_blank' },
  { label: 'LinkedIn', icon: 'i-lucide-linkedin', href: 'https://linkedin.com', target: '_blank' },
  { label: 'YouTube', icon: 'i-lucide-youtube', href: 'https://youtube.com', target: '_blank' },
]

export const userProfile = {
  name: 'John Doe',
  title: 'Developer',
  avatar: '/unnamed.png',
  resumeUrl: '#',
}