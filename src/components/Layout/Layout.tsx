import { Outlet, ScrollRestoration, useLocation } from "react-router"
import { UiPage, UiProvider } from "nordmann-ui"

import Footer from "@/components/Footer"
import Header from "@/components/Header"
import RouterLink from "@/components/RouterLink"

// Общая часть всех страниц: провайдер ui-kit, шапка и футер.
// nordmann-ui не зависит от роутера: ссылку и текущий путь передаёт приложение
const Layout: React.FC = () => {
  const { pathname } = useLocation()

  return (
    <UiProvider linkComponent={RouterLink} pathname={pathname}>
      <UiPage header={<Header />} footer={<Footer />}>
        <Outlet />
      </UiPage>

      {/* Прокручивает и к разделу из адреса: /#courses */}
      <ScrollRestoration />
    </UiProvider>
  )
}

export default Layout
