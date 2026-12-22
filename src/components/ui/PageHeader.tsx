import type { IPageHeader } from "@/interfaces/ui/IPageHader";
import { Typography } from "antd";

export const PageHeader = ({ title, description }: IPageHeader) => {
  return (
    <section className="flex w-full justify-between">
      <div>
        <Typography.Title level={2} style={{ marginBottom: 0 }}>
          {title}
        </Typography.Title>
        <Typography.Text type="secondary">{description}</Typography.Text>
      </div>
    </section>
  );
};
