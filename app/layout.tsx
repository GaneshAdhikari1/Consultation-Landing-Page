import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://digital-ganesh-consultation.rajashrim34.chatgpt.site"),
  title: "Free Digital Marketing Consultation | Digital Ganesh",
  description:
    "Book a free 1-hour one-to-one call and get a customized digital marketing plan for your business in PDF format.",
  openGraph: {
    title: "Free Digital Marketing Consultation | Digital Ganesh",
    description:
      "Book a free 1-hour one-to-one call and get a customized digital marketing plan for your business.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Digital Ganesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Digital Marketing Consultation | Digital Ganesh",
    description:
      "Book a free 1-hour one-to-one call and get a customized digital marketing plan for your business.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        {children}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2084485572509075');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* The Meta Pixel fallback must remain a plain image when JavaScript is disabled. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2084485572509075&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
