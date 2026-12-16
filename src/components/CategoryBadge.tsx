interface CategoryBadgeProps {
  category: string;
}

function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span className={`badge ${category.toLowerCase()}`}>{category}</span>
  );
}

export default CategoryBadge;
