import "./globals.css";

export const metadata = {
  title: "Pokédex",
  description: "Mon application Pokédex avec Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
