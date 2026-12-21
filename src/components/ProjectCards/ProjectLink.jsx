import { Link, useNavigate } from "react-router-dom";

export default function ProjectLink({ slug, galleryUrl, ...props }) {
  const navigate = useNavigate();
  const to = `/projet/${slug}`;

  function openProject(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    navigate(to, { state: { galleryUrl, galleryScroll: window.scrollY } });
  }

  return <Link {...props} to={to} onClick={openProject} />;
}
