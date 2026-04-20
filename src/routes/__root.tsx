import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট - SolviX Agency" },
      { name: "description", content: "বসুন্ধরা আবাসিক এলাকায় আভিজাত্য ও নিরাপত্তার নিশ্চয়তা। RAJUK অনুমোদিত প্রিমিয়াম ফ্ল্যাট এবং আধুনিক সব সুবিধা নিয়ে আজই আপনার স্বপ্নের ঠিকানা বুক করুন।" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট - SolviX Agency" },
      { property: "og:description", content: "বসুন্ধরা আবাসিক এলাকায় আভিজাত্য ও নিরাপত্তার নিশ্চয়তা। RAJUK অনুমোদিত প্রিমিয়াম ফ্ল্যাট এবং আধুনিক সব সুবিধা নিয়ে আজই আপনার স্বপ্নের ঠিকানা বুক করুন।" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "বসুন্ধরা লাক্সারি অ্যাপার্টমেন্ট - SolviX Agency" },
      { name: "twitter:description", content: "বসুন্ধরা আবাসিক এলাকায় আভিজাত্য ও নিরাপত্তার নিশ্চয়তা। RAJUK অনুমোদিত প্রিমিয়াম ফ্ল্যাট এবং আধুনিক সব সুবিধা নিয়ে আজই আপনার স্বপ্নের ঠিকানা বুক করুন।" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/df296590-69ef-4253-9bc3-73f9779cdedc/id-preview-66c0ab82--ed7d81db-7491-434d-b061-27138f86a6c2.lovable.app-1776649416453.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/df296590-69ef-4253-9bc3-73f9779cdedc/id-preview-66c0ab82--ed7d81db-7491-434d-b061-27138f86a6c2.lovable.app-1776649416453.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
