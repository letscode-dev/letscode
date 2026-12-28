import { Link } from "react-router"

// Ссылка React Router для ui-kit: он передаёт адрес в href, а Link ждёт to
const RouterLink: React.FC<React.ComponentProps<"a">> = (props) => {
  const { href = "/", ...rest } = props

  return <Link to={href} {...rest} />
}

export default RouterLink
