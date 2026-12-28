import { useEffect } from "react"

// Заголовок вкладки и описание страницы. Начальные значения — в index.html:
// их видят те, кто не выполняет JS, например превью ссылок в мессенджерах
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
  }, [title, description])
}
