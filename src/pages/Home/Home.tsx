import { usePageMeta } from "@/hooks/usePageMeta"

import SectionCourses from "./components/SectionCourses"
import SectionPublications from "./components/SectionPublications"
import SectionStarter from "./components/SectionStarter"

const Home: React.FC = () => {
  usePageMeta(
    "Let's Code. Школа Frontend-разработки",
    "Бесплатные курсы и статьи по Frontend-разработке, менторство и подготовка к интервью",
  )

  return (
    <>
      <SectionStarter />
      <SectionCourses />
      <SectionPublications />
    </>
  )
}

export default Home
