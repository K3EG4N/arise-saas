import { ConfigProvider, Dropdown, Button } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { IMenuDropdown } from "@/interfaces/ui/IMenuDropdown";

export const MenuDropdown = ({ options }: IMenuDropdown) => {
  return (
    <ConfigProvider wave={{ disabled: true }}>
      <Dropdown
        menu={{ items: options }}
        trigger={["click"]}
        classNames={{
          item: "group flex items-center hover:![color:#00A86B] [&_.ant-dropdown-menu-title-content]:flex [&_.ant-dropdown-menu-title-content]:items-center",
          itemIcon:
            "!text-base !flex !items-center !justify-center !w-4 !h-4 !min-w-4 !m-0 !mr-2 !transition-none group-hover:![color:#00A86B]",
        }}
      >
        <Button icon={<MoreOutlined />} variant="text" color="default" />
      </Dropdown>
    </ConfigProvider>
  );
};
