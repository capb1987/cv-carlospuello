import type { Skill } from "@/types/icon";
import type { IconType } from "react-icons";
import {
  SiAstro,
  SiNextdotjs,
  SiReact,
  SiStrapi,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const icons: Record<string, IconType> = {
  react: SiReact,
  astro: SiAstro,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  strapi: SiStrapi,
};

interface StackIconsProps {
  skills: Skill[];
}

export default function StackIcons({ skills }: StackIconsProps) {
  return (
    <ul className="mt-4 flex flex-wrap sm:justify-center md:justify-start items-center gap-2">
      {skills.map((skill) => {
        const TechnologyIcon = icons[skill.icon];

        return (
          <li
            key={skill.name}
            className="stack-badge badge badge-ghost group h-auto gap-1.5 px-2 py-1 text-[11px] font-medium cursor-default"
          >
            {TechnologyIcon ? (
              <TechnologyIcon
                className="stack-badge-icon size-3.5"
                aria-hidden="true"
              />
            ) : null}
            {skill.name}
          </li>
        );
      })}
    </ul>
  );
}
