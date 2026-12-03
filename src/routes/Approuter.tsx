import { createBrowserRouter } from "react-router-dom";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Dashboard } from "@/pages/dashboard/Dashboard";
import { Layout } from "@/components/Layout";
import { Main } from "@/components/Main";
import { Employees } from "@/pages/employees/Employees";
import { Users } from "@/pages/users/Users";
import { Area } from "@/pages/areas/Area";
import { Organigram } from "@/pages/organigram/Organigram";
import { Team } from "@/pages/teams/Team";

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
            element: <h1>owo</h1>,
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
                path: "areas",
                element: <Area />,
              },
            ],
          },
          {
            path: "teams",
            element: <Team />,
          },
          //   {
          //     path: "/employees/users",
          //     element: <Users />,
          //   },
          //   {
          //     path: "/teams",
          //     element: <h1>Teams</h1>,
          //   },
        ],
      },
    ],
  },
]);
