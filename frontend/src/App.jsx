import Navbar from "./components/navbar/Navbar";

export default function App() {
    return (
        <>
            <Navbar />
            <main className="min-h-[180vh] bg-neutral-100 p-6">
                <h1 className="text-3xl font-bold">Eyewear collection</h1>
            </main>
        </>
    );
}