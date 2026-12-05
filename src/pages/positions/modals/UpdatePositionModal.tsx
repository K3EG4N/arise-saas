import {
  positionSchema,
  type PositionFormValues,
} from "@/schemas/position.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Flex, Form, Modal, Typography } from "antd";
import { FormProvider, useForm } from "react-hook-form";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { useUpdatePosition } from "@/hooks/position/useUpdatePosition";
import type { IUpdatePositionModal } from "@/interfaces/positions/IPosition";

export const UpdatePositionModal = ({
  position,
  open,
  onClose,
  reload,
}: IUpdatePositionModal) => {
  const { loading, updatePosition } = useUpdatePosition();
  const { areaOptions } = useAreaOptions();
  const methods = useForm<PositionFormValues>({
    resolver: zodResolver(positionSchema),
    mode: "onTouched",
    values: position
      ? {
          name: position.name,
          description: position.description,
          area: position.areaId,
        }
      : undefined,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await updatePosition(
      {
        positionId: position?.positionId ?? "",
        areaId: values.area,
        name: values.name,
        description: values.description,
      },
      () => {
        reload?.();
        onClose();
      },
    );
  });

  return (
    <Modal
      centered
      open={open}
      onCancel={onClose}
      okText="Actualizar"
      onOk={onSubmit}
      cancelText="Cancelar"
      confirmLoading={loading}
      afterClose={() => {
        methods.reset();
      }}
    >
      <Typography.Title level={4}>Actualización de puesto</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para actualizar un puesto en la organización.
      </Typography.Text>
      <FormProvider {...methods}>
        <Form layout="vertical" style={{ marginTop: 12 }} onFinish={onSubmit}>
          <Flex gap={16}>
            <FormInput<PositionFormValues>
              label="Nombre"
              name="name"
              required
            />
            <FormSelect<PositionFormValues>
              options={areaOptions}
              label="Área"
              name="area"
              required
            />
          </Flex>
          <FormTextarea<PositionFormValues>
            label="Descripción"
            name="description"
            maxLength={400}
          />
        </Form>
      </FormProvider>
    </Modal>
  );
};
