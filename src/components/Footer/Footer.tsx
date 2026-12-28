import { UiFooter, UiProfile, UiSocialLinks } from "nordmann-ui"

import logo from "@/assets/logo.svg"
import { LIST_SOCIALS } from "@/data/socials"

import styles from "./Footer.module.css"

const Footer: React.FC = () => {
  return (
    <UiFooter className={styles.footer}>
      <UiProfile
        className={styles.profile}
        src={logo}
        name="Let's Code"
        secondaryText="Школа Frontend-разработки"
      />
      <UiSocialLinks data={LIST_SOCIALS} />
    </UiFooter>
  )
}

export default Footer
