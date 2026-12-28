import { UiHeader, UiNavDropdown, UiNavMenu } from "nordmann-ui"

import { ROUTES, ROUTES_COMMUNITY, ROUTES_LEARN } from "@/routes/routes"

import styles from "./Header.module.css"

const Header: React.FC = () => {
  return (
    <UiHeader>
      <UiNavMenu className={styles.sections} data={ROUTES} />
      <UiNavDropdown
        label="Комьюнити"
        size="xs"
        variant="subtle"
        data={ROUTES_COMMUNITY}
      />
      <UiNavDropdown
        label="Обучение"
        size="xs"
        variant="subtle"
        data={ROUTES_LEARN}
      />
    </UiHeader>
  )
}

export default Header
