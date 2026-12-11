import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | SADiQUE.",
    template: "%s | Admin Console",
  },
  description: "Private portfolio content management workspace for pmsadique.in.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#05070a] text-white antialiased selection:bg-[#007bff]/30 selection:text-white">
      {children}
    </div>
  );
}
