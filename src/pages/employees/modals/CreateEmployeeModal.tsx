import { Form, Modal, Steps, Typography, type StepsProps } from "antd";
import { useState } from "react";
import { PersonalInformation } from "../steps/PersonalInformation";
import { CorporationInformation } from "../steps/CorporationInformation";
import { AuthInformation } from "../steps/AuthInformation";
import {
  employeeSchema,
  stepFields,
  type EmployeeFormValues,
} from "@/schemas/employee.schema";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEmployeeDniValidation } from "@/hooks/employee/useEmployeeDniValidation";
import { useCreateEmployee } from "@/hooks/employee/useCreateEmployee";
import { dataUrlToFile } from "@/utils/cropImage";

export const CreateEmployeeModal = ({
  open,
  onCancel,
  reload,
}: {
  open: boolean;
  onCancel: () => void;
  reload?: () => void;
}) => {
  const { createEmployee, loading: creating } = useCreateEmployee();
  const [currentStep, setCurrentStep] = useState(0);
  const methods = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    mode: "onTouched",
    defaultValues: {
      dni: "",
      primerNombre: "",
      segundoNombre: "",
      genero: undefined,
      fechaNacimiento: "",
      apellidoMaterno: "",
      apellidoPaterno: "",
      foto: "",
      departamentoId: "",
      areaId: "",
      puestoId: "",
      nacionalidadId: "",
      telefonoPaisId: "",
      telefono: "",
      supervisorId: "",
      fechaInicioContrato: "",
      fechaFinContrato: "",
      email: "",
      password: "",
      confirmPassword: "",
      rolId: "",
    },
  });

  const isLastStep = currentStep === Object.keys(stepFields).length - 1;

  const onSubmit = methods.handleSubmit((values) =>
    createEmployee(
      {
        dni: values.dni,
        firstName: values.primerNombre,
        middleName: values.segundoNombre || undefined,
        paternalLastName: values.apellidoPaterno,
        maternalLastName: values.apellidoMaterno || undefined,
        gender: Number(values.genero),
        birthDate: values.fechaNacimiento,
        areaId: values.areaId,
        departmentId: values.departamentoId,
        positionId: values.puestoId,
        countryId: values.nacionalidadId,
        phoneCountryId: values.telefonoPaisId || undefined,
        phone: values.telefono || undefined,
        supervisorId: values.supervisorId || undefined,
        hireDate: values.fechaInicioContrato,
        terminationDate: values.fechaFinContrato || undefined,
        email: values.email,
        password: values.password,
        roleId: values.rolId,
        photo: values.foto
          ? dataUrlToFile(values.foto, `${values.dni}.jpg`)
          : undefined,
      },
      () => {
        reload?.();
        onCancel();
      },
    ),
  );

  const handleNext = async () => {
    const isValid = await methods.trigger(stepFields[currentStep]);
    if (!isValid) return;
    if (isLastStep) {
      await onSubmit();
      return;
    }
    setCurrentStep(currentStep + 1);
  };
  const {
    validateDni,
    resetDniCache,
    loading: dniLoading,
    isDniAvailable,
  } = useEmployeeDniValidation(methods);

  const steps = [
    {
      title: "Personal",
      content: "Datos personales",
    },
    {
      title: "Empleado",
      content: "Datos corporativos",
    },
    {
      title: "Usuario",
      content: "Datos de acceso al sistema",
    },
  ];

  const stylesObject: StepsProps["styles"] = {
    itemIcon: { borderRadius: "30%" },
    itemTitle: {
      fontWeight: "600",
      fontSize: "13px",
    },
    itemContent: {
      fontSize: "11px",
      color: "#888",
      fontStyle: "italic",
    },
  };

  const stepContents = [
    <PersonalInformation
      onDniBlur={validateDni}
      dniLoading={dniLoading}
      isDniAvailable={isDniAvailable}
    />,
    <CorporationInformation />,
    <AuthInformation />,
  ];

  return (
    <Modal
      open={open}
      centered
      onCancel={onCancel}
      onOk={handleNext}
      okText={isLastStep ? "Registrar" : "Siguiente"}
      width={550}
      cancelText="Anterior"
      confirmLoading={creating}
      cancelButtonProps={{
        disabled: currentStep === 0 || creating,
        onClick: () => setCurrentStep(currentStep - 1),
      }}
      afterClose={() => {
        methods.reset();
        resetDniCache();
        setCurrentStep(0);
      }}
    >
      <Typography.Title level={4}>Registro de empleado</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Complete toda la información para asociar al empleado a la organización.
      </Typography.Text>

      <div className="my-3">
        <Steps
          current={currentStep}
          titlePlacement="vertical"
          items={steps}
          styles={stylesObject}
        />
      </div>

      <FormProvider {...methods}>
        <Form layout="vertical">
          {stepContents.map((content, index) => (
            <div key={index} hidden={index !== currentStep}>
              {content}
            </div>
          ))}
        </Form>
      </FormProvider>
    </Modal>
  );
};
