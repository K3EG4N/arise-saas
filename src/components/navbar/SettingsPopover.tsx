import { useState } from "react";
import { Button, Divider, Popover, Segmented, Tooltip } from "antd";
import {
  CustomerServiceOutlined,
  DesktopOutlined,
  GiftOutlined,
  MoonOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { SettingsOutline } from "@/icons/CustomIcons";

const THEME_OPTIONS = [
  { label: "Claro", value: "light", icon: <SunOutlined /> },
  { label: "Oscuro", value: "dark", icon: <MoonOutlined /> },
  { label: "Sistema", value: "system", icon: <DesktopOutlined /> },
];

const HELP_OPTIONS = [
  { label: "Novedades", icon: <GiftOutlined />, extra: "Versión 1.0.0" },
  { label: "Soporte", icon: <CustomerServiceOutlined /> },
];

export const SettingsPopover = () => {
  const [open, setOpen] = useState(false);

  const content = (
    <div className="flex w-72 flex-col">
      <span className="px-2 pb-1.5 text-xs text-stone-500">Tema</span>
      <Segmented block value="light" options={THEME_OPTIONS} />

      <Divider className="mt-3! mb-3!" />

      <span className="px-2 pb-1.5 text-xs text-stone-500">Ayuda</span>
      {HELP_OPTIONS.map(({ label, icon, extra }) => (
        <button
          key={label}
          type="button"
          className="focus-visible:ring-jade-500 flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 text-left text-sm text-stone-700 transition-colors hover:bg-stone-100 focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="flex text-base">{icon}</span>
          <span className="flex-1">{label}</span>
          {extra && <span className="text-xs text-stone-500">{extra}</span>}
        </button>
      ))}
    </div>
  );

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement="bottomRight"
      arrow={false}
      align={{ offset: [0, 14] }}
      content={content}
    >
      <Tooltip title={open ? "" : "Configuración"}>
        <Button
          aria-label="Configuración"
          aria-expanded={open}
          icon={<SettingsOutline />}
          type="text"
          size="large"
        />
      </Tooltip>
    </Popover>
  );
};
