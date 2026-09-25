import { StatsListCard } from "@/components/ui/StatsCard";
import { VersusCard } from "@/components/ui/VersusCard";
import { useEmployeesStatistics } from "@/hooks/employee/useEmployeesStatistics";
import { Col, Row } from "antd";
import { AlertOutlined, TeamOutlined, ManOutlined } from "@ant-design/icons";

export const EmployeeStatisticsCard = () => {
  const { statistics, loading } = useEmployeesStatistics();
  return (
    <Row gutter={16}>
      <Col span={8}>
        <VersusCard
          title="Empleados"
          variant="bottom"
          icon={<TeamOutlined />}
          subtitle={{
            value: `${statistics?.counts.total}`,
            label: "Registrados",
          }}
          items={[
            {
              value: statistics?.counts.active ?? 0,
              name: "Activos",
              color: "#00BC7D",
            },
            {
              value: statistics?.counts.pending ?? 0,
              name: "Pendientes",
              color: "#facc15",
            },
            {
              value: statistics?.counts.inactive ?? 0,
              name: "Inactivos",
              color: "red",
            },
          ]}
          loading={loading}
        />
      </Col>
      <Col span={8}>
        <StatsListCard
          title="Incidencias"
          total={statistics?.incidents.total ?? 0}
          totalLabel="Problemas"
          icon={<AlertOutlined />}
          items={[
            {
              label: "Sin usuario",
              value: statistics?.incidents.withoutUser ?? 0,
            },
            {
              label: "Contrato vencido",
              value: statistics?.incidents.expired ?? 0,
            },
            {
              label: "Contrato por vencer",
              value: statistics?.incidents.expiringSoon ?? 0,
            },
          ]}
        />
      </Col>
      <Col span={8}>
        <VersusCard
          title="Géneros"
          variant="bottom"
          loading={loading}
          icon={<ManOutlined />}
          subtitle={{
            value: `${statistics?.genders.male ?? 0}%`,
            label: "Masculino",
          }}
          items={[
            {
              name: "Masculino",
              value: 35,
              color: "#0ea5e9",
            },
            {
              name: "Femenino",
              value: 35,
              color: "#f472b6",
            },
          ]}
        />
      </Col>
    </Row>
  );
};
