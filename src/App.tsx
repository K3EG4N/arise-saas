import esES from "antd/locale/es_ES";
import dayjs from "dayjs";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeProvider";
import { ConfigProvider } from "antd";
import { AuthProvider } from "./context/AuthProvider";
import { Approuter } from "./routes/Approuter";
import { LoaderProvider } from "./context/LoaderProvider";
import "dayjs/locale/es";

dayjs.locale("es");

export const App = () => {
  return (
    <ConfigProvider
      locale={esES}
      theme={{
        token: {
          colorPrimary: "#00A86B",
        },
      }}
    >
      <LoaderProvider>
        <ThemeProvider>
          <AuthProvider>
            <RouterProvider router={Approuter} />
          </AuthProvider>
        </ThemeProvider>
      </LoaderProvider>
    </ConfigProvider>
  );
};
