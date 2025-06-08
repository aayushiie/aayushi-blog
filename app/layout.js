import "../style/globals.css";
import "../style/fonts.css";
import Footer from "./components/Footer";

export const metadata = {
  title: "aayushiie",
  description: "This is a blog about tech, art, and life.",
  keywords: ["aayushi", "aayushi blog", "tech blog", "art blog", "coding", "poetry"],
  authors: [{ name: "Aayushi Singh" }],
  metadataBase: new URL("https://aayushiie-blog.web.app"),
  openGraph: {
    title: "aayushiie",
    description: "A blog about tech, art, and the struggle of everything else.",
    url: "https://aayushiie-blog.web.app",
    siteName: "aayushiie",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="EwQijByi2aJXEDDsPLfXtoFig5XnWy4M1M1a6nh5g7A" />
      </head>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
