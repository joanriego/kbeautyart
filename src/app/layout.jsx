import "./global.css";

export const metadata = {
  title: "Kristel Beauty Art | Nail Art and Lash Extensions in Qatar",
  description:
    "Discover beautiful nail artistry and professional eyelash extensions by Kristel in Qatar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
