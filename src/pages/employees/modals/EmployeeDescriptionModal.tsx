import { Avatar, Modal, Tag } from "antd";
import type { IEmployeeDetailModal } from "@/interfaces/employee/IEmployee";
import {
  BankOutlined,
  ApartmentOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  StopOutlined,
  IdcardOutlined,
  ManOutlined,
  WomanOutlined,
  GiftOutlined,
  PhoneOutlined,
  UserOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { getAvatarColors, getInitials } from "@/utils/avatar";

export const EmployeeDescriptionModal = ({
  open,
  onClose,
  employee,
}: IEmployeeDetailModal) => {
  const hasPhoto = Boolean(employee?.photo);
  const colors = getAvatarColors(employee?.name ?? "");

  return (
    <Modal open={open} centered width={680} footer={null} onCancel={onClose}>
      <div className="flex items-center gap-4">
        <Avatar
          size={112}
          shape="square"
          draggable={false}
          src={employee?.photo || undefined}
          className="shrink-0 rounded font-semibold"
          style={
            hasPhoto
              ? undefined
              : {
                  backgroundColor: colors.bg,
                  color: colors.text,
                  fontSize: "50px",
                }
          }
        >
          {!hasPhoto && getInitials(employee?.name ?? "")}
        </Avatar>
        <div>
          <p className="text-[22px] font-medium">{employee?.name}</p>
          <p className="text-sm text-gray-500">{employee?.position}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-gray-500">{employee?.code}</span>
            <span>•</span>
            <Tag
              color={
                employee?.statusCode === "ACT"
                  ? "green"
                  : employee?.statusCode === "INA"
                    ? "red"
                    : "orange"
              }
            >
              {employee?.status}
            </Tag>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 text-sm">
        <div>
          <p className="mb-2 font-medium">Corporativo</p>
          <div className="grid grid-cols-2 gap-x-8">
            <InfoRow
              icon={<BankOutlined />}
              label="Área"
              value={employee?.area}
            />
            <InfoRow
              icon={<ApartmentOutlined />}
              label="Departamento"
              value={employee?.department}
            />
            <InfoRow
              icon={<EnvironmentOutlined />}
              label="País"
              value={employee?.country ?? "—"}
            />
            <InfoRow
              icon={<CalendarOutlined />}
              label="Fecha de ingreso"
              value={employee?.hireDate}
            />
            <InfoRow
              icon={<StopOutlined />}
              label="Fecha de cese"
              value={employee?.terminationDate ?? "—"}
            />
          </div>
        </div>

        <div>
          <p className="mb-2 font-medium">Personal</p>
          <div className="grid grid-cols-2 gap-x-8">
            <InfoRow
              icon={<IdcardOutlined />}
              label="DNI"
              value={employee?.dni}
            />
            <InfoRow
              icon={
                employee?.gender === 1 ? <WomanOutlined /> : <ManOutlined />
              }
              label="Género"
              value={employee?.gender === 1 ? "Femenino" : "Masculino"}
            />
            <InfoRow
              icon={<GiftOutlined />}
              label="Fecha de nacimiento"
              value={employee?.birthDate}
            />
            <InfoRow
              icon={<PhoneOutlined />}
              label="Teléfono"
              value={employee?.phone ?? "—"}
            />
          </div>
        </div>

        <div>
          <p className="mb-2 font-medium">Sistema</p>
          <div className="grid grid-cols-2 gap-x-8">
            <InfoRow
              icon={<UserOutlined />}
              label="Usuario"
              value={employee?.username ?? "Sin acceso asignado"}
              hasBorder={false}
            />
            <InfoRow
              icon={<MailOutlined />}
              label="Email"
              value={employee?.email ?? "—"}
              hasBorder={false}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

const InfoRow = ({ icon, label, value, hasBorder = true }) => (
  <div
    className={`flex w-full items-center justify-between gap-2 ${hasBorder ? "border-b" : ""} border-gray-100 py-2`}
  >
    <span className="flex items-center gap-2">
      {icon}
      {label}
    </span>
    <span className="text-neutral-500">{value}</span>
  </div>
);
