import { useMemo, useState } from "react";
import { Avatar, Tooltip } from "antd";
import { PageHeader } from "@/components/ui/PageHeader";
import { resolveIcon } from "@/utils/resolveIcon";
import { CustomTable } from "@/components/ui/CustomTable";
import { useTeams } from "@/hooks/team/useTeams";
import { usePagination } from "@/hooks/usePagination";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { useNavigate } from "react-router-dom";
import { CreateTeamModal } from "./modals/CreateTeamModal";
import type { ITeam } from "@/interfaces/teams/ITeam";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";

export const Team = () => {
  const navigate = useNavigate();
  const { pagination, setPagination } = usePagination();
  const { getAlls, teams, loading } = useTeams(pagination);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const getOptions = (team: ITeam) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        // setOpenUpdate(true);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      onClick: () => {
        // setOpenDelete(true);
      },
    },
    {
      label: "Miembros",
      key: "members",
      icon: resolveIcon("members")?.element,
      onClick: () => {
        navigate(`/teams/${team.teamId}/members`, {
          state: { teamName: team.name },
        });
      },
    },
  ];

  const buttons: ITableButtons[] = [
    {
      type: "primary",
      label: "Registrar",
      icon: resolveIcon("add")?.element,
      onClick: () => {
        setOpenCreateModal(true);
      },
    },
    {
      type: "default",
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getAlls,
    },
  ];

  const columns = useMemo(
    // eslint-disable-next-line react-hooks/preserve-manual-memoization
    () => [
      {
        title: "#",
        key: "index",
        width: 70,
        align: "center" as const,
        render: (_record: unknown, index: number) => index + 1,
      },
      {
        title: "Nombre",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Líder del equipo",
        dataIndex: "leaderName",
        key: "leaderName",
      },
      {
        title: "Cantidad de miembros",
        dataIndex: "countMembers",
        key: "countMembers",
        align: "center" as const,
      },
      {
        title: "Miembros",
        dataIndex: "members",
        key: "members",
        render: (team: ITeam) => {
          const members = team.members ?? [];

          if (members.length === 0) {
            return <span className="text-sm text-gray-400">Sin miembros</span>;
          }

          return (
            <Avatar.Group
              size={32}
              max={{
                count: 3,
                style: {
                  color: "#4B5563",
                  backgroundColor: "#E5E7EB",
                  border: "2px solid #fff",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "default",
                },
                popover: { trigger: "hover" },
              }}
            >
              {members.map((member) => (
                <Tooltip
                  title={member.name}
                  placement="top"
                  key={member.memberId}
                >
                  <Avatar
                    draggable={false}
                    src={member.photo || undefined}
                    icon={resolveIcon("user")?.element}
                    className="bg-jade-50! text-jade-600! border-2! border-white!"
                  />
                </Tooltip>
              ))}
            </Avatar.Group>
          );
        },
      },
      {
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (team: ITeam) => <MenuDropdown options={getOptions(team)} />,
      },
    ],
    [],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Equipos de Trabajo"
        description="Visualice la estructura de los equipos de trabajo de la empresa"
        breadcrumbItems={[
          {
            title: "Equipos",
          },
        ]}
      />

      <CustomTable
        enableSearch
        placeholder="Buscar por nombre"
        loading={loading}
        data={teams?.items || []}
        columns={columns}
        buttons={buttons}
        meta={teams}
        pagination={pagination}
        rowKey={(record: ITeam) => record.teamId}
        onPaginationChange={setPagination}
      />

      <CreateTeamModal
        open={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        reload={getAlls}
      />
    </section>
  );
};
