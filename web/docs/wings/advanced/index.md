---
title: Advanced Wings Setups
description: 'Advanced Wings setups: backup configurations, exposing Wings from a homelab network, the private network between servers, running Wings with Podman, and gVisor and Kata Containers.'
---

<script setup>
import { faBoxArchive, faCube, faHouseSignal, faNetworkWired, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const guides = [
  {
    icon: faBoxArchive,
    title: 'Backup Configurations',
    text: 'Where and how server backups are stored: local disk, S3, restic, Proxmox Backup Server, Kopia or filesystem snapshots.',
    href: '/docs/wings/advanced/backup-configurations',
  },
  {
    icon: faHouseSignal,
    title: 'Exposing Wings in a Homelab',
    text: "Make a Wings node on a home network reachable by the Panel, your users and players.",
    href: '/docs/wings/advanced/exposing-wings-in-a-homelab',
  },
  {
    icon: faNetworkWired,
    title: 'The Private Network',
    text: 'Connect servers across nodes so they reach each other without going over the public internet.',
    href: '/docs/wings/advanced/private-network',
  },
  {
    icon: faCube,
    title: 'Running Wings with Podman',
    text: 'Run Wings with rootful or rootless Podman instead of Docker.',
    href: '/docs/wings/advanced/running-wings-with-podman',
  },
  {
    icon: faShieldHalved,
    title: 'gVisor and Kata Containers',
    text: "Put another layer of isolation between your servers and the node's kernel. Requires Wings 1.3.0, which is not released yet.",
    href: '/docs/wings/advanced/gvisor-and-kata',
  },
]
</script>

# Advanced

Setup guides for less common situations.

<LinkCards :items="guides" :columns="2" />
