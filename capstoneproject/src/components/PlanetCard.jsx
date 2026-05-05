const PlanetCard = ({ planet }) => {
  return (
    <figure className="card">
      <img src={planet.image} alt={planet.name} />
      <figcaption>
        <h3>{planet.name}</h3>
        <p>Distance: {planet.distance_from_sun}</p>
      </figcaption>
    </figure>
  );
};

export default PlanetCard;