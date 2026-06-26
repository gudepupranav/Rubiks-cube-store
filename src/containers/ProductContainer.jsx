import cubes from "../data/cubes";
import ProductPresenter from "../presenters/ProductPresenter";

function ProductContainer() {
  return (
    <ProductPresenter
      cubes={cubes}
    />
  );
}

export default ProductContainer;