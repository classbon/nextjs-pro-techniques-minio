
import localFont from "next/font/local";
import "./globals.css";
import Header from "./_components/header/header";
import Sidebar from "./_components/sidebar/sidebar";
import BreadCrumb from "./_components/header/breadcrumb";
import Image from "next/image";
import Hero from '../../public/images/hero.jpg';

export const experimental_ppr = true;

const yekanbakh = localFont({
  src: [
    {
      path: "../../public/fonts/yekanbakh/YekanBakhFaNum-Light.woff2",
      weight: "200",
      style: "normal"
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakhFaNum-Regular.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakhFaNum-SemiBold.woff2",
      weight: "600",
      style: "normal"
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakhFaNum-Bold.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-yekanbakh"
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body
        className={`${yekanbakh.variable}  antialiased bg-body-bg`} style={{ fontFamily: 'var(--font-yekanbakh)' }}
      >
        <div className="max-w-[1328px] mx-auto mb-20">
          <Header />
          <div className="mt-5 ">
              {/* <Image placeholder="blur" src="https://temp-folder.s3.ir-tbz-sh1.arvanstorage.ir/hero.jpg" width={1330} height={407} className="rounded-lg" alt=""/> */}
              <Image  src="https://temp-folder.s3.ir-tbz-sh1.arvanstorage.ir/hero.jpg" width={1330} height={407} className="rounded-lg" alt=""/>
            </div>
          <BreadCrumb />
          <div className="grid grid-cols-[340px_1fr] mt-10 relative">
            <div className="">
              <Sidebar />
            </div>
            {children}
          </div>
        </div>
        <div className="animate-pulse"></div>
      </body>
    </html>
  );
}
