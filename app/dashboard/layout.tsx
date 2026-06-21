import Sidebar from "@/components/dashboard/sidebar"
import Navbar from "@/components/dashboard/navbar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-[#070a13] text-white">
            <Sidebar />

            <div className="flex-1 flex flex-col min-h-screen">
                <Navbar />

                <main className="flex-1 p-8 lg:p-12">
                    {children}
                </main>
            </div>
        </div>
    )
}