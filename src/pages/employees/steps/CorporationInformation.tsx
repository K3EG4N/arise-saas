import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { useCountryOptions } from "@/hooks/country/useCountryOptions";
import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { usePositionOptions } from "@/hooks/position/usePositionOptions";
import { DatePicker, Flex, Input, Select, Space } from "antd";
import FormItem from "antd/es/form/FormItem";

export const CorporationInformation = () => {
  const [departmentId, setDepartmentId] = useState<string>();
  const [areaId, setAreaId] = useState<string>();
  const [positionId, setPositionId] = useState<string>();

  const { departmentOptions, loading: loadingDepartments } =
    useDepartmentOptions();
  const { areaOptions, loading: loadingAreas } = useAreaOptions({
    departmentId,
  });
  const { positionOptions, loading: loadingPositions } =
    usePositionOptions(areaId);
  const { countryOptions } = useCountryOptions();

  // Al cambiar una dependencia se limpian los combos que dependen de ella.
  const handleDepartmentChange = (value?: string) => {
    setDepartmentId(value);
    setAreaId(undefined);
    setPositionId(undefined);
  };

  const handleAreaChange = (value?: string) => {
    setAreaId(value);
    setPositionId(undefined);
  };

  const phoneCountryOptions = countryOptions.filter((it) => it.phoneCode);

  return (
    <>
      {/* <FormItem>
        <Field label="Código de empleado" required>
          <Input
            placeholder=""
            style={{ height: 34, width: "100%" }}
            disabled
          />
        </Field>
      </FormItem> */}
      <FormItem style={{ flex: 1 }}>
        <Field label="Departamento">
          <Select
            allowClear
            showSearch={{ optionFilterProp: "label" }}
            options={departmentOptions}
            loading={loadingDepartments}
            value={departmentId}
            onChange={handleDepartmentChange}
            placeholder=""
            style={{ height: 34, width: "100%" }}
          />
        </Field>
      </FormItem>
      <Flex gap={16}>
        <FormItem style={{ flex: 1 }}>
          <Field label="Área">
            <Select
              allowClear
              showSearch={{ optionFilterProp: "label" }}
              options={areaOptions}
              loading={loadingAreas}
              disabled={!departmentId}
              value={areaId}
              onChange={handleAreaChange}
              placeholder=""
              style={{ height: 34, width: "100%" }}
            />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Puesto" required>
            <Select
              allowClear
              showSearch={{ optionFilterProp: "label" }}
              options={positionOptions}
              loading={loadingPositions}
              disabled={!areaId}
              value={positionId}
              onChange={setPositionId}
              placeholder=""
              style={{ height: 34, width: "100%" }}
            />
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
            />
          </Field>
        </FormItem>
        <FormItem style={{ flex: 1 }}>
          <Field label="Teléfono">
            <Space.Compact block>
              <Select
                showSearch={{
                  filterOption: (input, option) => {
                    const search = input.toLowerCase();
                    return (
                      !!option?.label.toLowerCase().includes(search) ||
                      !!option?.phoneCode?.includes(search)
                    );
                  },
                }}
                options={phoneCountryOptions}
                placeholder=""
                popupMatchSelectWidth={260}
                style={{ width: 100, height: 34, flexShrink: 0 }}
                labelRender={({ value }) => {
                  const country = phoneCountryOptions.find(
                    (it) => it.value === value,
                  );
                  if (!country) return null;
                  return (
                    <span className="flex items-center gap-1.5">
                      <CountryFlag isoCode={country.isoCode} />
                      {country.phoneCode}
                    </span>
                  );
                }}
                optionRender={({ data }) => (
                  <span className="flex items-center gap-2">
                    <CountryFlag isoCode={data.isoCode} />
                    <span className="flex-1 truncate">{data.label}</span>
                    <span className="text-neutral-400">{data.phoneCode}</span>
                  </span>
                )}
              />
              <Input style={{ height: 34 }} />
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
