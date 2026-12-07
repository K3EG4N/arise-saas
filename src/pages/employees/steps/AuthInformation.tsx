import { Flex } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { useRoleOptions } from "@/hooks/role/useRoleOptions";
import type { EmployeeFormValues } from "@/schemas/employee.schema";

export const AuthInformation = () => {
  const { roleOptions } = useRoleOptions();

  return (
    <>
      <FormInput<EmployeeFormValues>
        required
        name="email"
        label="Correo electrónico"
      />
      <Flex gap={16}>
        <FormInput<EmployeeFormValues>
          required
          type="password"
          name="password"
          label="Contraseña"
        />
        <FormInput<EmployeeFormValues>
          type="password"
          name="confirmPassword"
          label="Confirmar contraseña"
        />
      </Flex>
      <FormSelect<EmployeeFormValues>
        required
        name="rolId"
        label="Roles"
        options={roleOptions}
      />
    </>
  );
};
