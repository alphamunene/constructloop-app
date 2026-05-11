import './globals.css';

export const metadata = {
  title: 'ConstructLoop - Circular Construction Economy',
  description: 'Buy and sell verified construction materials in Kenya',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
