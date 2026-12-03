import { useDeleteArea } from "@/hooks/areas/useDeleteArea";
import { Modal, Typography } from "antd";
import type { IDeleteAreaModal } from "@/interfaces/areas/IArea";

export const DeleteAreaModal = ({
  open,
  onClose,
  reload,
  area,
}: IDeleteAreaModal) => {
  const { loading, deleteArea } = useDeleteArea();

  const handleDelete = async () => {
    if (!area?.areaId) return;

    await deleteArea(area.areaId, () => {
      if (reload) {
        reload();
      }

      setTimeout(() => {
        onClose();
      }, 2000);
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
      <Typography.Title level={4}>Eliminación de area</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Esta a punto de eliminar el area{" "}
        <Typography.Text strong>{area?.name}</Typography.Text>. Esta acción no
        se puede deshacer.
      </Typography.Text>
    </Modal>
  );
};
