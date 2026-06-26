import ProductCard from "../components/ProductCard";

function ProductPresenter({
  cubes,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
      }}
    >
      {cubes.map((cube) => (
        <ProductCard
          key={cube.id}
          cube={cube}
        />
      ))}
    </div>
  );
}

export default ProductPresenter;