import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { OpenSource } from "@/components/OpenSource";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Sidebar } from "@/components/Sidebar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Tech } from "@/components/Tech";
import { Testimonials } from "@/components/Testimonials";
import { UserAside } from "@/components/UserAside";
import { Work } from "@/components/Work";
import { WorkProvider } from "@/components/WorkContext";
import { isJobMode } from "@/lib/mode";

export default function Page() {
  return (
    <main className="app-bg min-h-screen">
      <SmoothScroll />
      <WorkProvider>
        <Sidebar />
        <UserAside />

        <div className="px-5 sm:px-8 lg:ml-[27rem] lg:mr-[6rem] xl:ml-[34rem] xl:mr-[9rem] 2xl:ml-[40rem]">
          <div className="mx-auto max-w-[1000px] pb-28 lg:mx-0 lg:pb-12">
            <Intro />
            <About />
            {isJobMode ? (
              <>
                <Experience />
                <Tech />
                <Work />
                <OpenSource />
              </>
            ) : (
              <>
                <Work />
                <Testimonials />
                <Services />
                <Process />
                <Tech />
                <Experience />
                <OpenSource />
              </>
            )}
            <Contact />
            <Footer />
          </div>
        </div>
      </WorkProvider>
    </main>
  );
}
