---
description: 'Install and configure DB Agent, the Calagopus database proxy and provisioning agent: installation methods, configuration, and templates.'
prev: false
---

<script setup>
import { faArrowsRotate, faCircleInfo, faDownload, faFileLines, faForward, faScrewdriverWrench, faSliders } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const start = [
  {
    icon: faCircleInfo,
    title: 'Overview',
    text: 'Requirements and technical details of how DB Agent works.',
    href: '/docs/db-agent/overview',
  },
  {
    icon: faDownload,
    title: 'Installation',
    text: 'Get DB Agent running via Docker, package manager, or binary.',
    href: '/docs/db-agent/installation/',
  },
  {
    icon: faForward,
    title: 'Next Steps',
    text: 'Connect the agent to the Panel, and secure it with TLS or a reverse proxy.',
    href: '/docs/db-agent/next-steps/',
  },
]

const manage = [
  {
    icon: faSliders,
    title: 'Configuration',
    text: 'Reference for every option in config.yml.',
    href: '/docs/db-agent/configuration',
  },
  {
    icon: faFileLines,
    title: 'Templates',
    text: 'Ready-to-fill provisioning presets for each database type.',
    href: '/docs/db-agent/templates',
  },
  {
    icon: faArrowsRotate,
    title: 'Updating DB Agent',
    text: 'Keep DB Agent up to date for your installation method.',
    href: '/docs/db-agent/updating',
  },
  {
    icon: faScrewdriverWrench,
    title: 'Advanced',
    text: 'Running DB Agent rootless under Podman.',
    href: '/docs/db-agent/advanced/',
  },
]
</script>

# DB Agent

DB Agent is a database proxy and provisioning agent. This section covers installing it, configuring it, and keeping it up to date.

## Get Started

<LinkCards :items="start" :columns="3" />

## Manage DB Agent

<LinkCards :items="manage" :columns="2" />
