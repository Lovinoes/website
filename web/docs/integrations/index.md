---
description: 'Connect Calagopus with billing platforms and developer tools: VS Code, the docs MCP server, Paymenter, WHMCS, Blesta, and FOSSBilling integration guides.'
prev: false
---

<script setup>
import { faCode, faCreditCard, faRobot } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const tools = [
  {
    icon: faCode,
    title: 'VS Code',
    text: 'Edit server files and manage your panel directly from your editor.',
    href: '/docs/integrations/vscode',
  },
  {
    icon: faRobot,
    title: 'Docs MCP',
    text: 'Connect an AI assistant to this documentation over MCP.',
    href: '/docs/integrations/docs-mcp',
  },
]

const billing = [
  {
    icon: faCreditCard,
    title: 'Paymenter',
    text: 'Automate server provisioning through Paymenter.',
    href: '/docs/integrations/paymenter',
  },
  {
    icon: faCreditCard,
    title: 'WHMCS',
    text: 'Automate server provisioning through WHMCS.',
    href: '/docs/integrations/whmcs',
  },
  {
    icon: faCreditCard,
    title: 'Blesta',
    text: 'Automate server provisioning through Blesta.',
    href: '/docs/integrations/blesta',
  },
  {
    icon: faCreditCard,
    title: 'FOSSBilling',
    text: 'Automate server provisioning through FOSSBilling.',
    href: '/docs/integrations/fossbilling',
  },
]
</script>

# Integrations

Calagopus integrates with third-party billing platforms and developer tools. Pick whichever applies to you.

## Billing Panels

<LinkCards :items="billing" :columns="2" />

## Developer Tools

<LinkCards :items="tools" :columns="2" />
