import {
  departmentSchema,
  type DepartmentFormValues,
} from "@/schemas/department.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Modal, Typography } from "antd";
import { FormProvider, useForm } from "react-hook-form";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormTextarea } from "@/components/ui/form/FormTextarea";
import { useUpdateDepartment } from "@/hooks/department/useUpdateDepartment";
import type { IUpdateDepartmentModal } from "@/interfaces/departments/IDepartment";

export const UpdateDepartmentModal = ({
  department,
  open,
  onClose,
  reload,
}: IUpdateDepartmentModal) => {
  const { loading, updateDepartment } = useUpdateDepartment();
  const methods = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentSchema),
    mode: "onTouched",
    values: department
      ? {
          name: department.name,
          description: department.description,
        }
      : undefined,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    await updateDepartment(
      {
        departmentId: department?.departmentId ?? "",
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
      <Typography.Title level={4}>
        Actualización de departamento
      </Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Completa los campos para actualizar un departamento en la organización.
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
