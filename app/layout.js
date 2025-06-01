import "../style/globals.css";
import "../style/fonts.css"
import Footer from "./components/Footer";

export const metadata = {
  title: "aayushiie",
  description: "This is a blog about tech, art, and life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}

