import {
  HomeOutlined,
  HomeFilled,
  SettingOutlined,
  SettingFilled,
  ReloadOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  ZoomInOutlined,
} from "@ant-design/icons";
import type { ComponentType } from "react";
import {
  AuditOutline,
  AuditSolid,
  DashboardOutline,
  DashboardSolid,
  MailBoxOutline,
  MailBoxSolid,
  OrganigramOutline,
  OrganigramSolid,
  BriefCaseOutline,
  BriefCaseSolid,
  ShieldOutline,
  ShieldSolid,
  TeamOutline,
  TeamSolid,
  UsersOutline,
  UsersSolid,
  FilterOutline,
  CloudDownloadOutline,
  SliderOutline,
  CloudUploadOutline,
  MaleOutline,
  FemaleOutline,
  GoogleColor,
  MicrosoftColor,
  LockOutline,
  ChangePasswordOutline,
} from "./CustomIcons";

export type IconAlias =
  | "home"
  | "dashboard"
  | "team"
  | "settings"
  | "users"
  | "shield"
  | "organigram"
  | "safety"
  | "mailBox"
  | "refresh"
  | "add"
  | "edit"
  | "delete"
  | "detail"
  | "filter"
  | "upload"
  | "download"
  | "slider"
  | "male"
  | "female"
  | "audit"
  | "user"
  | "google"
  | "microsoft"
  | "lock"
  | "changePassword";
export type IconVariant = "solid" | "outline";

interface IconEntry {
  outline: ComponentType<any>;
  solid: ComponentType<any>;
  defaultVariant: IconVariant;
}

export const ICON_REGISTRY: Record<IconAlias, IconEntry> = {
  home: { outline: HomeOutlined, solid: HomeFilled, defaultVariant: "outline" },
  dashboard: {
    outline: DashboardOutline,
    solid: DashboardSolid,
    defaultVariant: "outline",
  },
  team: {
    outline: TeamOutline,
    solid: TeamSolid,
    defaultVariant: "outline",
  },
  settings: {
    outline: SettingOutlined,
    solid: SettingFilled,
    defaultVariant: "outline",
  },
  organigram: {
    outline: OrganigramOutline,
    solid: OrganigramSolid,
    defaultVariant: "outline",
  },
  users: {
    outline: UsersOutline,
    solid: UsersSolid,
    defaultVariant: "outline",
  },
  shield: {
    outline: ShieldOutline,
    solid: ShieldSolid,
    defaultVariant: "outline",
  },
  audit: {
    outline: AuditOutline,
    solid: AuditSolid,
    defaultVariant: "outline",
  },
  safety: {
    outline: BriefCaseOutline,
    solid: BriefCaseSolid,
    defaultVariant: "outline",
  },
  mailBox: {
    outline: MailBoxOutline,
    solid: MailBoxSolid,
    defaultVariant: "outline",
  },
  refresh: {
    outline: ReloadOutlined,
    solid: ReloadOutlined,
    defaultVariant: "outline",
  },
  add: {
    outline: PlusOutlined,
    solid: PlusOutlined,
    defaultVariant: "outline",
  },
  edit: {
    outline: EditOutlined,
    solid: EditOutlined,
    defaultVariant: "outline",
  },
  delete: {
    outline: DeleteOutlined,
    solid: DeleteOutlined,
    defaultVariant: "outline",
  },
  detail: {
    outline: ZoomInOutlined,
    solid: ZoomInOutlined,
    defaultVariant: "outline",
  },
  filter: {
    outline: FilterOutline,
    solid: FilterOutline,
    defaultVariant: "outline",
  },
  download: {
    outline: CloudDownloadOutline,
    solid: CloudDownloadOutline,
    defaultVariant: "outline",
  },
  slider: {
    outline: SliderOutline,
    solid: SliderOutline,
    defaultVariant: "outline",
  },
  upload: {
    outline: CloudUploadOutline,
    solid: CloudUploadOutline,
    defaultVariant: "outline",
  },
  male: {
    outline: MaleOutline,
    solid: MaleOutline,
    defaultVariant: "outline",
  },
  female: {
    outline: FemaleOutline,
    solid: FemaleOutline,
    defaultVariant: "outline",
  },
  user: {
    outline: UserOutlined,
    solid: UserOutlined,
    defaultVariant: "outline",
  },
  google: {
    outline: GoogleColor,
    solid: GoogleColor,
    defaultVariant: "outline",
  },
  microsoft: {
    outline: MicrosoftColor,
    solid: MicrosoftColor,
    defaultVariant: "outline",
  },
  lock: {
    outline: LockOutline,
    solid: LockOutline,
    defaultVariant: "outline",
  },
  changePassword: {
    outline: ChangePasswordOutline,
    solid: ChangePasswordOutline,
    defaultVariant: "outline",
  },
};
