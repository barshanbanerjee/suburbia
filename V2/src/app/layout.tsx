// import type { Metadata } from "next";
// import { Bowlby_One_SC, DM_Mono } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "react-hot-toast";
// import { SVGFilters } from "@/components/SVGFilters";
// import { createClient } from "@/prismicio";
// import { CartProvider } from "@/app/context/CartContext";
// import Header from "@/components/Header";

// const bowlby = Bowlby_One_SC({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-bowlby-sc",
//   weight: "400",
// });

// const dmMono = DM_Mono({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-dm-mono",
//   weight: "500",
// });

// export async function generateMetadata(): Promise<Metadata> {
//   const client = createClient();
  
//   let settings;
//   try {
//     settings = await client.getSingle("settings");
//   } catch {
//     console.warn("⚠️ No 'settings' document found in Prismic.");
//   }

//   return {
//     title: settings?.data?.site_title ?? "Default Site Title",
//     description: settings?.data?.meta_description ?? "Default site description",
//     openGraph: {
//       images: settings?.data?.fallback_og_image?.url
//         ? [settings.data.fallback_og_image.url]
//         : [],
//     },
//   };
// }

// export default async function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const client = createClient();

//   let settings;
//   try {
//     settings = await client.getSingle("settings");
//   } catch {
//     settings = null;
//   }

//   return (
//     <html lang="en">
//       <body
//         className={`${bowlby.variable} ${dmMono.variable} antialiased font-mono font-medium text-zinc-800`}
//       >
//         <CartProvider>
//           {/* ✅ Pass settings to Header safely */}
//           <Header settings={settings ?? { data: { navigation: [] } }} />

//           <main>{children}</main>

//           <SVGFilters />
//           <Toaster />
//         </CartProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next"; 
import { Bowlby_One_SC, DM_Mono } from "next/font/google";
 import "./globals.css"; 
 import { Toaster } from "react-hot-toast"; 
 import { SVGFilters } from "@/components/SVGFilters"; 
 import { createClient } from "@/prismicio"; 
 import { CartProvider } from "@/app/context/CartContext"; 
//  import Header from "@/components/Header";

 const bowlby = Bowlby_One_SC({ 
  subsets: ["latin"],
   display: "swap", 
   variable: "--font-bowlby-sc", 
   weight: "400", 
  });

  const dmMono = DM_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-mono",
  weight: "500",
});

export async function generateMetadata(): Promise<Metadata> { 
  const client = createClient(); 
  const settings = await client.getSingle("settings"); 

  return { 
    title: settings.data.site_title, 
    description: settings.data.meta_description, 
    openGraph: { images: settings.data.fallback_og_image.url ?? undefined, 

    }, 
  }; 
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
})
{ return (
  <html lang="en">
      <body
        className={`${bowlby.variable} ${dmMono.variable} antialiased font-mono font-medium text-zinc-800`}
      >
        <CartProvider>
        
          {/* <Header /> */}

          <main>{children}</main>

          <SVGFilters />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}



