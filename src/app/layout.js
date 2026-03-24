import "./globals.css";
import { AppProvider } from "../context/AppContext";
import { AuthWrapper } from "../components/AuthWrapper";

export const metadata = {
  title: "SalonFlow",
  description: "Salon Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex">
         <AppProvider>
            <AuthWrapper>
               {children}
            </AuthWrapper>
         </AppProvider>
      </body>
    </html>
  );
}
