const Navbar = ({ scrollToPlanets, scrollToForm }) => {
  return (
    <nav className="navbar">
      <h2>Planet Explorer</h2>
      <div>
        <button onClick={scrollToPlanets}>Explore Data</button>
        <button onClick={scrollToForm}>Contact Us</button>
      </div>
    </nav>
  );
};

export default Navbar;