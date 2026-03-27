import ActivitiesList from "@/components/ActivitiesList";

export default function Home() {
    return (
        <div className="min-h-screen py-10 px-4">
            <div className="max-w-2xl mx-auto">

                {/* Page header */}
                <div className="mb-8">
                    <h1
                        className="text-3xl font-normal text-[var(--activity-text-primary)] mb-1"
                        style={{ fontFamily: "Georgia, serif" }}
                    >
                        Arbeitseinsätze
                    </h1>
                    <div className="h-[2px] w-16 rounded-full"
                        style={{ background: "linear-gradient(to right, var(--activity-accent), var(--activity-accent-mid))" }}
                    />
                </div>

                <ActivitiesList />
            </div>
        </div>
    );
}