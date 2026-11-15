import "./CategoryFilter.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CategoryList } from "./CategoryList";
import { fetchCategories } from "../../../redux/categoriesSlice";

export const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  const { categories, loading } = useSelector(
    (state) => state.categories
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p className="category-name">Cargando categorías...</p>;

  return (
    <CategoryList
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
    />
  );
};
