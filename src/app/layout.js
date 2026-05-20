import "./globals.css";

export const metadata = {
  title: "Counter App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
