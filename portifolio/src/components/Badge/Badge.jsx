import {
  FaBootstrap,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaPython,
  FaReact,
} from 'react-icons/fa'

const iconesTecnologias = {
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: FaJs,
  React: FaReact,
  Bootstrap: FaBootstrap,
  Python: FaPython,
  Git: FaGitAlt,
}

function Badge({ texto, cor = 'neutra' }) {
  const IconeTecnologia = iconesTecnologias[texto]

  return (
    <span className={`etiqueta etiqueta--${cor}`}>
      {IconeTecnologia && (
        <IconeTecnologia className="etiqueta__icone" size="1em" aria-hidden="true" />
      )}
      {texto}
    </span>
  )
}

export default Badge