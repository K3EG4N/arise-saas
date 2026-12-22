import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Breadcrumb, Button, Divider, Tooltip } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { BellOutline, SettingsOutline } from "@/icons/CustomIcons";
import { CustomSearch } from "../ui/CustomSearch";
import { Kbd } from "../ui/Kbd";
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
    <header className="flex h-15 shrink-0 items-center gap-3 rounded-lg bg-white px-5 shadow">
      <Breadcrumb
        className="min-w-0 truncate text-[13px]"
        items={[
          {
            title: <HomeOutlined className="cursor-pointer" />,
            onClick: () => navigate("/"),
          },
          ...breadcrumb.map((title) => ({ title })),
        ]}
      />

      <div className="ml-auto flex items-center gap-3">
        <div className="w-75">
          <CustomSearch
            placeholder="Buscar empleados, áreas, equipos..."
            suffix={<Kbd>Ctrl + K</Kbd>}
            hotkey="k"
          />
        </div>

        <Divider orientation="vertical" className="m-0! h-6!" />

        <Tooltip title="Notificaciones">
          <Button icon={<BellOutline />} type="text" />
        </Tooltip>

        <Tooltip title="Configuración">
          <Button icon={<SettingsOutline />} type="text" />
        </Tooltip>
      </div>
    </header>
  );
};
