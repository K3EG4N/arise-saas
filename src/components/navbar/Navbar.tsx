import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Breadcrumb, Button, Tooltip } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { BellOutline, ChatOutline } from "@/icons/CustomIcons";
import { CustomSearch } from "../ui/CustomSearch";
import { Kbd } from "../ui/Kbd";
import { SettingsPopover } from "./SettingsPopover";
import type { IMenu, IMenuItem } from "@/interfaces/IMenu";

interface NavbarProps {
  menu: IMenu[];
}

const findTrail = (items: IMenuItem[], pathname: string): IMenuItem[] => {
  for (const item of items) {
    const childTrail = findTrail(item.children ?? [], pathname);
    if (childTrail.length > 0) return [item, ...childTrail];

    const path = `/${item.url}`;
    if (pathname === path || pathname.startsWith(`${path}/`)) return [item];
  }
  return [];
};

const getBreadcrumb = (menu: IMenu[], pathname: string) => {
  for (const group of menu) {
    const trail = findTrail(group.items ?? [], pathname);
    if (trail.length > 0)
      return [group.title, ...trail.map((item) => item.name)];
  }
  return [];
};

export const Navbar = ({ menu }: NavbarProps) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const breadcrumb = useMemo(
    () => getBreadcrumb(menu, pathname),
    [menu, pathname],
  );

  return (
    <header className="grid h-15 shrink-0 grid-cols-[minmax(0,1fr)_min(440px,40%)_minmax(max-content,1fr)] items-center gap-6 rounded-lg bg-white pr-3 pl-5 shadow">
      <Breadcrumb
        className="min-w-0 overflow-hidden text-[13px] whitespace-nowrap [&_ol]:flex-nowrap!"
        items={[
          {
            title: <HomeOutlined className="cursor-pointer" />,
            onClick: () => navigate("/"),
          },
          ...breadcrumb.map((title) => ({ title })),
        ]}
      />

      <CustomSearch
        placeholder="Buscar empleados, páginas o acciones"
        suffix={<Kbd>Ctrl + K</Kbd>}
        size="large"
        hotkey="k"
      />

      <div className="flex items-center justify-end gap-1">
        <Tooltip title="Chat">
          <Button
            aria-label="Chat"
            icon={<ChatOutline />}
            type="text"
            size="large"
          />
        </Tooltip>

        <Tooltip title="Notificaciones">
          <Button
            aria-label="Notificaciones"
            icon={<BellOutline />}
            type="text"
            size="large"
          />
        </Tooltip>

        <SettingsPopover />
      </div>
    </header>
  );
};
