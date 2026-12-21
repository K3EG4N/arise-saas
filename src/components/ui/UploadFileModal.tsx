import { Button, Flex, Modal, Typography } from "antd";
import { DropZone } from "./Dropzone";
import type { IUploadFileModal } from "@/interfaces/ui/IUploadFileModal";
import { useState } from "react";
import { FileList } from "./FileList";

export const UploadFileModal = ({
  title,
  open = true,
  onClose,
  type,
  subtitle,
}: IUploadFileModal) => {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <Modal
      centered
      open={open}
      onCancel={onClose}
      okText="Cargar archivo"
      footer={null}
      //   title={title}
      //   subTitle={subtitle}
    >
      <Typography.Title level={4} style={{ marginBottom: 0 }}>
        {title}
      </Typography.Title>
      <Typography.Text style={{ color: "#888" }}>{subtitle}</Typography.Text>
      <div className="my-4 h-54 flex-1">
        <DropZone
          type={type}
          maxSizeMB={10}
          onSelect={(file) => setFiles((prev) => [...prev, file])}
        />
      </div>
      <FileList
        files={files}
        onRemove={(index) =>
          setFiles((prev) => prev.filter((_, i) => i !== index))
        }
        onClear={() => setFiles([])}
      />
      <Flex style={{ marginTop: "16px" }} justify="space-between">
        <Button>Descargar Plantilla</Button>
        <Button type="primary" disabled={files.length === 0}>
          Cargar archivo
        </Button>
      </Flex>
    </Modal>
  );
};
