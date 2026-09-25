import type { IVersusBar } from "@/interfaces/ui/IVersusBar";
import { Card, Typography } from "antd";

export const VersusCard = ({
  title,
  subtitle,
  items,
  loading,
  icon,
  variant = "top",
}: IVersusBar) => {
  const legendVertical = (
    <div className="mt-1.5 flex flex-col items-stretch gap-1">
      {items.map((item, i) => (
        <div key={i} className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate text-xs text-stone-500">{item.name}</span>
          </div>
          <p className="leading-none font-medium text-stone-800">
            {item.value}%
          </p>
        </div>
      ))}
    </div>
  );

  const legendHorizontal = (
    <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-xs text-stone-500">{item.name}</span>
          <span className="text-xs font-medium text-stone-800">
            {item.value}%
          </span>
        </div>
      ))}
    </div>
  );

  const bar = (
    <div className="mt-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
      {items.map((item, i) => (
        <span
          key={i}
          className="h-full cursor-default"
          style={{
            flexGrow: Math.max(item.value, 0.001),
            backgroundColor: item.color,
          }}
        />
      ))}
    </div>
  );

  return (
    <Card loading={loading}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <p className="text-stone-500">{title}</p>
          {subtitle && (
            <div className="flex items-center gap-2">
              <Typography.Title level={3} style={{ marginBottom: 0 }}>
                {subtitle.value}
              </Typography.Title>
              <p>{subtitle.label}</p>
            </div>
          )}
        </div>

        {icon && (
          <span className="bg-jade-50 text-jade-600 flex size-10 shrink-0 items-center justify-center rounded text-[20px]">
            {icon}
          </span>
        )}
      </div>

      {variant === "top" && legendVertical}

      {bar}

      {variant === "bottom" && legendHorizontal}
    </Card>
  );
};
