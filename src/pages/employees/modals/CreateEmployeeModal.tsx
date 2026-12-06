import { Form, Modal, Steps, Typography, type StepsProps } from "antd";
import { useState } from "react";
import { PersonalInformation } from "../steps/PersonalInformation";
import { CorporationInformation } from "../steps/CorporationInformation";
import { AuthInformation } from "../steps/AuthInformation";
import {
  employeeSchema,
  type EmployeeFormValues,
} from "@/schemas/employee.schema";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEmployeeDniValidation } from "@/hooks/employee/useEmployeeDniValidation";

export const CreateEmployeeModal = ({
  open,
  onCancel,
}: {
  open: boolean;
  onCancel: () => void;
}) => {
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
    },
  });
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

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInformation
            onDniBlur={validateDni}
            dniLoading={dniLoading}
            isDniAvailable={isDniAvailable}
          />
        );
      case 1:
        return <CorporationInformation />;
      case 2:
        return <AuthInformation />;
    }
  };

  return (
    <Modal
      open={open}
      centered
      onCancel={onCancel}
      onOk={() => setCurrentStep(currentStep + 1)}
      okText="Siguiente"
      width={550}
      cancelText="Anterior"
      okButtonProps={{ disabled: currentStep === 2 }}
      cancelButtonProps={{
        disabled: currentStep === 0,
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
        <Form layout="vertical">{renderStepContent()}</Form>
      </FormProvider>
    </Modal>
  );
};
