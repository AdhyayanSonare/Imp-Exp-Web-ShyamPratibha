import { Navigate, type RouteObject } from "react-router-dom";
import { CATEGORIES } from "../site/data/catalogue";
import Home from "./Home";
import { ContactPage, NotFound } from "./pages";
import DirectorProfilePage from "./Profile";
import { AboutPage, AgriculturePage, CategoryPage, EximPage, GalleryPage, ProductsPage } from "./subpages";
import { SiteLayout } from "./ui";

/* Original WordPress URLs → V2 URLs (the live site links Textile to /textile-2/, which 404s). */
const LEGACY: [string, string][] = [
  ["product", "/products"], ["agriculture-product-page", "/products/agriculture"], ["textile-2", "/products/textile"],
  ...CATEGORIES.map((c) => [new URL(c.sourceUrl).pathname.replace(/\//g, ""), c.path] as [string, string]),
];

export const v2Routes: RouteObject[] = [
  { index: true, element: <Home /> },
  {
    element: <SiteLayout />,
    children: [
      { path: "about-us", element: <AboutPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "products/agriculture", element: <AgriculturePage /> },
      ...CATEGORIES.map((c) => ({ path: c.path.slice(1), element: <CategoryPage key={c.slug} category={c} /> })),
      { path: "exim-training", element: <EximPage /> },
      { path: "gallery", element: <GalleryPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "directors/:slug", element: <DirectorProfilePage /> },
      ...LEGACY.map(([from, to]) => ({ path: from, element: <Navigate to={to} replace /> })),
      { path: "*", element: <NotFound /> },
    ],
  },
];
