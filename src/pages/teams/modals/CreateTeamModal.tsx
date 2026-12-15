import { Flex, Form, Modal, Typography } from "antd";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormProvider, useForm } from "react-hook-form";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { teamSchema, type TeamFormValues } from "@/schemas/team.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLeaderOptions } from "@/hooks/team-leader/useLeaderOptions";
import { useTeamMemberOptions } from "@/hooks/team-member/useTeamMemberOptions";
import type { IDisclosure } from "@/interfaces/IDisclosure";

export const CreateTeamModal = ({ open, onClose, reload }: IDisclosure) => {
  const { leaderOptions } = useLeaderOptions();
  const { memberOptions } = useTeamMemberOptions();

  const methods = useForm<TeamFormValues>({
    resolver: zodResolver(teamSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      leader: "",
      members: [],
    },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    // await createArea(
    //   {
    //     departmentId: values.department,
    //     name: values.name,
    //     description: values.description,
    //   },
    //   () => onClose(),
    // );
  });

  return (
    <Modal
      centered
      open={open}
      onCancel={onClose}
      onOk={onSubmit}
      okText="Crear equipo"
      cancelText="Cancelar"
      afterClose={() => {
        methods.reset();
      }}
    >
      <Typography.Title level={4}>Registro de equipo</Typography.Title>
      <Typography.Text style={{ color: "#888" }}>
        Complete toda la información para crear un equipo a la organización.
      </Typography.Text>

      <FormProvider {...methods}>
        <Form layout="vertical" className="my-3!">
          <Flex gap={16}>
            <FormInput<TeamFormValues> required name="name" label="Nombre" />
            <FormSelect<TeamFormValues>
              required
              name="leader"
              label="Líder"
              options={leaderOptions}
              //   options={[
              //     {
              //       label: <span>Desarrollo</span>,
              //       title: "manager",
              //       options: [
              //         { label: "Jack Quispe Marcelo", value: "Jack" },
              //         { label: "Lucy Quispe Marcelo", value: "Lucy" },
              //       ],
              //     },
              //     {
              //       label: <span>Administracion</span>,
              //       title: "engineer",
              //       options: [
              //         { label: "Chloe Quispe Marcelo", value: "Chloe" },
              //         { label: "Lucas Quispe Marcelo", value: "Lucas" },
              //       ],
              //     },
              //   ]}
            />
          </Flex>
          <FormSelect
            name="members"
            label="Miembros"
            options={memberOptions}
            mode="multiple"
          />
        </Form>
      </FormProvider>
    </Modal>
  );
};
