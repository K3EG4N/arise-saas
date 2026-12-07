import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Modal, Slider, Typography, message } from "antd";
import { ZoomInOutlined, ZoomOutOutlined } from "@ant-design/icons";
import { cropImage } from "@/utils/cropImage";

interface IImageCropModal {
  open: boolean;
  image?: string;
  aspect?: number;
  cropShape?: "rect" | "round";
  onCancel: () => void;
  onConfirm: (dataUrl: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export const ImageCropModal = ({
  open,
  image,
  aspect = 1,
  cropShape = "rect",
  onCancel,
  onConfirm,
}: IImageCropModal) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [area, setArea] = useState<Area>();
  const [processing, setProcessing] = useState(false);

  const handleConfirm = async () => {
    if (!image || !area) return;
    setProcessing(true);
    try {
      onConfirm(await cropImage(image, area));
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : "Ocurrió un error",
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal
      open={open}
      centered
      width={480}
      title="Ajustar imagen"
      okText="Aceptar"
      cancelText="Cancelar"
      onOk={handleConfirm}
      onCancel={onCancel}
      confirmLoading={processing}
      okButtonProps={{ disabled: !area }}
      afterClose={() => {
        setCrop({ x: 0, y: 0 });
        setZoom(MIN_ZOOM);
        setArea(undefined);
      }}
    >
      <Typography.Text style={{ color: "#888" }}>
        Arrastra la imagen para encuadrarla y usa el control para acercarla.
      </Typography.Text>
      <div className="relative my-3 h-80 w-full overflow-hidden rounded bg-neutral-900">
        {image && (
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            aspect={aspect}
            cropShape={cropShape}
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, pixels) => setArea(pixels)}
          />
        )}
      </div>
      <div className="flex items-center gap-3">
        <ZoomOutOutlined className="text-neutral-500" />
        <Slider
          className="flex-1"
          min={MIN_ZOOM}
          max={MAX_ZOOM}
          step={0.01}
          value={zoom}
          onChange={setZoom}
          tooltip={{ open: false }}
        />
        <ZoomInOutlined className="text-neutral-500" />
      </div>
    </Modal>
  );
};
