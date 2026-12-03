import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import { PublicLayout } from "./components/SiteShell";
import { ArrowProvider, useArrow } from "./contexts/ArrowContext";
import { AboutPage, CartPage, CheckoutPage, ContactPage, GalleryPage, HomePage, MembershipPage, ProductPage, StorePage, TrainersPage } from "./pages/PublicPages";
import { CoachWorkspacePage, MemberLoginPage, MemberPortalPage, OwnerDashboardPage } from "./pages/DashboardPages";
import { trpc } from "./lib/trpc";

const pageMeta: Record<string, { title: string; description: string; private?: boolean }> = {
  "/": { title: "ARROW FITNESS | Strength Training in Vallam", description: "Strength training, personal coaching, membership plans, and a supportive fitness community in Vallam, Thanjavur." },
  "/about": { title: "About ARROW FITNESS | Vallam Gym", description: "Discover the ARROW FITNESS story, facilities, sample gym hours, and training community in Vallam, Thanjavur." },
  "/trainers": { title: "Personal Trainers | ARROW FITNESS Vallam", description: "Meet the ARROW FITNESS coaching team, training specializations, experience, and session booking options." },
  "/membership": { title: "Gym Membership Plans | ARROW FITNESS", description: "Compare monthly, quarterly, half-yearly, and yearly ARROW FITNESS membership options in Vallam." },
  "/store": { title: "Fitness Store | ARROW FITNESS Vallam", description: "Browse sample protein, creatine, training supplements, gloves, belts, shakers, and resistance bands." },
  "/products/:slug": { title: "Training Product | ARROW FITNESS", description: "View training product details, sample pricing, and order request options from ARROW FITNESS." },
  "/cart": { title: "Your Store Cart | ARROW FITNESS", description: "Review your ARROW FITNESS store items before requesting payment details." },
  "/checkout": { title: "Order Request | ARROW FITNESS", description: "Send an ARROW FITNESS order request. No payment details are collected in this demo." },
  "/gallery": { title: "Gym Gallery | ARROW FITNESS Vallam", description: "See illustrative ARROW FITNESS training and community imagery. Real member media requires owner approval." },
  "/contact": { title: "Contact ARROW FITNESS | Vallam, Thanjavur", description: "Contact ARROW FITNESS at Aalakkudi Road, Vallam, Thanjavur, Tamil Nadu 613403." },
  "/login": { title: "Member Login | ARROW FITNESS", description: "Member phone OTP sign-in status and access information for ARROW FITNESS.", private: true },
  "/member": { title: "Member Portal | ARROW FITNESS", description: "Member portal sign-in and sample account dashboard for ARROW FITNESS.", private: true },
  "/admin": { title: "Owner Dashboard | ARROW FITNESS", description: "Private ARROW FITNESS owner management dashboard.", private: true },
  "/coach": { title: "Coach Workspace | ARROW FITNESS", description: "Private ARROW FITNESS coach member and training workspace.", private: true },
};
function PageMeta() {
  const [location] = useLocation();
  useEffect(() => {
    const meta = pageMeta[location] || (location.startsWith("/products/") ? pageMeta["/products/:slug"] : { title: "ARROW FITNESS | Vallam", description: "ARROW FITNESS gym in Vallam, Thanjavur." });
    document.title = meta.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
    description.content = meta.description;
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); }
    robots.content = meta.private ? "noindex, nofollow" : "index, follow";
    const titleTag = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (titleTag) titleTag.content = meta.title;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (descriptionTag) descriptionTag.content = meta.description;
  }, [location]);
  return null;
}

function PublicPage({ children }: { children: React.ReactNode }) {
  return <><PublicContentSync /><PageMeta /><PublicLayout>{children}</PublicLayout></>;
}
function PublicContentSync() {
  const { setDashboard } = useArrow();
  const publicContent = trpc.gym.publicContent.useQuery(undefined, { retry: false, staleTime: 60_000 });
  useEffect(() => {
    if (!publicContent.data) return;
    setDashboard(previous => ({
      ...previous,
      products: publicContent.data.products ?? previous.products,
      plans: publicContent.data.plans ?? previous.plans,
      gallery: publicContent.data.gallery ?? previous.gallery,
      trainers: publicContent.data.trainers ?? previous.trainers,
      siteContent: publicContent.data.siteContent ?? previous.siteContent,
    }));
  }, [publicContent.data, setDashboard]);
  return null;
}
function PrivatePage({ children }: { children: React.ReactNode }) {
  return <><PageMeta />{children}</>;
}

function Router() {
  return <Switch>
    <Route path="/"><PublicPage><HomePage /></PublicPage></Route>
    <Route path="/about"><PublicPage><AboutPage /></PublicPage></Route>
    <Route path="/trainers"><PublicPage><TrainersPage /></PublicPage></Route>
    <Route path="/membership"><PublicPage><MembershipPage /></PublicPage></Route>
    <Route path="/store"><PublicPage><StorePage /></PublicPage></Route>
    <Route path="/products/:slug"><PublicPage><ProductPage /></PublicPage></Route>
    <Route path="/cart"><PublicPage><CartPage /></PublicPage></Route>
    <Route path="/checkout"><PublicPage><CheckoutPage /></PublicPage></Route>
    <Route path="/gallery"><PublicPage><GalleryPage /></PublicPage></Route>
    <Route path="/contact"><PublicPage><ContactPage /></PublicPage></Route>
    <Route path="/login"><PrivatePage><MemberLoginPage /></PrivatePage></Route>
    <Route path="/member"><PrivatePage><MemberPortalPage /></PrivatePage></Route>
    <Route path="/admin"><PrivatePage><OwnerDashboardPage /></PrivatePage></Route>
    <Route path="/coach"><PrivatePage><CoachWorkspacePage /></PrivatePage></Route>
    <Route path="/404"><NotFound /></Route>
    <Route><NotFound /></Route>
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ArrowProvider><TooltipProvider><Toaster richColors position="top-center" /><Router /></TooltipProvider></ArrowProvider></ErrorBoundary>;
}
