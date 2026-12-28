import { UiSection, UiSectionTitle } from "nordmann-ui"

import { usePageMeta } from "@/hooks/usePageMeta"

const NotFound: React.FC = () => {
  usePageMeta("404. Страница не найдена", "Страница не найдена")

  return (
    <UiSection theme="green-yellow">
      <UiSectionTitle
        order={1}
        eyebrow="404"
        title="Страница не найдена"
        description="Возможно, её перенесли или удалили."
        action={{ label: "На главную", href: "/" }}
      />
    </UiSection>
  )
}

export default NotFound
