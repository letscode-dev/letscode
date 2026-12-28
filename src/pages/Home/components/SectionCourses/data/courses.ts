import type { IUiProjectCardsItem } from "nordmann-ui"

import coverFrontend from "./img/frontend.jpg"
import coverGit from "./img/git.png"
import coverJsGuitarShop from "./img/js-guitar-shop.jpg"
import coverJsModulesComics from "./img/js-modules-comics.png"
import coverMarkup from "./img/markup.png"
import coverReactArrowGame from "./img/react-arrow-game.jpg"
import coverReactStarWars from "./img/react-star-wars.png"

interface ICourse {
  title: string
  description: string
  cover: string
  // id плейлиста на YouTube
  playlist: string
  // Ссылки на проект курса: демо, репозиторий
  links?: IUiProjectCardsItem["links"]
}

// Обложка и ссылка «Курс на YouTube» ведут на один и тот же плейлист
const getCard = (course: ICourse): IUiProjectCardsItem => {
  const { title, description, cover, playlist, links = [] } = course
  const href = `https://www.youtube.com/playlist?list=${playlist}`

  return {
    title,
    description,
    href,
    src: cover,
    links: [{ label: "Курс на YouTube", href }, ...links],
  }
}

export const LIST_COURSES: IUiProjectCardsItem[] = [
  {
    title: "React и Redux Toolkit",
    description: "Приложение ArrowGame",
    cover: coverReactArrowGame,
    playlist: "PL7cTIfGFrdKmWvaZph1HnoWIcVabcowzE",
    links: [
      {
        label: "Деплой проекта",
        href: "https://letscode-dev.github.io/react-arrow-game/",
      },
      {
        label: "Репозиторий проекта",
        href: "https://github.com/letscode-dev/react-arrow-game",
      },
    ],
  },
  {
    title: "Git и GitHub",
    description: "Теоретический курс",
    cover: coverGit,
    playlist: "PL7cTIfGFrdKnPyWTcz_GEQo5drpr_1UH2",
  },
  {
    title: "React и Redux",
    description: "Приложение по Star Wars",
    cover: coverReactStarWars,
    playlist: "PL7cTIfGFrdKkQAWKDu2NdFt5Cx38B-A3i",
    links: [
      {
        label: "Деплой проекта",
        href: "https://letscode-dev.github.io/react-star-wars/",
      },
      {
        label: "Репозиторий проекта",
        href: "https://github.com/letscode-dev/react-star-wars",
      },
      {
        label: "Storybook",
        href: "https://letscode-dev.github.io/react-star-wars/storybook/",
      },
    ],
  },
  {
    title: "JavaScript ES6-модули",
    description: "Приложение по комиксам Marvel",
    cover: coverJsModulesComics,
    playlist: "PL7cTIfGFrdKmKK4xAJsE31n3SACY0bi9t",
    links: [
      {
        label: "Деплой проекта",
        href: "https://letscode-dev.github.io/js-modules-comics/",
      },
      {
        label: "Репозиторий проекта",
        href: "https://github.com/letscode-dev/js-modules-comics",
      },
    ],
  },
  {
    title: "JavaScript ES6-классы",
    description: "Приложение для магазина гитар",
    cover: coverJsGuitarShop,
    playlist: "PL7cTIfGFrdKn9lnGXEUWEXYdYp-HKGPAw",
    links: [
      {
        label: "Деплой проекта",
        href: "https://letscode-dev.github.io/js-guitar-shop/",
      },
      {
        label: "Репозиторий проекта",
        href: "https://github.com/letscode-dev/js-guitar-shop",
      },
    ],
  },
  {
    title: "Frontend",
    description: "Отдельные видео по Frontend",
    cover: coverFrontend,
    playlist: "PL7cTIfGFrdKnuc0VJqAajaRffTjdLA-jQ",
  },
  {
    title: "HTML5 и CSS3",
    description: "Теоретический курс",
    cover: coverMarkup,
    playlist: "PL7cTIfGFrdKkmf-c43pmhzH3otzUCl8f3",
  },
].map(getCard)
