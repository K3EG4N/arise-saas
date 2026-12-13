import {
  positionSchema,
  type PositionFormValues,
} from "@/schemas/position.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { Flex, Form, Modal, Typography } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { YES_NO_OPTIONS } from "@/enums/YesNo";
import { useCreatePosition } from "@/hooks/position/useCreatePosition";
import type { IDisclosure } from "@/interfaces/IDisclosure";

export const CreatePositionModal = ({ onClose, open, reload }: IDisclosure) => {
  const { createPosition, loading } = useCreatePosition();
  const { areaOptions } = useAreaOptions();
  const methods = useForm<PositionFormValues>({
    resolver: zodResolver(positionSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      description: "",
      area: "",
      isLeadership: "false",
    },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await createPosition(
      {
        areaId: values.area,
        name: values.name,
        description: values.description,
        isLeadership: values.isLeadership === "true",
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
      okText="Registrar"
      onOk={onSubmit}
      cancelText="Cancelar"
      confirmLoading={loading}
      afterClose={() => {
        methods.reset();
      }}
    >
      <Typography.Title level={4}>Registro de puesto</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para registrar un puesto en la organización.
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
              options={YES_NO_OPTIONS}
              label="¿Puede liderar equipos?"
              name="isLeadership"
              tooltip="Indica si los empleados con este puesto pueden ser asignados como líderes titulares o interinos de un equipo."
              required
            />
          </Flex>
          <FormSelect<PositionFormValues>
            options={areaOptions}
            label="Área"
            name="area"
            required
          />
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
