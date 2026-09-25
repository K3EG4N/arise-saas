import { Field } from "@/components/ui/Field";
import { useRoleOptions } from "@/hooks/role/useRoleOptions";
import { Flex, Input, Select } from "antd";
import FormItem from "antd/es/form/FormItem";

export const AuthInformation = () => {
  const { roleOptions } = useRoleOptions();

  return (
    <>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Correo electrónico" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Usuario" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Contraseña" required>
            <Input.Password placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Confirmar contraseña">
            <Input.Password placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
      {/* <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Usuario" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Contraseña" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Usuario" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Contraseña" required>
            <Input placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex> */}
      <FormItem style={{ flex: 1, minHeight: "67.84px" }}>
        <Field label="Roles" required>
          <Select
            options={roleOptions}
            mode="multiple"
            placeholder=""
            style={{ height: 34, width: "100%" }}
          />
        </Field>
      </FormItem>
    </>
  );
};
