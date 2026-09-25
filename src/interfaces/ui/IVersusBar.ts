export interface IVersusBar {
  title: string;
  subtitle?: {
    value: string | number;
    label?: string;
  };
  items: VersusBarItem[];
  loading?: boolean;
  variant?: "top" | "bottom";
  icon?: React.ReactNode;
}

interface VersusBarItem {
  name: string;
  value: number;
  color: string;
}
