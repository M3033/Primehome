import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer, NavbarComp } from "@/components";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prime Homes",
  description:
    "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
};

export default function RootLayout({
  children,
  title,
}: Readonly<{
  children: React.ReactNode;
  title?: string;
}>) {
  const pageTitle = title ? `${title} - ${metadata.title}` : metadata.title;
  return (
    <>
      <Head>
        <title>{`${pageTitle}`}</title>
        <meta
          property="og:image"
          content="https://i.pinimg.com/474x/9a/db/f5/9adbf518d294ead819e94788caf712f9.jpg"
        />
        <meta
          property="og:image:secure_url"
          content="https://i.pinimg.com/474x/9a/db/f5/9adbf518d294ead819e94788caf712f9.jpg"
        />
        <meta
          name="twitter:image"
          content="https://i.pinimg.com/474x/9a/db/f5/9adbf518d294ead819e94788caf712f9.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/assets/images/title-logo.png" />;
      </Head>
      <html lang="en">
        <body className={`inter.className ${"hidden lg:block"}`}>
          {children}
          <Footer />
        </body>
        <body className="lg:hidden flex items-center justify-center text-xl">
          This website is optimized for desktop viewing. Please use a desktop
          device to access the full content.
        </body>
      </html>
    </>
  );
}
