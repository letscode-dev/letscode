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
