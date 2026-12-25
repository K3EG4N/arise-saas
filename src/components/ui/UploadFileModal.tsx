import { useState } from "react";
import { Button, Flex, message, Modal, Popover, Typography } from "antd";
import { DropZone } from "./Dropzone";
import { FileList } from "./FileList";
import { InfoCircleOutlined } from "@ant-design/icons";
import type { IUploadFileModal } from "@/interfaces/ui/IUploadFileModal";

export const UploadFileModal = ({
  title,
  open,
  onClose,
  type,
  subtitle,
  maxSizeMB,
  maxFiles,
  primaryAction,
  secondaryAction,
  popover,
}: IUploadFileModal) => {
  const [files, setFiles] = useState<File[]>([]);

  const handleSelect = (file: File) => {
    if (maxFiles === 1) {
      setFiles([file]);
      return;
    }
    if (maxFiles && files.length >= maxFiles) {
      message.error(`Solo puedes subir hasta ${maxFiles} archivos.`);
      return;
    }
    setFiles((prev) => [...prev, file]);
  };

  return (
    <Modal
      centered
      open={open}
      onCancel={onClose}
      afterClose={() => setFiles([])}
      footer={null}
    >
      <Typography.Title
        level={4}
        style={{
          marginBottom: 0,
          display: "flex",
          alignItems: "center",
          gap: "2px",
        }}
      >
        {title}
        {popover && (
          <Popover
            content={popover?.content}
            title={popover?.title}
            trigger={popover?.trigger ?? "click"}
            placement="bottomLeft"
          >
            <Button
              type="link"
              icon={<InfoCircleOutlined />}
              aria-label="Más información"
              className="hover:text-jade-600! mt-1! text-stone-600!"
            />
          </Popover>
        )}
      </Typography.Title>
      <Typography.Text style={{ color: "#888" }}>{subtitle}</Typography.Text>
      <div className="my-4 h-54 flex-1">
        <DropZone
          type={type}
          maxSizeMB={maxSizeMB}
          onSelect={handleSelect}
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
        <Button
          loading={secondaryAction?.loading}
          onClick={secondaryAction?.onClick}
        >
          {secondaryAction?.label}
        </Button>
        <Button
          type="primary"
          loading={primaryAction?.loading}
          disabled={files.length === 0}
          onClick={() => primaryAction?.onClick(files)}
        >
          {primaryAction?.label ?? "Cargar archivo"}
        </Button>
      </Flex>
    </Modal>
  );
};
