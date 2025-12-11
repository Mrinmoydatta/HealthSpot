// import "./global.css";

// import { Toaster } from "@/components/ui/toaster";
// import { createRoot } from "react-dom/client";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Index />} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// createRoot(document.getElementById("root")!).render(<App />);

// ==============================================================================================
// import "./global.css";

// import { Toaster } from "@/components/ui/toaster";
// import { createRoot } from "react-dom/client";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";

// import Index from "./pages/Index";
// import Products from "./pages/Products";        // 👈 your products/medicine page
// import NotFound from "./pages/NotFound";

// import Header from "./components/Header";       // 👈 health header
// import Header2 from "./components/Header2";     // 👈 products header
// import Footer from "./components/Footer";

// const queryClient = new QueryClient();

// // Layout decides WHICH header to show based on the current path
// const Layout = ({ children }: { children: React.ReactNode }) => {
//   const location = useLocation();
//   const isProductsPage = location.pathname.startsWith("/products");

// return (
//   <div className="min-h-screen flex flex-col">
//     {isProductsPage ? (
//       <>
//         <Header />     {/* show BOTH on products page */}
//         <Header2 />
//       </>
//     ) : (
//       <Header />       /* show only Header on other pages */
//     )}

//     <main className="flex-1">{children}</main>
//     <Footer />
//   </div>
// );

// };

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Layout>
//           <Routes>
//             <Route path="/" element={<Index />} />
//             <Route path="/products" element={<Products />} /> {/* 👈 medicine page */}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </Layout>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// createRoot(document.getElementById("root")!).render(<App />);
// =========================================================================================>
import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Index from "./pages/Index";
import About from "./pages/About";
import FindBlood from "./pages/FindBlood";
import RegisterDonor from "./pages/RegisterDonor";
import RegisterOrganization from "./pages/RegisterOrganization";
import Login from "./pages/Login";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";

import Header from "./components/Header";
import Header2 from "./components/Header2";
import Footer from "./components/Footer";
import Navbar3 from "./components/Navbar3";

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isProductsPage = location.pathname.startsWith("/products");
  const isBloodPage = location.pathname.startsWith("/find-blood");

  return (
    <div className="min-h-screen flex flex-col">
      {isProductsPage ? (
        <>
          <Header />   {/* main header */}
          <Header2 />  {/* products sub-header */}
        </>
      ) : isBloodPage ? (
        <Navbar3 />   /* special navbar for blood page */
      ) : (
        <Header />    /* default header for other pages */
      )}

      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/find-blood" element={<FindBlood />} />
              <Route path="/register/donor" element={<RegisterDonor />} />
              <Route path="/register/organization" element={<RegisterOrganization />} />
              <Route path="/login" element={<Login />} />
              <Route path="/products" element={<Products />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
