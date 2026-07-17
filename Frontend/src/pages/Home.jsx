import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import ChatDemo from "../components/ChatDemo";
import DashboardPreview from "../components/DashboardPreview";
import PlatformOverview from "../components/PlatformOverview";

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Stats />
            <Features />
            <HowItWorks />
            <ChatDemo />
            <DashboardPreview />
            <PlatformOverview />
        </>
    );
}