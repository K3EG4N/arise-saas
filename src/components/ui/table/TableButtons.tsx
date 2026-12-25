import { Button, Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";

export const TableButton = ({ button }: { button: ITableButtons }) => {
  if ("items" in button) {
    const menuItems: MenuProps["items"] = button.items.map((item, index) => ({
      key: item.key ?? String(index),
      label: item.label,
      extra: item.extra,
      icon: item.icon,
      disabled: item.disabled,
      onClick: item.onClick,
    }));

    return (
      <Dropdown
        menu={{ items: menuItems }}
        trigger={["click"]}
        classNames={{
          item: "group flex items-center hover:![color:#00A86B] [&_.ant-dropdown-menu-title-content]:flex [&_.ant-dropdown-menu-title-content]:items-center",
          itemIcon:
            "!text-base !flex !items-center !justify-center !m-0 !mr-2 !transition-none group-hover:![color:#00A86B]",
        }}
      >
        <Button
          type={button.type}
          icon={button.icon}
          disabled={button.disabled}
        >
          {button.label}
          <DownOutlined />
        </Button>
      </Dropdown>
    );
  }

  return (
    <Button
      type={button.type}
      icon={button.icon}
      disabled={button.disabled}
      onClick={button.onClick}
    >
      {button.label}
    </Button>
  );
};
