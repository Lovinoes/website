---
next: false
title: gVisor and Kata Containers
description: Run game servers under gVisor or Kata Containers instead of runc, with setup steps for Debian 13 and Ubuntu 26.04 and the limits of each runtime.
---

# gVisor and Kata Containers

::: warning Unreleased: requires Wings 1.3.0
This page describes a feature of Wings 1.3.0, which has not been released yet. Details can still change before the release.

Update Wings first and change the setting afterwards. Older versions don't know `docker.container_runtime`: they ignore it without an error and remove it from `config.yml` when they start, so your servers would keep running under Docker's default runtime. [Check a running server](#step-3-check-that-it-works) before you rely on it.
:::

Docker normally starts containers with `runc`. Such a container has its own files, processes and network, but it shares the kernel of your node with every other container. A bug in that kernel can be enough for a malicious server to break out.

gVisor and Kata Containers are drop-in replacements for `runc` that put another layer between the server and your kernel. Wings can use either one for all server, installer and script containers on a node.

## What They Are

**[gVisor](https://gvisor.dev)** is a kernel written in Go that runs as a normal process. It answers the system calls a server makes itself, so the server hardly ever talks to the real kernel. It needs no virtualization support, which makes it work on practically any VPS.

**[Kata Containers](https://katacontainers.io)** starts a small virtual machine for each container, with its own Linux kernel. The server is separated from your node by the same hardware virtualization that separates VPSes from each other. It needs access to KVM.

|                           | `runc` (default)    | gVisor                                    | Kata Containers                        |
| ------------------------- | ------------------- | ----------------------------------------- | -------------------------------------- |
| **Kernel a server uses**  | The node's          | gVisor's own, in userspace                | A separate Linux kernel in a VM        |
| **Needs KVM**             | No                  | No                                        | Yes                                    |
| **Start time**            | Unchanged           | Close to `runc`                           | Several seconds more                   |
| **Main cost**             | None                | Slower system calls, disk and network I/O | A VM per server, with memory set aside |
| **Compatibility**         | Everything          | Most software, some system calls missing  | Nearly everything, it is a real Linux  |
| **Memory and CPU limits** | Can be changed live | Can be changed live                       | Fixed when the server starts           |

### Which One Should I Use?

- **You host servers for people you don't know**, and they can upload their own jars, plugins or binaries: use Kata if the node has KVM, otherwise gVisor.
- **Your node is a VPS without nested virtualization**: gVisor is the only option of the two.
- **You only run your own servers, or trust everyone who has access**: stay on the default. Both runtimes cost performance and take away some features, listed under [What Changes for Your Servers](#what-changes-for-your-servers).

The setting applies to the whole node. To offer both, use separate nodes.

## Requirements

- **Debian 13 or Ubuntu 26.04** on `amd64` or `arm64`. The commands below are the same on both. Other distributions work too, but the installation differs.
- **Docker**, version 26 or newer for Kata. Podman is not supported: its Docker-compatible API ignores the requested runtime, so Wings refuses to start servers rather than running them without the isolation you asked for.
- **A bridge network**, which is the default. Wings refuses to start servers when [`docker.network.mode`](../configuration.md#docker-network-mode) is `host` or `container:...`.
- **For Kata: KVM and about 4 GB of free disk space** during the installation. On a dedicated server, enable virtualization (VT-x or AMD-V) in the BIOS. On a VPS, your provider has to offer nested virtualization.

Check for KVM before you pick Kata:

```bash
ls -l /dev/kvm
```

If this says `No such file or directory`, Kata can't run on the machine.

## Step 1: Install the Runtime

Install the runtime on the **host**, even if Wings itself runs in a container. Docker starts the server containers, so Docker is what needs to find it.

::::tabs key:runtime
=== gVisor

Add gVisor's APT repository and install the `runsc` package:

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo curl -fsSL https://gvisor.dev/archive.key -o /usr/share/keyrings/gvisor-archive-keyring.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/gvisor-archive-keyring.asc] https://storage.googleapis.com/gvisor/releases release main" | sudo tee /etc/apt/sources.list.d/gvisor.list
sudo apt update
sudo apt install -y runsc
```

Then register it with Docker. The package only does this for you when `/etc/docker/daemon.json` already exists, which it doesn't on a fresh Docker installation:

```bash
sudo runsc install
sudo systemctl reload docker
```

`runsc install` adds a `runsc` entry to `/etc/docker/daemon.json` and keeps your other settings. Reloading Docker does not stop running containers.

Keep the name `runsc`, since that is the one Wings asks Docker for.

Test it:

```bash
sudo docker run --rm --runtime=runsc alpine uname -r
```

This should print a version ending in `-gvisor`, such as `4.19.0-gvisor`.

=== Kata Containers

Neither distribution packages Kata, so install the official release archive. It is about 1 GB to download and takes up 2.2 GB in `/opt/kata`. Check the [releases page](https://github.com/kata-containers/kata-containers/releases) for the current version:

```bash
sudo apt update
sudo apt install -y ca-certificates curl zstd
KATA_VERSION=4.5.0
curl -fL -o kata-static.tar.zst "https://github.com/kata-containers/kata-containers/releases/download/${KATA_VERSION}/kata-static-${KATA_VERSION}-$(dpkg --print-architecture).tar.zst"
sudo tar --zstd -xf kata-static.tar.zst -C /
rm kata-static.tar.zst
```

Then link its shim into a directory where Docker's containerd looks for it:

```bash
sudo ln -sf /opt/kata/runtime-rs/bin/containerd-shim-kata-v2 /usr/local/bin/containerd-shim-kata-v2
```

You don't have to change `/etc/docker/daemon.json` or restart Docker.

Test it:

```bash
sudo docker run --rm --runtime=io.containerd.kata.v2 alpine uname -r
uname -r
```

The two versions should differ. The first one is the kernel inside the VM.
::::

## Step 2: Enable It in Wings

Open the node's configuration file. Where it is depends on how you installed Wings:

| Install                    | File                                           |
| -------------------------- | ---------------------------------------------- |
| Package or binary          | `/etc/calagopus-wings/config.yml`              |
| Docker Compose             | `config/config.yml` next to your `compose.yml` |
| All-in-One, Docker Compose | `wings-config.yml` next to your `compose.yml`  |
| All-in-One, package        | [Set a file first](../configuration.md)        |

Find the existing [`container_runtime`](../configuration.md#docker-container-runtime) line under `docker:` and change its value. Don't add a second `docker:` block, or Wings won't start.

::::tabs key:runtime
=== gVisor

```yaml
docker:
  container_runtime: gvisor
```

=== Kata Containers

```yaml
docker:
  container_runtime: kata
```

::::

The only valid values are `auto`, `gvisor` and `kata`. The Panel can't change this setting.

::: info `auto` does not detect anything
The default, `auto`, means "whatever Docker uses by default". Installing gVisor or Kata doesn't change what your servers run under until you set the option.

Don't make gVisor or Kata Docker's own default runtime (`default-runtime` in `daemon.json`) instead. Wings then doesn't know about it, and sets up mounts that keep servers from starting under these runtimes.
:::

Restart Wings afterwards:

::::tabs
=== Package or Binary Install

```bash
sudo systemctl restart wings
```

=== Docker Compose

```bash
sudo docker compose restart wings
```

=== All-in-One

```bash
sudo docker compose restart web
```

On a package install, run `sudo systemctl restart calagopus-panel` instead.

::::

Servers that are already running keep their old runtime. Each one switches the next time it is restarted.

## Step 3: Check That It Works

Restart a server from the Panel, then list the runtime of every running container on the node:

```bash
sudo docker ps -q | xargs sudo docker inspect --format '{{.HostConfig.Runtime}} {{.Name}}'
```

Servers show up under their UUID, with `runsc` for gVisor or `io.containerd.kata.v2` for Kata. A server that still says `runc` has not been restarted yet, or your Wings version is too old. Containers that Wings runs for itself stay on `runc`.

Try each kind of server you host before you move a production node over, especially with gVisor.

## What Changes for Your Servers

| Feature                                                                       | gVisor                                     | Kata Containers                            |
| ----------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------ |
| Memory and CPU limits                                                         | Work                                       | Work, changes need a server restart        |
| [Startup](../configuration.md#docker-startup-boost-enabled) and runtime boost | Work                                       | Little to no effect                        |
| Upload limit                                                                  | Works                                      | Not supported, the server refuses to start |
| Download limit                                                                | Not supported, the server refuses to start | Not supported, the server refuses to start |
| [Private network](./private-network.md)                                       | Does not work yet                          | Does not work yet                          |
| KVM and device passthrough                                                    | Does not work for most devices             | Does not work for most devices             |
| Hugepages passthrough                                                         | Does not work                              | The server fails to start                  |
| [Seccomp profile](../configuration.md#docker-container-apply-seccomp)         | Applied                                    | Not applied                                |
| [LXCFS](../installation/binary.md#optional-lxcfs)                             | Skipped, not needed                        | Skipped, not needed                        |

Neither runtime restricts the network. A server can still reach everything it could reach before.

### Bandwidth Limits

Wings refuses to start a server whose bandwidth limit it can't enforce. Remove the limit from the server, or set [`docker.bandwidth.backend`](../configuration.md#docker-bandwidth-backend) to `disabled` to start such servers without their limits.

If you add such a limit while the server is running, Wings only logs an error. The server keeps running without the limit and refuses its next start.

### Private Network

The [private network](./private-network.md) places its addresses in the network namespace of the server's container. gVisor and Kata both bring their own network stack, so a server currently never sees those addresses and can't connect to them. Wings does not warn you about this.

This limit is temporary and will be fixed before Wings 1.3.0 is released. Until then, keep servers that use private connections on a node with the default runtime.

### Devices

Passed-through devices still show up inside the server, but opening most of them fails. This includes `/dev/kvm`. Keep servers that need a device on a node with the default runtime.

### Performance Under gVisor

Pure computation runs at close to normal speed. Everything that goes through the kernel gets slower: many small files, heavy disk writes, lots of network packets. gVisor's [performance guide](https://gvisor.dev/docs/architecture_guide/performance/) explains where the cost comes from.

If a server crashes under gVisor but works with the default runtime, it probably needs something gVisor doesn't implement. See the [compatibility page](https://gvisor.dev/docs/user_guide/compatibility/) for the known gaps.

### Sizing Servers Under Kata

A VM gets its memory and CPUs when it boots and keeps them until the server restarts:

- **Set a memory and a CPU limit on every server.** Without them the VM gets Kata's defaults of 2 GiB of memory and 1 virtual CPU, no matter how large the node is. Wings logs a warning when it starts such a server.
- **A server may see more CPUs than its limit.** VMs only have whole CPUs, so a 100% limit shows up as 2. The limit itself is still enforced.
- **Running out of memory looks like a normal kill.** The server stops with exit code 137, without being reported as out of memory.

To change the defaults for servers without limits, add a drop-in file. It applies to every VM started afterwards:

```bash
sudo mkdir -p /opt/kata/share/defaults/kata-containers/runtime-rs/config.d
sudo tee /opt/kata/share/defaults/kata-containers/runtime-rs/config.d/50-size.toml > /dev/null <<EOF
[hypervisor.qemu]
default_memory = 4096
default_vcpus = 2
EOF
```

`default_memory` is in MiB.

## Updating

Keep the runtime up to date like the rest of your system, since it is now part of what isolates your servers.

- **gVisor** updates with `sudo apt update && sudo apt upgrade`.
- **Kata Containers** has no automatic updates. Watch its [releases](https://github.com/kata-containers/kata-containers/releases), stop your servers, and repeat the download and `tar` commands from [step 1](#step-1-install-the-runtime) with the new version. The link and your drop-in files stay in place.

Restart your servers after either update so they run on the new version.

## Going Back

Set `container_runtime` back to `auto`, restart Wings, then restart your servers. Server files are ordinary files on the node under every runtime, so there is nothing to convert.

## Troubleshooting

::: details `unknown or invalid runtime name: runsc` {open}
gVisor is installed but not registered with Docker. Run `sudo runsc install` and `sudo systemctl reload docker`, then check that `sudo docker info` lists `runsc` under `Runtimes`.
:::

::: details `"containerd-shim-kata-v2": file does not exist` {open}
The link from [step 1](#step-1-install-the-runtime) is missing or points to the wrong place. Check it with `ls -lL /usr/local/bin/containerd-shim-kata-v2`.
:::

::: details `failed to connect to Vsock` with `within 10s` {open}
The VM did not boot fast enough. This happens on nodes that are virtual machines themselves, mostly when several servers start at once. Give it more time:

```bash
sudo mkdir -p /opt/kata/share/defaults/kata-containers/runtime-rs/config.d
sudo tee /opt/kata/share/defaults/kata-containers/runtime-rs/config.d/50-timeout.toml > /dev/null <<EOF
[agent.kata]
dial_timeout_ms = 1000
reconnect_timeout_ms = 60000
EOF
```

:::

::: details `download bandwidth limits have no effect on gVisor containers` or `bandwidth limits are not supported on Kata containers` {open}
The server has a limit the runtime can't enforce. See [Bandwidth Limits](#bandwidth-limits).
:::

::: details `docker.container_runtime is not supported with podman` {open}
Wings is connected to Podman. Switch the node to Docker, or set `container_runtime` back to `auto`.
:::

::: details `does not support the host network mode` {open}
[`docker.network.mode`](../configuration.md#docker-network-mode) is set to `host`. Set it back to the name of the Wings network, `calagopus_nw` by default.
:::
