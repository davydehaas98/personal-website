import {
  siApachemaven,
  siArgo,
  siAuthentik,
  siCilium,
  siDocker,
  siGithub,
  siGrafana,
  siHelm,
  siJavascript,
  siKubernetes,
  siLinux,
  siNestjs,
  siOpenjdk,
  siPlex,
  siPrometheus,
  siPython,
  siSpring,
  siTalos,
  siTerraform,
  siTypescript,
} from 'simple-icons'

import { aws, linkedin } from './custom-logos'

// Only the icons imported here end up in the bundle, not all of Simple Icons.
export const logos = {
  argo: siArgo,
  authentik: siAuthentik,
  aws,
  cilium: siCilium,
  docker: siDocker,
  github: siGithub,
  grafana: siGrafana,
  helm: siHelm,
  javascript: siJavascript,
  kubernetes: siKubernetes,
  linkedin,
  linux: siLinux,
  maven: siApachemaven,
  nestjs: siNestjs,
  openjdk: siOpenjdk,
  plex: siPlex,
  prometheus: siPrometheus,
  python: siPython,
  spring: siSpring,
  talos: siTalos,
  terraform: siTerraform,
  typescript: siTypescript,
}

export type LogoName = keyof typeof logos
