import type { IconName } from "tech-stack-icons"

import { skillIconNames } from "@/lib/skill-icons.generated"

const labels: Record<string, string> = {
  nextjs: "Next.js",
  typescript: "TypeScript",
  react: "React",
  reactnative: "React Native",
  expo: "Expo",
  tailwindcss: "Tailwind CSS",
  nodejs: "Node.js",
  postgresql: "PostgreSQL",
  mongodb: "MongoDB",
  prisma: "Prisma",
  docker: "Docker",
  git: "Git",
  github: "GitHub",
  figma: "Figma",
  vercel: "Vercel",
}

const tones = [
  "border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
  "border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  "border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
] as const

function labelFromIcon(icon: string) {
  return (
    labels[icon] ??
    icon
      .replaceAll(/[-_]/g, " ")
      .replace(/\b\w/g, (character) => character.toUpperCase())
  )
}

export const skills = skillIconNames.map((icon, index) => ({
  name: labelFromIcon(icon),
  icon: icon as IconName,
  tone: tones[index % tones.length],
}))

export const defaultSkillIcons = [
  "nextjs",
  "typescript",
  "react",
  "reactnative",
  "expo",
  "tailwindcss",
  "nodejs",
  "postgresql",
  "mongodb",
  "prisma",
  "docker",
  "git",
  "github",
  "figma",
  "vercel",
]
