import FormItem from "antd/es/form/FormItem";
import { Field } from "@/components/ui/Field";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { FieldFooterError } from "@/components/ui/FieldFooterError";
import { FormDate } from "@/components/ui/form/FormDate";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { useCountryOptions } from "@/hooks/country/useCountryOptions";
import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { usePositionOptions } from "@/hooks/position/usePositionOptions";
import { Flex, Input, Select, Space } from "antd";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import type { EmployeeFormValues } from "@/schemas/employee.schema";

export const CorporationInformation = () => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<EmployeeFormValues>();

  const departmentId = useWatch({ control, name: "departamentoId" });
  const areaId = useWatch({ control, name: "areaId" });

  const { departmentOptions, loading: loadingDepartments } =
    useDepartmentOptions();
  const { areaOptions, loading: loadingAreas } = useAreaOptions({
    departmentId: departmentId || undefined,
  });
  const { positionOptions, loading: loadingPositions } = usePositionOptions({
    areaId: areaId || undefined,
  });
  const { countryOptions } = useCountryOptions();

  const handleDepartmentChange = () => {
    setValue("areaId", "");
    setValue("puestoId", "");
  };

  const handleAreaChange = () => {
    setValue("puestoId", "");
  };

  const phoneCountryOptions = countryOptions.filter((it) => it.phoneCode);
  const phoneError = (errors.telefonoPaisId?.message ??
    errors.telefono?.message) as string | undefined;

  return (
    <>
      <FormSelect<EmployeeFormValues>
        required
        name="departamentoId"
        label="Departamento"
        options={departmentOptions}
        loading={loadingDepartments}
        onChange={handleDepartmentChange}
      />
      <Flex gap={16}>
        <FormSelect<EmployeeFormValues>
          required
          name="areaId"
          label="Área"
          options={areaOptions}
          loading={loadingAreas}
          disabled={!departmentId}
          onChange={handleAreaChange}
        />
        <FormSelect<EmployeeFormValues>
          required
          name="puestoId"
          label="Puesto"
          options={positionOptions}
          loading={loadingPositions}
          disabled={!areaId}
        />
      </Flex>
      <Flex gap={16}>
        <FormSelect<EmployeeFormValues>
          required
          name="nacionalidadId"
          label="Nacionalidad"
          options={countryOptions}
        />
        <FormItem
          style={{ flex: 1, minWidth: 0 }}
          help={
            phoneError ? <FieldFooterError message={phoneError} /> : undefined
          }
          validateStatus={phoneError ? "error" : undefined}
        >
          <Field label="Teléfono">
            <Space.Compact block>
              <Controller
                name="telefonoPaisId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || undefined}
                    onChange={(value) => field.onChange(value ?? "")}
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
                        <span className="text-neutral-400">
                          {data.phoneCode}
                        </span>
                      </span>
                    )}
                  />
                )}
              />
              <Controller
                name="telefono"
                control={control}
                render={({ field }) => (
                  <Input {...field} maxLength={15} style={{ height: 34 }} />
                )}
              />
            </Space.Compact>
          </Field>
        </FormItem>
      </Flex>
      <FormSelect<EmployeeFormValues>
        name="supervisorId"
        label="Supervisor"
        options={[]}
      />
      <Flex gap={16}>
        <FormDate<EmployeeFormValues>
          required
          name="fechaInicioContrato"
          label="Fecha inicio de contrato"
        />
        <FormDate<EmployeeFormValues>
          name="fechaFinContrato"
          label="Fecha fin de contrato"
        />
      </Flex>
    </>
  );
};
