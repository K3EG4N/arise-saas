import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { useCountryOptions } from "@/hooks/country/useCountryOptions";
import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import { DatePicker, Flex, Input, Select, Space } from "antd";
import FormItem from "antd/es/form/FormItem";

export const CorporationInformation = () => {
  const { departmentOptions } = useDepartmentOptions();
  const { countryOptions } = useCountryOptions();
  const [nationality, setNationality] = useState();

  return (
    <>
      <FormItem>
        <Field label="Código de empleado" required>
          <Input
            placeholder=""
            style={{ height: 34, width: "100%" }}
            disabled
          />
        </Field>
      </FormItem>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Departamento">
            <Select
              allowClear
              showSearch
              options={departmentOptions}
              placeholder=""
              style={{ height: 34, width: "100%" }}
            />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Área">
            <Select placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Puesto" required>
            <Select placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Nacionalidad" required>
            <Select
              allowClear
              showSearch={{ optionFilterProp: "label" }}
              options={countryOptions}
              placeholder=""
              style={{ height: 34, width: "100%" }}
              onChange={(value) => setNationality(value)}
            />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Teléfono">
            <Space.Compact>
              <Input
                value={
                  countryOptions?.find((it) => it.value === nationality)
                    ?.description
                }
                style={{ width: "22%", height: 34 }}
                readOnly
              />
              <Input style={{ width: "80%", height: 34 }} defaultValue="" />
            </Space.Compact>
          </Field>
        </FormItem>
      </Flex>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Supervisor">
            <Select placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Fecha inicio de contrato" required>
            <DatePicker placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Fecha fin de contrato">
            <DatePicker placeholder="" style={{ height: 34, width: "100%" }} />
          </Field>
        </FormItem>
      </Flex>
    </>
  );
};
