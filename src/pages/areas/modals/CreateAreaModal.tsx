import { areaSchema, type AreaFormValues } from "@/schemas/area.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { Flex, Form, Modal, Typography } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import type { IDisclosure } from "@/interfaces/IDisclosure";
import { useCreateArea } from "@/hooks/areas/useCreateArea";

export const CreateAreaModal = ({ onClose, open }: IDisclosure) => {
  const { createArea, loading } = useCreateArea();
  const { departmentOptions } = useDepartmentOptions();
  const methods = useForm<AreaFormValues>({
    resolver: zodResolver(areaSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      description: "",
      department: "",
    },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await createArea(
      {
        departmentId: values.department,
        name: values.name,
        description: values.description,
      },
      () => onClose(),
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
      <Typography.Title level={4}>Registro de area</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para registrar un area en la organizacion.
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
