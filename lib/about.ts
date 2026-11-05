export const aboutIntro =
  "Hello, I'm Muhammad Yafi' Taqiyuddin. I'm a Software Engineer and UI/UX Designer, as well as an Informatics Engineering student at Universitas Negeri Semarang who enjoys building digital products that feel polished, useful, and worth coming back to.\n\nMy main focus is creating web platforms and mobile apps that are functional, efficient, and comfortable to use. I enjoy blending design thinking with programming logic using modern tools such as Next.js, TypeScript, Tailwind CSS, and React Native.\n\nI believe meaningful work often starts with curiosity, thoughtful conversations, and a shared willingness to grow. Because of that, I am always open to exchanging ideas, collaborating on projects, or simply talking about technology, design, and digital products."

export function aboutParagraphs(value: string) {
  return value
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}
