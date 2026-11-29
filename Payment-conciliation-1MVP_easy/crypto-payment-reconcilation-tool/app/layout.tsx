
import type { Metadata } from "next";
import Providers from "./provider";
import NavigationBar from "@/components/Navigation";
import { EasyTopScroll } from "@/components/Easyscrollprovider"
import UnAuthorize from "@/components/UnAuthorizeWrapper";
import Rainbowprovider from "@/components/Rainbow";
import { Rubik } from "next/font/google";
import "./globals.css";
import { Smoothscroller } from "@/components/Smoothscroller";
import { Modalprovider } from "@/components/Modalprovider";

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Paylume — Ethereum Payment Reconciliation",
  description:
    "Reconcile Ethereum payments with confidence. Paylume helps businesses track blockchain transactions, match payments, and maintain accurate financial records.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
   <html
     lang="en"
     suppressHydrationWarning
     className={`${rubik.variable} h-full antialiased`} // tailwind approach for "font-rubik",
   >
    <body className="h-full flex flex-col rounded-lg">
       <Providers>
        {/* <UnAuthorize> */}
         <Modalprovider/>
         <Smoothscroller/>
         <Rainbowprovider>
          <EasyTopScroll>
            <NavigationBar />
            <main className="mt-20">
              {children}
            </main>
          </EasyTopScroll>
         </Rainbowprovider>
        {/* </UnAuthorize> */}
       </Providers>
    </body>
   </html>
  );
}
