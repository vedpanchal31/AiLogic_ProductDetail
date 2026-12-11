import "./globals.css";
import ReduxProvider from "@/store/ReduxProvider";

export const metadata = {
  title: "Product App",
  description: "A simple product management app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-700 antialiased">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
