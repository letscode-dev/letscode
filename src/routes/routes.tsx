import {
  BookOpenText,
  CodepenLogo,
  CodesandboxLogo,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
  User,
  YoutubeLogo,
} from "@phosphor-icons/react"
import type { IUiNavDropdownItem, IUiNavMenuItem } from "nordmann-ui"

import { LIST_CONTACTS } from "@/data/contacts"

// id секций главной: на них ведут ссылки в шапке
export const SECTIONS = {
  courses: "courses",
  publications: "publications",
}

const getItem = (
  contact: { url: string; title: string },
  leftSection: React.ReactNode,
): IUiNavDropdownItem => ({
  label: contact.title,
  href: contact.url,
  leftSection,
})

// Разделы главной. Адрес начинается с «/», а не с «#»: так ссылка работает
// и на других страницах, например на 404
export const ROUTES: IUiNavMenuItem[] = [
  { label: "Курсы", href: `/#${SECTIONS.courses}` },
  { label: "Публикации", href: `/#${SECTIONS.publications}` },
]

export const ROUTES_COMMUNITY: IUiNavDropdownItem[] = [
  getItem(LIST_CONTACTS.telegram_channel, <TelegramLogo />),
  getItem(LIST_CONTACTS.telegram_chat, <TelegramLogo />),
  getItem(LIST_CONTACTS.instagram, <InstagramLogo />),
  getItem(LIST_CONTACTS.linkedin, <LinkedinLogo />),
  getItem(LIST_CONTACTS.author, <User />),
]

export const ROUTES_LEARN: IUiNavDropdownItem[] = [
  getItem(LIST_CONTACTS.youtube, <YoutubeLogo />),
  getItem(LIST_CONTACTS.workbook, <BookOpenText />),
  getItem(LIST_CONTACTS.github, <GithubLogo />),
  getItem(LIST_CONTACTS.codepen, <CodepenLogo />),
  getItem(LIST_CONTACTS.codesandbox, <CodesandboxLogo />),
]
