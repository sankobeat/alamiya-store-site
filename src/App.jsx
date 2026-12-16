import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useLanguage } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import AdminLayout from "./components/AdminLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AdminMessages from "./pages/admin/Messages";
import AdminOrders from "./pages/admin/Orders";
import AdminSettings from "./pages/admin/Settings";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function TitleSync() {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const base = t.meta.siteName;
    const map = {
      "/": base,
      "/boutique": `${t.shop.title} — ${base}`,
      "/panier": `${t.cart.title} — ${base}`,
      "/a-propos": `${t.about.title} — ${base}`,
      "/contact": `${t.contact.title} — ${base}`,
      "/admin": `${t.admin.title} — ${base}`,
    };
    document.title = map[pathname] ?? `${t.meta.shortName} — ${base}`;
  }, [pathname, t]);

  return null;
}

function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container-page text-center">
        <p className="font-heading text-6xl font-bold text-brand-200">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">404</h1>
        <p className="mt-3 text-sm text-slate-500">{t.shop.noResults}</p>
      </div>
    </section>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollToTop />
      <TitleSync />

      <Header onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/boutique" element={<Shop />} />
          <Route path="/produit/:slug" element={<ProductDetail />} />
          <Route path="/panier" element={<Cart />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="produits" element={<AdminProducts />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="commandes" element={<AdminOrders />} />
            <Route path="parametres" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}