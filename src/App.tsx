import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Videos from "./pages/Videos";
import VodReviews from "./pages/VodReviews";
import VodDetail from "./pages/VodDetail";
import Guides from "./pages/Guides";
import GuideDetail from "./pages/GuideDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="videos" element={<Videos />} />
        <Route path="vod-reviews" element={<VodReviews />} />
        <Route path="vod-reviews/:slug" element={<VodDetail />} />
        <Route path="guias" element={<Guides />} />
        <Route path="guias/:slug" element={<GuideDetail />} />
        <Route path="sobre-mi" element={<About />} />
        <Route path="contacto" element={<Contact />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
