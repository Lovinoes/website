---
description: 'Install and run Wings, the Rust node agent that hosts your game servers: installation, configuration, disk limiters, and advanced setups.'
prev: false
---

<script setup>
import { faArrowsRotate, faCircleInfo, faDownload, faForward, faHardDrive, faScrewdriverWrench, faSliders } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const start = [
  {
    icon: faCircleInfo,
    title: 'Overview',
    text: 'Requirements and technical details of how Wings works.',
    href: '/docs/wings/overview',
  },
  {
    icon: faDownload,
    title: 'Installation',
    text: 'Get Wings running via Docker, package manager, or binary.',
    href: '/docs/wings/installation/',
  },
  {
    icon: faForward,
    title: 'Next Steps',
    text: 'Set up allocations, and serve the node over HTTPS with its built-in SSL or a reverse proxy.',
    href: '/docs/wings/next-steps/',
  },
]

const manage = [
  {
    icon: faSliders,
    title: 'Configuration',
    text: 'Reference for every option in config.yml.',
    href: '/docs/wings/configuration',
  },
  {
    icon: faArrowsRotate,
    title: 'Updating Wings',
    text: 'Keep Wings up to date for your installation method.',
    href: '/docs/wings/updating',
  },
  {
    icon: faHardDrive,
    title: 'Disk Limiters',
    text: 'Enforce per-server storage quotas using Fusequota, Btrfs, ZFS, or XFS.',
    href: '/docs/wings/disk-limiters/',
  },
  {
    icon: faScrewdriverWrench,
    title: 'Advanced',
    text: 'Backup configurations, homelab exposure, and running Wings under Podman.',
    href: '/docs/wings/advanced/',
  },
]
</script>

# Wings

Wings is the node agent that runs your game servers. This section covers installing it, configuring it, and the optional extras like disk limiters and advanced setup.

## Get Started

<LinkCards :items="start" :columns="3" />

## Manage Wings

<LinkCards :items="manage" :columns="2" />
