import { TelegramLogo, YoutubeLogo } from "@phosphor-icons/react"
import { UiBadge, UiButton, UiSection, UiTypography } from "nordmann-ui"

import logo from "@/assets/logo-text.svg"
import { LIST_CONTACTS } from "@/data/contacts"

import styles from "./SectionStarter.module.css"

const LIST_DIRECTIONS = [
  "Школа программирования",
  "Курсы",
  "Менторство",
  "Подготовка к интервью",
]

const SectionStarter: React.FC = () => {
  return (
    <UiSection component="section" theme="green-yellow" withPaddingY={false}>
      <div className={styles.grid}>
        <div className={styles.content}>
          <div className={styles.heading}>
            <h1 className={styles.name}>Let&apos;s Code</h1>
            <UiTypography
              className={styles.role}
              component="p"
              theme="green-lightgreen"
              withSpacing={false}
            >
              Школа frontend-разработки
            </UiTypography>
          </div>

          <p className={styles.lead}>
            Бесплатные курсы на YouTube по React, JavaScript, Git и вёрстке,
            статьи о разработке на Habr.
          </p>

          <ul className={styles.directions}>
            {LIST_DIRECTIONS.map((direction) => (
              <li key={direction}>
                <UiBadge variant="default">{direction}</UiBadge>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <UiButton
              href={LIST_CONTACTS.youtube.url}
              leftSection={<YoutubeLogo weight="fill" />}
            >
              Смотреть курсы
            </UiButton>
            <UiButton
              href={LIST_CONTACTS.telegram_channel.url}
              variant="outline"
              leftSection={<TelegramLogo />}
            >
              {LIST_CONTACTS.telegram_channel.title}
            </UiButton>
          </div>
        </div>

        <img className={styles.logo} src={logo} alt="Логотип Let's Code" />
      </div>
    </UiSection>
  )
}

export default SectionStarter
