import MainLayout from './layouts/MainLayout'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import SingleProduct from './pages/SingleProduct'
import Cart from './pages/Cart'
import { useEffect, useState } from "react";
import { getProducts } from "./services/productService";
import type { Product } from "./types/product";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      }
      catch(error) {
        console.error("خطا در دریافت محصولات:", error);
      }
      finally{
        setIsLoading(false);
      }
    }
    fetchProducts();
  },[]);

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home products={products} isLoading={isLoading} />} />
        <Route path="/products" element={<Products products={products} isLoading={isLoading} />} />
        <Route path="/singleProduct" element={<SingleProduct products={products} isLoading={isLoading} />} />
        <Route path="/cart" element={<Cart products={products} isLoading={isLoading} />} />
      </Routes>
    </MainLayout>
  )
}

export default App
