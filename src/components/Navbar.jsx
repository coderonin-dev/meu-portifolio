function Navbar() {
  return (
    <nav style={{ padding: "20px", display: "flex", justifyContent: "space-between" }}>
      <h2>CodeRonin </h2>
      <div>
        <a href="#about">Sobre</a> | 
        <a href="#projects"> Projetos</a> | 
        <a href="#contact"> Contato</a>
      </div>
    </nav>
  );
}

export default Navbar;
