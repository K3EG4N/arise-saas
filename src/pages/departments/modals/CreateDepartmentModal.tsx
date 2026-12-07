import {
  departmentSchema,
  type DepartmentFormValues,
} from "@/schemas/department.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { Form, Modal, Typography } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useCreateDepartment } from "@/hooks/department/useCreateDepartment";
import type { IDisclosure } from "@/interfaces/IDisclosure";

export const CreateDepartmentModal = ({
  onClose,
  open,
  reload,
}: IDisclosure) => {
  const { createDepartment, loading } = useCreateDepartment();
  const methods = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await createDepartment(
      {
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
      okText="Registrar"
      onOk={onSubmit}
      cancelText="Cancelar"
      confirmLoading={loading}
      afterClose={() => {
        methods.reset();
      }}
    >
      <Typography.Title level={4}>Registro de departamento</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para registrar un departamento en la organización.
      </Typography.Text>
      <FormProvider {...methods}>
        <Form layout="vertical" style={{ marginTop: 12 }} onFinish={onSubmit}>
          <FormInput<DepartmentFormValues>
            label="Nombre"
            name="name"
            required
          />
          <FormTextarea<DepartmentFormValues>
            label="Descripción"
            name="description"
            maxLength={400}
          />
        </Form>
      </FormProvider>
    </Modal>
  );
};
