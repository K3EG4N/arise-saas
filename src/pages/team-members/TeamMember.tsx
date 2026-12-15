import { useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { resolveIcon } from "@/utils/resolveIcon";
import { usePagination } from "@/hooks/usePagination";
import { useTeamMembers } from "@/hooks/team/useTeamMembers";
import { formatDate } from "@/utils/date";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import type { ITeamMember } from "@/interfaces/teams/ITeamMember";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";

export const TeamMember = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { teamName?: string } | null;
  const teamName = state?.teamName ?? "Equipo";
  const { teamId = "" } = useParams();
  const { pagination, setPagination } = usePagination();
  const { loading, getAlls, members } = useTeamMembers(teamId, pagination);

  const buttons: ITableButtons[] = [
    {
      type: "default",
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getAlls,
    },
  ];

  const columns = useMemo(
    () => [
      {
        title: "#",
        key: "index",
        width: 70,
        align: "center" as const,
        render: (_record: unknown, index: number) =>
          pagination.page + index + 1,
      },
      {
        title: "Empleado",
        dataIndex: "name",
        key: "name",
        render: (member: ITeamMember) => (
          <AvatarWithName
            name={member.name}
            subtitle={member.code}
            photo={member.photo}
          />
        ),
      },
      {
        title: "DNI",
        dataIndex: "dni",
        key: "dni",
      },
      {
        title: "Puesto",
        dataIndex: "position",
        key: "position",
        render: (member: ITeamMember) => member.position || "—",
      },
      {
        title: "Fecha de ingreso",
        dataIndex: "startDate",
        key: "startDate",
        render: (member: ITeamMember) => formatDate(member.startDate),
      },
      {
        title: "Fecha de fin",
        dataIndex: "endDate",
        key: "endDate",
        render: (member: ITeamMember) =>
          member.endDate ? (
            formatDate(member.endDate)
          ) : (
            <span className="text-stone-400">Indefinido</span>
          ),
      },
    ],
    [pagination.page],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title={`Equipo de ${teamName}`}
        description="Consulte los miembros del equipo"
        breadcrumbItems={[
          {
            title: "Equipos",
            onClick: () => navigate("/teams"),
          },
          {
            title: `${teamName}: Miembros`,
          },
        ]}
      />

      <CustomTable
        enableSearch
        placeholder="Buscar por nombre, código o DNI"
        emptyText="Este equipo aún no tiene miembros"
        loading={loading}
        data={members?.items ?? []}
        columns={columns}
        buttons={buttons}
        meta={members}
        pagination={pagination}
        rowKey={(record) => record.teamMemberId}
        onPaginationChange={setPagination}
      />
    </section>
  );
};
