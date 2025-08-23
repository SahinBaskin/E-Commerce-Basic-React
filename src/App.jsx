import { useEffect } from "react";
import "./App.css";
import PageContainer from "@mui/material/Container";
import Header from "./Components/Header";
import RouterConfig from "./Config/RouterConfig";
import Loading from "./Components/Loading";
import Drawer from "@mui/material/Drawer";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateBasket,
  setDrawer,
  removeFromBasket,
} from "./Redux/Slices/basketSlice";

function App() {
  const { products, drawer, totalAmount } = useSelector(
    (store) => store.basket
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(calculateBasket());
  }, [products, dispatch]); // ürünler değiştiğinde tekrar hesapla

  return (
    <div>
      <PageContainer>
        <Header />
        <RouterConfig />
        <Loading />

        <Drawer
          anchor="right"
          open={drawer}
          onClose={() => dispatch(setDrawer())}
        >
          {products && products.length > 0 ? (
            products.map((product) => (
              <div key={product.id}>
                <div className="basket-details">
                  <img
                    src={product.image}
                    width={50}
                    height={50}
                    alt={product.title}
                  />
                  <p className="p1">
                    {product.title} ({product.count})
                  </p>
                  <p className="p2">{product.price} ₺</p>

                  <button
                    className="delete-button"
                    onClick={() => {
                      dispatch(removeFromBasket(product.id));
                      dispatch(calculateBasket());
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ padding: "20px" }}>Sepetiniz boş</p>
          )}

          <div>
            <p className="amount-text">
              Toplam Tutar: {totalAmount.toFixed(2)} ₺
            </p>
          </div>
        </Drawer>
      </PageContainer>
    </div>
  );
}

export default App;
