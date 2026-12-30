---
title: Advanced Wings Setups
description: 'Advanced Wings setups: local backup configurations, exposing Wings from a homelab network, the private network between servers, running Wings with Podman, and gVisor and Kata Containers.'
---

# Advanced

A few setup tasks for less common situations: keeping local backups, exposing Wings from behind a home network, running it under Podman instead of Docker, and isolating servers with gVisor or Kata Containers.

::::tabs
=== Backup Configurations
Configure where and how Wings stores local server backups. See [Backup Configurations](./backup-configurations.md).

=== Exposing Wings in a Homelab
Make a Wings node reachable from the internet when it's running on a home network. See [Exposing Wings in a Homelab](./exposing-wings-in-a-homelab.md).

=== The Private Network
Connect servers across nodes so they reach each other without going over the public internet. See [The Private Network](./private-network.md).

=== Running Wings with Podman
Run Wings using Podman instead of Docker. See [Running Wings with Podman](./running-wings-with-podman.md).

=== gVisor and Kata Containers
Put another layer of isolation between your servers and the node's kernel. Requires Wings 1.3.0, which is not released yet. See [gVisor and Kata Containers](./gvisor-and-kata.md).
::::
