import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { MainPageView } from "./views/main-page-view";
import ProductDetailView from "./views/ProductDetailView";
import "./App.css";

function App() {
  return (
    <>
      {/* El navbar vive acá para que aparezca en TODAS las vistas */}
      <Navbar />

      <Routes>
        <Route path="/" element={<MainPageView />} />
        {/* Cada vista nueva (login, carrito, etc.) es una <Route> más */}
        <Route path="/product-detail/:id" element={<ProductDetailView />} />
      </Routes>

      {/* El footer también vive acá para que aparezca abajo de todo en TODAS las vistas */}
      <Footer />
    </>
  );
}

export default App;
