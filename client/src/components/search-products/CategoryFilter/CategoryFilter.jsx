import "./CategoryFilter.css";
import { useSelector } from "react-redux";
import { CategoryList } from "./CategoryList";

export const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  const { categories, loading } = useSelector(
    (state) => state.categories
  );

  if (loading) return <p className="category-name">Cargando categorías...</p>;

  return (
    <CategoryList
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
    />
  );
};
