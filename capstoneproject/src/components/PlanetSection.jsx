import { useEffect, useState } from "react";
import { getPlanets } from "../services/api";
import PlanetCard from "./PlanetCard";

const PlanetSection = ({ refProp }) => {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    getPlanets().then(setPlanets);
  }, []);

  return (
    <section ref={refProp} className="planets">
      <h2>Solar System Planets</h2>
      <div className="grid">
        {planets.map((planet, index) => (
          <PlanetCard key={index} planet={planet} />
        ))}
      </div>
    </section>
  );
};

export default PlanetSection;