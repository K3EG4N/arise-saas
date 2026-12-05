import { Modal, Typography } from "antd";
import { useDeletePosition } from "@/hooks/position/useDeletePosition";
import type { IDeletePositionModal } from "@/interfaces/positions/IPosition";

export const DeletePositionModal = ({
  open,
  onClose,
  reload,
  position,
}: IDeletePositionModal) => {
  const { loading, deletePosition } = useDeletePosition();

  const handleDelete = async () => {
    if (!position?.positionId) return;

    await deletePosition(position.positionId, () => {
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
      <Typography.Title level={4}>Eliminación de puesto</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Está a punto de eliminar el puesto{" "}
        <Typography.Text strong>{position?.name}</Typography.Text>. Esta acción
        no se puede deshacer.
      </Typography.Text>
    </Modal>
  );
};
