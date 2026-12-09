import { Badge, Button, theme } from "antd";

interface IFilterToggleButton {
  open: boolean;
  activeCount: number;
  onToggle: () => void;
}

const FilterLinesIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M1.5 3.5h11M3.5 7h7M5.5 10.5h3" />
  </svg>
);

export const FilterToggleButton = ({
  open,
  activeCount,
  onToggle,
}: IFilterToggleButton) => {
  const { token } = theme.useToken();

  return (
    <Button
      icon={<FilterLinesIcon />}
      aria-expanded={open}
      onClick={onToggle}
      className={open ? "bg-gray-100!" : undefined}
    >
      Filtros
      {activeCount > 0 && (
        <Badge
          count={activeCount}
          color={token.colorPrimary}
          size="small"
          className="ml-0.5"
        />
      )}
    </Button>
  );
};
