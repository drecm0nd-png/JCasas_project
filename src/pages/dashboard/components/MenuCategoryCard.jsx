import "./menu-category-card.css";

function MenuCategoryCard({ number, title, description, options }) {
  return (
    <section className="menu-category" aria-labelledby={`category-${number}`}>
      <header className="menu-category__header">
        <span className="menu-category__number">{number}</span>
        <h3 id={`category-${number}`}>{title}</h3>
      </header>
      <p className="menu-category__description">{description}</p>

      <ul className="menu-category__options" aria-label={title}>
        {options.map((option, index) => (
          <li className="menu-category__option" key={option.id ?? `${title}-${index}`}>
            <strong>{option.nombre}</strong>
            <span>{option.descripcion}</span>
          </li>
        ))}
      </ul>
      <small className="menu-category__count">
        {options.length} opciones disponibles
      </small>
    </section>
  );
}

export default MenuCategoryCard;
