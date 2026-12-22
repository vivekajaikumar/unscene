import Navbar from "./components/navbar/Navbar";
import PortraitGallery from "./components/PortraitGallery";

export default function App() {
    return (
        <>
            <Navbar />
            <main className="min-h-[180vh] bg-neutral-100 p-6">
                <PortraitGallery />
            </main>
        </>
    );
}