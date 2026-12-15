import { createBrowserRouter } from "react-router-dom";
import { Login } from "@/pages/login/Login";
import { Layout } from "@/components/Layout";
import { Main } from "@/components/Main";
import { Employees } from "@/pages/employees/Employees";
import { Area } from "@/pages/areas/Area";
import { Organigram } from "@/pages/organigram/Organigram";
import { Team } from "@/pages/teams/Team";
import { Position } from "@/pages/positions/Position";
import { Department } from "@/pages/departments/Department";
import { TeamMember } from "@/pages/team-members/TeamMember";
import { NotFound } from "@/pages/NotFound";
import { Users } from "@/pages/users/Users";

export const Approuter = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        element: <Main />,
        children: [
          {
            index: true,
            path: "/dashboard",
            element: <NotFound />,
          },
          {
            path: "/employees",
            element: <Employees />,
          },
          {
            path: "/organization",
            children: [
              {
                index: true,
                element: <Organigram />,
              },
              {
                path: "departments",
                element: <Department />,
              },
              {
                path: "areas",
                element: <Area />,
              },
              {
                path: "positions",
                element: <Position />,
              },
            ],
          },
          {
            path: "teams",
            children: [
              { index: true, element: <Team /> },
              { path: ":teamId/members", element: <TeamMember /> },
            ],
          },
          {
            path: "roles",
            element: <NotFound />,
          },
          {
            path: "permissions",
            element: <NotFound />,
          },
          {
            path: "*",
            element: <NotFound />,
          },
          {
            path: "/users",
            element: <Users />,
          },
          //   {
          //     path: "/teams",
          //     element: <h1>Teams</h1>,
          //   },
        ],
      },
    ],
  },
]);
