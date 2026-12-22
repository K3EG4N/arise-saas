import { Sidebar } from "@/components/siderbar/Sidebar";
import { Navbar } from "@/components/navbar/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import { useMenuManagement } from "@/hooks/menu/useMenuManagment";
import { hasMenuAccess } from "@/utils/menuAccess";
import { Forbidden } from "@/pages/Forbidden";

export const Main = () => {
  const { menu, loaded } = useMenuManagement();
  const { pathname } = useLocation();

  const forbidden = loaded && !hasMenuAccess(menu, pathname);

  return (
    <main className="flex h-screen w-full gap-3 bg-[#E8E8E8] p-2.5">
      <Sidebar menu={menu} />
      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col gap-3">
        <Navbar menu={menu} />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-white p-4 shadow">
          {forbidden ? <Forbidden /> : <Outlet />}
        </div>
      </div>
    </main>
  );
};
