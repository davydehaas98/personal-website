import type { LogoName } from '../logos/logos'

export type Project = {
  name: string
  repository: string
  description: string
  logos: LogoName[] // the first one is the project's icon
}

export const projects: Project[] = [
  {
    name: 'Homelab',
    repository: 'davydehaas98/homelab',
    description: 'Kubernetes at home on Talos Linux and Argo CD. This website runs on it.',
    logos: ['kubernetes', 'talos', 'helm', 'argo', 'terraform', 'authentik', 'cilium', 'prometheus', 'grafana'],
  },
  {
    name: 'Home server',
    repository: 'davydehaas98/home-server',
    description: 'My home server configuration with Docker Compose and a Plex media stack.',
    logos: ['docker', 'terraform', 'linux', 'plex'],
  },
  {
    name: 'Advent of Code',
    repository: 'davydehaas98/advent-of-code',
    description: 'My solutions to the Advent of Code puzzles.',
    logos: ['openjdk', 'maven'],
  },
  {
    name: 'Project Euler',
    repository: 'davydehaas98/project-euler',
    description: 'My solutions to the Project Euler problems.',
    logos: ['openjdk', 'python'],
  },
  {
    name: 'Screeps',
    repository: 'davydehaas98/screeps-script',
    description: 'My script for Screeps, an MMO strategy game for programmers.',
    logos: ['javascript'],
  },
  {
    name: 'VTK visualization',
    repository: 'davydehaas98/vcs7-visualization',
    description: 'Visualization assignment for the Fontys VR minor, built with VTK.',
    logos: ['python'],
  },
]
