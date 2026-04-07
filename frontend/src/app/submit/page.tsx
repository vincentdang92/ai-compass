import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import SubmitForm from "./SubmitForm";

export const metadata: Metadata = {
  title: "Gửi AI Tool mới",
  description: "Bạn biết một công cụ AI tuyệt vời? Hãy chia sẻ với cộng đồng AI Compass!",
};

export default function SubmitPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16 max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="font-heading font-extrabold text-4xl text-foreground mb-3">
            🚀 Submit AI Tool
          </h1>
          <p className="text-muted-foreground text-lg">
            Chia sẻ công cụ AI hữu ích với cộng đồng. Mọi tool sẽ được kiểm duyệt trước khi xuất hiện.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8">
          <SubmitForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
