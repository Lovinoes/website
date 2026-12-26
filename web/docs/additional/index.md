---
description: 'Optional Calagopus setup guides: self-service database hosts, panel migrations, SSL certificates, reverse proxies, OAuth login, and troubleshooting.'
prev: false
---

<script setup>
import { faCertificate, faDatabase, faLifeRing, faRightLeft, faRightToBracket, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const pages = [
  {
    icon: faRightLeft,
    title: 'Migrations',
    text: 'Moving from another panel, or changing how your Calagopus install is deployed.',
    href: '/docs/additional/migrations/',
  },
  {
    icon: faDatabase,
    title: 'Database Hosts',
    text: 'Let users provision their own databases for game servers.',
    href: '/docs/additional/database-hosts/',
  },
  {
    icon: faCertificate,
    title: 'SSL Certificates',
    text: "Get a free Let's Encrypt certificate for the Panel and your nodes, and keep it renewing.",
    href: '/docs/additional/ssl-certificates',
  },
  {
    icon: faShieldHalved,
    title: 'Reverse Proxies',
    text: 'How a reverse proxy fits in front of the Panel and Wings, and which guide to follow.',
    href: '/docs/additional/reverse-proxies',
  },
  {
    icon: faRightToBracket,
    title: 'Setting up OAuth',
    text: 'Let users sign in with GitHub, Google, Discord, or any OIDC provider.',
    href: '/docs/additional/setting-up-oauth/',
  },
  {
    icon: faLifeRing,
    title: 'Troubleshooting',
    text: 'The problems people bring to support most often, and the fixes that worked.',
    href: '/docs/additional/troubleshooting',
  },
]
</script>

# Additional Configuration

A collection of optional setup guides that aren't required to get the panel running, but cover common things you'll likely want once it is: enabling self-service databases, moving between deployments, securing traffic, and setting up third-party login.

<LinkCards :items="pages" :columns="2" />
