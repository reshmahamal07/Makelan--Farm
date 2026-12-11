// The café: keeps the order, and picks the view from the URL.

import { useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router';
import type { Item } from './types';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import ItemPage from './pages/ItemPage';
import OrderPage from './pages/OrderPage';
import NotFound from './pages/NotFound';

export default function Shop() {
  const [order, setOrder] = useState<Item[]>([]);

  // A new array each time, so React notices the change.
  function addToOrder(item: Item) {
    setOrder([...order, item]);
  }

  function removeFromOrder(index: number) {
    setOrder(order.filter((_, i) => i !== index));
  }

  return (
    <>
      <header>
        <p className="logo"><Link to="/">Kahvila Kaarna</Link></p>
        <nav aria-label="Main">
          <ul>
            <li><NavLink to="/">Menu</NavLink></li>
            <li><NavLink to="/order">Order ({order.length})</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<MenuPage onAdd={addToOrder} />} />
          <Route path="/item/:id" element={<ItemPage onAdd={addToOrder} />} />
          <Route path="/order" element={<OrderPage order={order} onRemove={removeFromOrder} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}