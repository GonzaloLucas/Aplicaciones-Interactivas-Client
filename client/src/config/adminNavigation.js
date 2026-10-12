import { LayoutDashboard, Package, Leaf, Truck } from "lucide-react";

export const adminNavigation = [
  { path: "/admin", title: "Resumen", icon: LayoutDashboard },
  {
    path: "/admin/productos",
    title: "Productos",
    icon: Package,
    description: "Gestioná el inventario, los precios y las imágenes.",
    linkText: "Ver inventario",
  },
  {
    path: "/admin/categorias",
    title: "Categorías",
    icon: Leaf,
    description: "Organizá las líneas de tu catálogo.",
    linkText: "Ver categorías",
  },
  {
    path: "/admin/pedidos",
    title: "Pedidos",
    icon: Truck,
    description: "Consultá los pedidos y sus estados.",
    linkText: "Ver pedidos",
  },
];
