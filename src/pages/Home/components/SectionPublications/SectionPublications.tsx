import { UiArticleCards, UiSection, UiSectionTitle } from "nordmann-ui"

import { SECTIONS } from "@/routes/routes"

import { LIST_PUBLICATIONS } from "./data/publications"

const SectionPublications: React.FC = () => {
  return (
    <UiSection component="section" id={SECTIONS.publications} theme="blue-gray">
      <UiSectionTitle eyebrow="Публикации" title="Статьи на Habr" />
      <UiArticleCards data={LIST_PUBLICATIONS} label="Читать статью" />
    </UiSection>
  )
}

export default SectionPublications
