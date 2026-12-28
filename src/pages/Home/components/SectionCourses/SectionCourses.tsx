import { UiProjectCards, UiSection, UiSectionTitle } from "nordmann-ui"

import { SECTIONS } from "@/routes/routes"

import { LIST_COURSES } from "./data/courses"

const SectionCourses: React.FC = () => {
  return (
    <UiSection component="section" id={SECTIONS.courses}>
      <UiSectionTitle
        eyebrow="Курсы"
        title="Бесплатные курсы на YouTube"
        description="Теория и практика: от вёрстки и Git до приложений на React и Redux."
      />
      {/* Все ссылки курса — в меню ⋮ на обложке */}
      <UiProjectCards
        data={LIST_COURSES}
        theme="green-yellow"
        fit="cover"
        withLinks={false}
        withOptions
        themeOptions="dark"
      />
    </UiSection>
  )
}

export default SectionCourses
