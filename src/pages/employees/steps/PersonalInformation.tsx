import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { DropZone } from "@/components/ui/Dropzone";
import { ImageCropModal } from "@/components/ui/ImageCropModal";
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
  const { control, setValue } = useFormContext<EmployeeFormValues>();
  const [imageToCrop, setImageToCrop] = useState<string>();

  const closeCrop = () => {
    if (imageToCrop) URL.revokeObjectURL(imageToCrop);
    setImageToCrop(undefined);
  };

  const GENDER_OPTIONS = [
    { value: "0", label: "Masculino" },
    { value: "1", label: "Femenino" },
    { value: "2", label: "Otro" },
  ];

  return (
    <>
      <Flex gap={16}>
        <div className="h-54.5 flex-1">
          <Controller
            name="foto"
            control={control}
            render={({ field }) => (
              <DropZone
                type="image"
                preview={field.value || undefined}
                onSelect={(file) => setImageToCrop(URL.createObjectURL(file))}
                onRemove={() => field.onChange("")}
              />
            )}
          />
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
      <ImageCropModal
        open={!!imageToCrop}
        image={imageToCrop}
        onCancel={closeCrop}
        onConfirm={(dataUrl) => {
          setValue("foto", dataUrl);
          closeCrop();
        }}
      />
    </>
  );
};
