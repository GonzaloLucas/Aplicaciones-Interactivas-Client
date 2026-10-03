import { Navbar } from "../components/Navbar";
import { BannerMainpage } from "../components/banner-mainpage";
import { CategoryExplorerMainpage } from "../components/category-explorer-mainpage";
import { ProductExplorerMainpage } from "../components/product-explorer-mainpage";
import "./main-page-view.css";

export const MainPageView = () => {
  return (
    <div className="main-page-view">
      <Navbar />
      <main className="main-page-view-content">
        <BannerMainpage />
        <CategoryExplorerMainpage />
        <ProductExplorerMainpage />
      </main>
    </div>
  );
};