interface IContact {
  url: string
  title: string
}

// satisfies: каждое значение проверяется по IContact,
// а ключи (telegram, github…) остаются точными — с автодополнением
export const LIST_CONTACTS = {
  // Комьюнити
  telegram_channel: {
    url: "https://t.me/letscode_channel",
    title: "Telegram-канал",
  },
  telegram_chat: {
    url: "https://t.me/letscode_chat",
    title: "Telegram-чат",
  },
  instagram: {
    url: "https://www.instagram.com/letscode.dev/",
    title: "Instagram",
  },
  linkedin: {
    url: "https://www.linkedin.com/groups/9563965/",
    title: "LinkedIn",
  },
  author: {
    url: "https://anton-sergeenkov.vercel.app",
    title: "Об авторе",
  },

  // Обучение
  youtube: {
    url: "https://www.youtube.com/c/letscode-dev",
    title: "YouTube",
  },
  workbook: {
    url: "https://workbook-lets-code.vercel.app/",
    title: "Методичка",
  },
  github: {
    url: "https://github.com/letscode-dev",
    title: "GitHub",
  },
  codepen: {
    url: "https://codepen.io/letscode-dev",
    title: "CodePen",
  },
  codesandbox: {
    url: "https://codesandbox.io/u/letscode-dev",
    title: "CodeSandbox",
  },
} satisfies Record<string, IContact>
