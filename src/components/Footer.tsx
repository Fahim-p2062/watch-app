export default function Footer() {
  return (
    <footer className="w-full py-20 px-gutter bg-surface-container-lowest border-t border-outline-variant/30">
      <div className="flex flex-col items-center gap-12 max-w-container-max mx-auto text-center">
        <div className="font-display-lg text-display-lg-mobile text-primary opacity-80 hover:opacity-100 transition-opacity duration-400 cursor-pointer">
          L&apos;HORLOGE
        </div>
        <ul className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary underline-offset-8 transition-all duration-300 tracking-widest" href="#">PRIVACY POLICY</a></li>
          <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary underline-offset-8 transition-all duration-300 tracking-widest" href="#">TERMS OF SERVICE</a></li>
          <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary underline-offset-8 transition-all duration-300 tracking-widest" href="#">CONTACT</a></li>
          <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary underline-offset-8 transition-all duration-300 tracking-widest" href="#">BOUTIQUE LOCATOR</a></li>
        </ul>
        <p className="font-body-lg text-[14px] text-on-surface-variant/60 tracking-wider">
          © {new Date().getFullYear()} L&apos;HORLOGE HAUTE HORLOGERIE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
