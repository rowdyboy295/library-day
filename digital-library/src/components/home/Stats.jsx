import {
    BookOpen,
    Users,
    Layers3,
    Download,
} from "lucide-react";

const stats = [
    {
        icon: BookOpen,
        value: "120K+",
        label: "Books Available",
    },
    {
        icon: Users,
        value: "15K+",
        label: "Active Members",
    },
    {
        icon: Layers3,
        value: "350+",
        label: "Categories",
    },
    {
        icon: Download,
        value: "1M+",
        label: "Downloads",
    },
];

export default function Stats() {
    return (
        <section className="bg-slate-50 px-6 py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 lg:grid-cols-4">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
                        >

                            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                <Icon size={21} />
                            </div>

                            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                                {stat.value}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                {stat.label}
                            </p>

                        </div>
                    );
                })}

            </div>
        </section>
    );
}