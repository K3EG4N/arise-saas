import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import { areaSchema, type AreaFormValues } from "@/schemas/area.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Flex, Form, Modal, Typography } from "antd";
import { FormProvider, useForm } from "react-hook-form";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useUpdateArea } from "@/hooks/areas/useUpdateArea";
import type { IUpdateAreaModal } from "@/interfaces/areas/IArea";

export const UpdateAreaModal = ({
  area,
  open,
  onClose,
  reload,
}: IUpdateAreaModal) => {
  const { loading, updateArea } = useUpdateArea();
  const { departmentOptions } = useDepartmentOptions();
  const methods = useForm<AreaFormValues>({
    resolver: zodResolver(areaSchema),
    mode: "onTouched",
    values: area
      ? {
          name: area.name,
          description: area.description,
          department: area.departmentId,
        }
      : undefined,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await updateArea(
      {
        areaId: area?.areaId ?? "",
        departmentId: values.department,
        name: values.name,
        description: values.description,
      },
      () => {
        if (reload) {
          reload();
        }

        setTimeout(() => {
          onClose();
        }, 2000);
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
      <Typography.Title level={4}>Actualización de area</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para actualizar un area en la organizacion.
      </Typography.Text>
      <FormProvider {...methods}>
        <Form layout="vertical" style={{ marginTop: 12 }} onFinish={onSubmit}>
          <Flex gap={16}>
            <FormInput<AreaFormValues> label="Nombre" name="name" required />
            <FormSelect<AreaFormValues>
              options={departmentOptions}
              label="Departamento"
              name="department"
              required
            />
          </Flex>
          <FormTextarea<AreaFormValues>
            label="Descripción"
            name="description"
            maxLength={400}
          />
        </Form>
      </FormProvider>
    </Modal>
  );
};
