function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 bg-slate-900 text-white">
      <h1 className="text-3xl font-extrabold">
        <span className="text-blue-400">S</span>K
      </h1>

      <div className="flex gap-6">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;