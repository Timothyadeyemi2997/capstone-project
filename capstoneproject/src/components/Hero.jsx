const Hero = ({ scrollToPlanets }) => {
  return (
    <section className="hero">
      <h1>Explore Our Solar System Through Data</h1>
      <button onClick={scrollToPlanets}>Explore the Data</button>
    </section>
  );
};

export default Hero;