import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MainContainer } from "@/components/layout/MainContainer";
import { CheckerWorkspace } from "@/components/CheckerWorkspace";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Header />
      <MainContainer>
        <CheckerWorkspace />
      </MainContainer>
      <Footer />
    </div>
  );
}
