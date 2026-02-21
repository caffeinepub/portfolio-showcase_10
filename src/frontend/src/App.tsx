import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import GearsReviewPage from './pages/GearsReviewPage';
import ShopPage from './pages/ShopPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import PaymentFailurePage from './pages/PaymentFailurePage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const weddingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/wedding',
  component: () => <CategoryPage category="wedding" />,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: () => <CategoryPage category="products" />,
});

const interiorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/interiors-and-architectures',
  component: () => <CategoryPage category="interiorsAndArchitectures" />,
});

const portraitsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/portraits',
  component: () => <CategoryPage category="portraits" />,
});

const personalStoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/personal-stories',
  component: () => <CategoryPage category="personalStories" />,
});

const aerialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/aerials',
  component: () => <CategoryPage category="aerials" />,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const gearsReviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/gears-review',
  component: GearsReviewPage,
});

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shop',
  component: ShopPage,
});

const paymentSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/payment-success',
  component: PaymentSuccessPage,
});

const paymentFailureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/payment-failure',
  component: PaymentFailurePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  weddingRoute,
  productsRoute,
  interiorsRoute,
  portraitsRoute,
  personalStoriesRoute,
  aerialsRoute,
  contactRoute,
  aboutRoute,
  gearsReviewRoute,
  shopRoute,
  paymentSuccessRoute,
  paymentFailureRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
