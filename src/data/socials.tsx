import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
  YoutubeLogo,
} from "@phosphor-icons/react"
import type { IUiSocialLinksItem } from "nordmann-ui"

import { LIST_CONTACTS } from "./contacts"

// Соцсети с иконками для UiSocialLinks в футере
export const LIST_SOCIALS: IUiSocialLinksItem[] = [
  {
    icon: <YoutubeLogo />,
    label: LIST_CONTACTS.youtube.title,
    href: LIST_CONTACTS.youtube.url,
  },
  {
    icon: <TelegramLogo />,
    label: LIST_CONTACTS.telegram_channel.title,
    href: LIST_CONTACTS.telegram_channel.url,
  },
  {
    icon: <GithubLogo />,
    label: LIST_CONTACTS.github.title,
    href: LIST_CONTACTS.github.url,
  },
  {
    icon: <LinkedinLogo />,
    label: LIST_CONTACTS.linkedin.title,
    href: LIST_CONTACTS.linkedin.url,
  },
  {
    icon: <InstagramLogo />,
    label: LIST_CONTACTS.instagram.title,
    href: LIST_CONTACTS.instagram.url,
  },
]
