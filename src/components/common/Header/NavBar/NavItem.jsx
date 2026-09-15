import { Link } from "react-router";

export const NavItem = ({title, to = "#" }) => {
  return (
    <li className="nav-item">
        <Link className="nav-link active" aria-current="page" to={to}>
            {title}
        </Link>
    </li>
  )
};