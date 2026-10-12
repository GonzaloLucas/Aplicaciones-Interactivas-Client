import banner from "../assets/bambumarketbanner.png";
import "./banner-mainpage.css";

export const BannerMainpage = () => {
  return (
    <section className="banner-mainpage">
      <img
        className="banner-mainpage-imagen"
        src={banner}
        alt="Bambú Market: productos de bambú para un futuro más verde"
      />
    </section>
  );
};