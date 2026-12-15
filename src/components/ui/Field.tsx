import { Tooltip, Typography } from "antd";
import { resolveIcon } from "@/utils/resolveIcon";
import type { ReactNode } from "react";

const labelStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 500,
  marginBottom: "3px",
};

const rightLabelStyle: React.CSSProperties = {
  fontSize: "11.5px",
  marginBottom: "3px",
  color: "#8c8c8c",
};

interface FieldProps {
  label: string;
  children: ReactNode;
  className?: string;
  rightLabel?: ReactNode;
  required?: boolean;
  tooltip?: string;
}

export const Field = ({
  label,
  children,
  className = "w-full",
  rightLabel,
  required,
  tooltip,
}: FieldProps) => (
  <div className={className}>
    <div className="flex items-center justify-between">
      <div>
        <Typography.Text style={labelStyle}>{label}</Typography.Text>
        {required ? (
          <Typography.Text style={{ color: "#E3281D", marginLeft: "2.5px" }}>
            *
          </Typography.Text>
        ) : null}
        {tooltip && (
          <Tooltip title={tooltip}>
            <span
              className="ml-1 cursor-help text-stone-400"
              style={{ fontSize: 12 }}
            >
              {resolveIcon("info")?.element}
            </span>
          </Tooltip>
        )}
      </div>
      {typeof rightLabel === "string" ? (
        <Typography.Text style={rightLabelStyle}>{rightLabel}</Typography.Text>
      ) : (
        rightLabel
      )}
    </div>
    {children}
  </div>
);
