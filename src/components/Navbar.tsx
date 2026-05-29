export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-full bg-surface/5 backdrop-blur-xl border border-outline-variant/20 z-50 transition-transform duration-500 ease-in-out hover:scale-105">
      <div className="flex justify-between items-center px-12 py-4 w-full">
        <div className="font-display-lg text-headline-md tracking-widest text-primary hidden md:block">
          L'HORLOGE
        </div>
        <ul className="hidden md:flex items-center gap-8 font-label-sm text-label-sm">
          <li>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-400" href="#">COLLECTIONS</a>
          </li>
          <li>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-400" href="#">MAISON</a>
          </li>
          <li>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-400" href="#">SAVOIR-FAIRE</a>
          </li>
          <li>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-400" href="#">BOUTIQUE</a>
          </li>
        </ul>
        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-secondary transition-all duration-400 flex items-center justify-center">
            <span className="material-symbols-outlined" data-icon="search">search</span>
          </button>
          <button className="text-on-surface-variant hover:text-secondary transition-all duration-400 flex items-center justify-center">
            <span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
