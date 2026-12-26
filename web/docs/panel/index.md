---
description: 'Install, configure, and operate the Calagopus panel: installation methods, environment variables, updating, and the extension system.'
prev: false
---

<script setup>
import { faArrowsRotate, faCircleInfo, faDownload, faForward, faListCheck, faPuzzlePiece, faSliders } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const start = [
  {
    icon: faCircleInfo,
    title: 'Overview',
    text: 'Requirements, architecture, and how the panel is built.',
    href: '/docs/panel/overview',
  },
  {
    icon: faDownload,
    title: 'Installation',
    text: 'Get the panel running via Docker, package manager, or binary.',
    href: '/docs/panel/installation/',
  },
  {
    icon: faForward,
    title: 'Next Steps',
    text: 'Add a node and egg repositories, then set up HTTPS, email and backups.',
    href: '/docs/panel/next-steps/',
  },
]

const manage = [
  {
    icon: faListCheck,
    title: 'Features',
    text: 'A tour of every panel feature: account, servers, API keys, and more.',
    href: '/docs/panel/features/',
  },
  {
    icon: faSliders,
    title: 'Environment',
    text: 'Reference for every environment variable the panel reads.',
    href: '/docs/panel/environment',
  },
  {
    icon: faArrowsRotate,
    title: 'Updating the Panel',
    text: 'Keep the panel up to date for your installation method.',
    href: '/docs/panel/updating',
  },
  {
    icon: faPuzzlePiece,
    title: 'Extensions',
    text: 'Extend the panel with custom backend logic, UI, and integrations.',
    href: '/docs/panel/extensions/',
  },
]
</script>

# Panel

The Panel is the web interface and API for managing users, servers, nodes, and settings. This section covers everything from first install through day-to-day operation.

## Get Started

<LinkCards :items="start" :columns="3" />

## Manage the Panel

<LinkCards :items="manage" :columns="2" />
