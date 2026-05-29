import { BrowserRouter as Router, Routes , Route } from "react-router-dom"
import Home from "./components/Home"
import ProductCart from "./components/ProductCart"
import ItemCart from "./components/ItemCart"
import Checkout from "./components/Checkout"
import Orders from "./components/Orders"
import Product from "./components/Product"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Product" element={<Product/>}/>
        <Route path="/product/:id" element={<ProductCart />} />
        <Route path="/cart" element={<ItemCart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </Router>
  )
}

export default App