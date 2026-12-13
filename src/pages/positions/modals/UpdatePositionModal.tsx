import {
  positionSchema,
  type PositionFormValues,
} from "@/schemas/position.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Flex, Form, Modal, Typography } from "antd";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { YES_NO_OPTIONS } from "@/enums/YesNo";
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
          isLeadership: position.isLeadership ? "true" : "false",
        }
      : undefined,
  });

  const isLeadership = useWatch({
    control: methods.control,
    name: "isLeadership",
  });
  const showLeadersWarning =
    !!position &&
    position.isLeadership &&
    position.activeLeadersCount > 0 &&
    isLeadership === "false";

  const onSubmit = methods.handleSubmit(async (values) => {
    await updatePosition(
      {
        positionId: position?.positionId ?? "",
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
              options={YES_NO_OPTIONS}
              label="¿Puede liderar equipos?"
              name="isLeadership"
              tooltip="Indica si los empleados con este puesto pueden ser asignados como líderes titulares o interinos de un equipo."
              required
            />
          </Flex>
          {showLeadersWarning && (
            <Alert
              type="warning"
              showIcon
              style={{
                marginTop: -8,
                marginBottom: 16,
                padding: "6px 12px",
                fontSize: 12,
              }}
              title={`${position.activeLeadersCount} ${
                position.activeLeadersCount === 1
                  ? "empleado con este puesto lidera un equipo. Seguirá como líder"
                  : "empleados con este puesto lideran equipos. Seguirán como líderes"
              }, pero no aparecerán como candidatos.`}
            />
          )}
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
