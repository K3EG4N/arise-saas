import { DropZone } from "@/components/ui/Dropzone";
import { Flex } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FormDate } from "@/components/ui/form/FormDate";
import type { EmployeeFormValues } from "@/schemas/employee.schema";

interface IPersonalInformation {
  onDniBlur: () => void;
  dniLoading: boolean;
  isDniAvailable: boolean;
}

export const PersonalInformation = ({
  onDniBlur,
  dniLoading,
  isDniAvailable,
}: IPersonalInformation) => {
  const GENDER_OPTIONS = [
    { value: "male", label: "Masculino" },
    { value: "female", label: "Femenino" },
    { value: "other", label: "Otro" },
  ];

  return (
    <>
      <Flex gap={16}>
        <div className="h-54.5 flex-1">
          <DropZone type="image" />
        </div>
        <Flex vertical style={{ flex: 1 }}>
          <FormInput<EmployeeFormValues>
            required
            name="dni"
            label="Dni"
            maxLength={8}
            loading={dniLoading}
            onBlur={onDniBlur}
            success={isDniAvailable}
          />
          <FormSelect<EmployeeFormValues>
            required
            name="genero"
            label="Género"
            options={GENDER_OPTIONS}
          />
          <FormDate<EmployeeFormValues>
            required
            name="fechaNacimiento"
            label="Fecha de nacimiento"
          />
        </Flex>
      </Flex>
      <Flex gap={16}>
        <FormInput<EmployeeFormValues>
          required
          name="primerNombre"
          label="Primer nombre"
        />
        <FormInput<EmployeeFormValues>
          name="segundoNombre"
          label="Segundo nombre"
        />
      </Flex>
      <Flex gap={16}>
        <FormInput<EmployeeFormValues>
          required
          name="apellidoPaterno"
          label="Apellido paterno"
        />
        <FormInput<EmployeeFormValues>
          name="apellidoMaterno"
          label="Apellido materno"
        />
      </Flex>
    </>
  );
};
