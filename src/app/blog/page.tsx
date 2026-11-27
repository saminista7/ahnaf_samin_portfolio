import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Blog | Ahnaf Samin",
  description: "Personal and professional writings by Ahnaf Samin.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#f7f5ee] text-[#0b0b0b]">
      <div className="container-width py-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#3b3a36] transition hover:text-[#ff38a4]">
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>

        <header className="mt-8">
          <p className="text-sm uppercase tracking-[0.2em] text-[#ff38a4]">Blog</p>
          <h1 className="mt-2 text-4xl font-bold">Blog Under Construction</h1>
          <p className="mt-3 max-w-2xl text-[#3b3a36]">
            I&apos;m currently rebuilding this section to better showcase long-form writing. Please check back soon.
          </p>
        </header>
      </div>
    </main>
  );
}
