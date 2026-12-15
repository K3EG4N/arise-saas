import { Avatar } from "antd";
import { resolveIcon } from "@/icons/resolveIcon";

interface AvatarWithNameProps {
  name: string;
  subtitle?: string;
  photo?: string | null;
}

export const AvatarWithName = ({
  name,
  subtitle,
  photo,
}: AvatarWithNameProps) => (
  <div className="flex min-w-0 items-center gap-3">
    <Avatar
      size={36}
      shape="square"
      draggable={false}
      src={photo || undefined}
      icon={resolveIcon("user")?.element}
      className="border-jade-100! bg-jade-50! text-jade-600! shrink-0 rounded border text-lg"
    />
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="truncate">{name}</span>
      {subtitle && (
        <span className="truncate text-xs text-stone-400">{subtitle}</span>
      )}
    </div>
  </div>
);
