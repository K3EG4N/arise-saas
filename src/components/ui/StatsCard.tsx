import type { ReactNode } from "react";
import { Card } from "antd";

interface IStatsListItem {
  label: string;
  value: number;
}

interface IStatsListCard {
  title: string;
  total: number;
  totalLabel: string;
  items: IStatsListItem[];
  icon: ReactNode;
  loading?: boolean;
}

export const StatsListCard = ({
  title,
  total,
  totalLabel,
  items,
  icon,
  loading,
}: IStatsListCard) => {
  return (
    <Card loading={loading}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-stone-500">{title}</p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold">{total}</span>
            <span>{totalLabel}</span>
          </div>
        </div>

        <span className="bg-jade-50 text-jade-600 flex size-10 shrink-0 items-center justify-center rounded text-[20px]">
          {icon}
        </span>
      </div>

      <div className="mt-2 flex w-full flex-wrap items-stretch gap-x-4 gap-y-2">
        {items.map((item, i) => (
          <div
            key={i}
            className={`flex flex-1 items-center justify-center gap-2 px-2 py-2 whitespace-nowrap ${
              i > 0 ? "border-l border-stone-100" : ""
            }`}
          >
            <span className="text-sm text-stone-500">{item.label}</span>
            <span className="font-semibold text-stone-800 tabular-nums">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};
