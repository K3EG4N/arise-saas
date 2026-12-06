import { Modal, Typography } from "antd";
import { useDeleteDepartment } from "@/hooks/department/useDeleteDepartment";
import type { IDeleteDepartmentModal } from "@/interfaces/departments/IDepartment";

export const DeleteDepartmentModal = ({
  open,
  onClose,
  reload,
  department,
}: IDeleteDepartmentModal) => {
  const { loading, deleteDepartment } = useDeleteDepartment();

  const handleDelete = async () => {
    if (!department?.departmentId) return;

    await deleteDepartment(department.departmentId, () => {
      reload?.();
      onClose();
    });
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={handleDelete}
      okText="Eliminar"
      cancelText="Cancelar"
      okButtonProps={{ danger: true }}
      confirmLoading={loading}
      centered
    >
      <Typography.Title level={4}>Eliminación de departamento</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Está a punto de eliminar el departamento{" "}
        <Typography.Text strong>{department?.name}</Typography.Text>. Esta
        acción no se puede deshacer.
      </Typography.Text>
    </Modal>
  );
};
