import { lazy, Suspense } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";

const About = lazy(() =>
  import("./components/About").then((module) => ({ default: module.About })),
);
const Products = lazy(() =>
  import("./components/Products").then((module) => ({ default: module.Products })),
);
const Testimonials = lazy(() =>
  import("./components/Testimonials").then((module) => ({ default: module.Testimonials })),
);
const Contact = lazy(() =>
  import("./components/Contact").then((module) => ({ default: module.Contact })),
);

function SectionFallback() {
  return <div className="h-20 sm:h-24" aria-hidden="true" />;
}

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FFF8E7]">
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Products />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
