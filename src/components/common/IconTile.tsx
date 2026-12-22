import type { LucideIcon } from "lucide-react";

const tones = {
  mint: "bg-mint text-action",
  soft: "bg-soft text-forest",
  forest: "bg-forest text-white",
};
const sizes = { sm: "size-10.5", md: "size-11", lg: "size-12", xl: "size-14" };

type IconTileProps = { icon: LucideIcon; tone?: keyof typeof tones; size?: keyof typeof sizes };

export function IconTile({ icon: Icon, tone = "mint", size = "md" }: IconTileProps) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-[14px] ${tones[tone]} ${sizes[size]}`}>
      <Icon size={22} aria-hidden />
    </span>
  );
}
