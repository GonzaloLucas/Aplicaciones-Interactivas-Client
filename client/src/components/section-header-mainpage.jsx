import "./section-header-mainpage.css";
// Ramita de hojas de bambú. Es solo decoración (aria-hidden).
const HojasBambu = () => (
  <svg
    className="section-header-mainpage-hojas"
    viewBox="0 -4 80 68"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M0 30 C20 25 50 25 78 30 C50 35 20 35 0 30Z" fill="#2f6b3a" />
    <path d="M0 30 C8 6 40 -2 74 8 C62 32 30 40 0 30Z" fill="#3f8a4a" />
    <path d="M0 30 C10 54 42 62 76 52 C62 34 30 26 0 30Z" fill="#5aa65a" />
    <path
      d="M2 30 C25 22 48 16 70 10"
      fill="none"
      stroke="rgba(255,255,255,0.45)"
      strokeWidth="1.2"
    />
    <path
      d="M2 30 C28 38 50 46 72 52"
      fill="none"
      stroke="rgba(255,255,255,0.45)"
      strokeWidth="1.2"
    />
  </svg>
);

// Encabezado centrado con adornos de bambú. Lo usan los dos explorers de la vista principal.
export const SectionHeaderMainpage = ({ titulo }) => {
  return (
    <header className="section-header-mainpage">
      <div
        className="section-header-mainpage-adorno section-header-mainpage-adorno-izq"
        aria-hidden="true"
      >
        <span className="section-header-mainpage-cana" />
        <HojasBambu />
      </div>

      <h2 className="section-header-mainpage-titulo">{titulo}</h2>

      <div
        className="section-header-mainpage-adorno section-header-mainpage-adorno-der"
        aria-hidden="true"
      >
        <HojasBambu />
        <span className="section-header-mainpage-cana" />
      </div>
    </header>
  );
};
