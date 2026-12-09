---
title: "I used AI to rip apart my company"
description: "I’m building a fictional two-site manufacturer to see how much infrastructure work AI agents can take on."
pubDate: 2026-12-08
---

Sorry for the salacious headline, but let me explain. I’ve built plenty of infrastructure. I want to build an “agentic enterprise” so that I can learn directly about AI for IT Operations and how agentic AI actually works. I can’t rip apart a publicly traded company’s processes and infrastructure because the shareholders would be mad. I could build a virtual company called Callahan Auto Components to show people how they could rip apart the processes and infrastructure of their own enterprise if given the chance!

Over the next few weeks I’ll take you on my journey to build a virtual enterprise. Complete with networking, servers, applications and the dreaded 8th layer…….users. Be warned there will be a lot of AI. It will be limited to the planning, deployment and maintenance of the infrastructure, services and apps we’re building for Callahan Auto Components. Not to write the articles you’re reading.

So here’s the plan to leverage my homelab and likely some free public cloud services to create virtual infrastructure. Callahan is a small company that is ripe for digital transformation. The company has a headquarters and a manufacturing plant and a total of a few hundred employees. One of those employees is an overworked and underpaid IT Director (that’s us) that wants to automate as much as possible.

## Build plan

* Stage 1 - Infrastructure and core services
* Stage 2 - Business and IT service applications
* Stage 3 - AI infrastructure
* Stage 4 - Enterprise simulation
* Stage 5 - AI for IT

## Infrastructure

* Proxmox - Hypervisor
* Docker - Enterprise application hosting
* OPNsense - Routing and connectivity
* NetBox - IT Source of Truth
* Zabbix - Infrastructure monitoring
* Windows Server 2025 Eval - Active Directory, DNS and Group Policy
* Windows 11 Eval - Virtual desktops
* GLPI - Service desk and change mgmt
* ERPNext - Enterprise business operations
* LangChain - Enterprise AI
* OpenAI Codex - Infrastructure build agent
* Google Antigravity - Infrastructure build agent
* HP - virtual multi-function printer

## Stage 1 build

Let’s start with some ground rules. Antigravity and Codex have access to a shared workspace on my PC and have access to the internet using their built-in browsers. I gave Codex and Antigravity SSH access to my ESXi host through the SSH client on my PC. The private keys stay on my PC. SSH authentication happens locally, and the models don’t receive the key material. This access should facilitate everything for stage 1. I also instructed the agents to escalate any tasks back to me if they involved sensitive data or if the token usage wouldn't justify AI execution.

Stage 1 includes building two virtual Proxmox hosts and a small witness VM, two routers, two domain controllers with DHCP, DNS and Group Policy, a file server, a Docker host to run GLPI and ERPNext and of course a few virtual Windows 11 VMs.

I started the agent-led build on Monday, December 7, at 17:08. I went to bed and left agents working towards the goal of completing Stage 1. I woke up the next morning with two working hypervisors and a functioning multi-site network. By 20:16 on December 8, roughly 6 million tokens later, the build was still running! One thing we can all take comfort in. Despite AI being able to deploy infrastructure pretty much unsupervised, it’s extremely slow. That’s something that I think we’ll explore in future. We’ll take a detailed look at how that progressed in the next entry. For now here are some screenshots I captured of Callahan Auto’s core infrastructure being built mostly autonomously.

![Proxmox cluster summary showing two nodes online and nine running virtual machines.](/blog/i-used-ai-to-rip-apart-my-company/proxmox-cluster.png)

![PowerShell on the headquarters domain controller showing ping replies from a lab address and from 8.8.8.8.](/blog/i-used-ai-to-rip-apart-my-company/domain-controller-connectivity.png)

![Active Directory Users and Computers showing the headquarters and manufacturing site folders and synthetic test users.](/blog/i-used-ai-to-rip-apart-my-company/active-directory-users.png)
