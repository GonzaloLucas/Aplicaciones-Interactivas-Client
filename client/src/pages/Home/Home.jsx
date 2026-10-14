import { BannerMainpage } from "../../components/banner-mainpage";
import { CategoryExplorerMainpage } from "../../components/CategoryExplorerMainpage";
import { CommitmentBannerMainpage } from "../../components/commitment-banner-mainpage";
import { ProductExplorerMainpage } from "../../components/ProductExplorerMainpage";
import { useScrollPendiente } from "../../utils/navegacion";
import "./Home.css";

// El Navbar ya no se renderiza acá: está en App.jsx para que se vea en todas las vistas.
export const MainPageView = () => {
  // Si se llegó desde otra vista tocando "Categorías" o "Productos", se desplaza hasta esa sección.
  useScrollPendiente();

  return (
    <div className="main-page-view">
      <main className="main-page-view-content">
        <BannerMainpage />
        <CategoryExplorerMainpage />
        <CommitmentBannerMainpage />
        <ProductExplorerMainpage />
      </main>
    </div>
  );
};
