import { useState } from "react";

export default function ElectionResults() {
    const [showMessage, setShowMessage] = useState(false);

    const candidates = [
        {
            name: "Sr. Xavier Gómez",
            percentage: 26.8,
            image: "/gomez.png",
            color: "#EAB308",
        },
        {
            name: "Sr. Geovanny Cubillo",
            percentage: 23.4,
            image: "/Cubillo.png",
            color: "#16A34A",
        },
        {
            name: "Eco. Evelyn Castro, Mgtr.",
            percentage: 17.2,
            image: "/1.png",
            color: "#2563EB",
        },
        {
            name: "Ing. Esther Holguín",
            percentage: 11.1,
            image: "/esther.png",
            color: "#DC2626",
        },
         {
            name: "Ing. Gabriela Ponce, Mgtr.",
            percentage: 7.5,
            image: "/gabriela.png",
            color: "#EA580C",
        },
        {
            name: "Mgtr. Nery Jaramillo Toapanta",
            percentage: 6.0,
            image: "/nery.png",
            color: "#9333EA",
        },
       
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-green-50">

            {/* Header */}
            <header className="bg-gradient-to-r from-yellow-400 via-white to-green-600 shadow-lg">
                <div className="max-w-7xl mx-auto px-6 py-5">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Observatorio Electoral Pedro Carbo
                    </h1>

                    <p className="text-slate-700">
                        Plataforma de Estudios de Opinión Ciudadana
                    </p>

                </div>
            </header>

            {/* Banner */}
            <div className="bg-green-700 text-white text-center py-3 font-medium">
                Estudio de Opinión Ciudadana • Elecciones Cantonales • Pedro Carbo
            </div>

            <main className="max-w-7xl mx-auto p-6">
                <div className="grid grid-cols-12 gap-6">

                    {/* Sidebar */}
                    <aside className="col-span-12 lg:col-span-3 bg-white rounded-2xl shadow-lg p-5">

                        <div className="flex flex-col items-center mb-6">

                            <img
                                src="/PEDRO-CARBO-3.webp"
                                alt="Escudo Pedro Carbo"
                                className="w-32 h-auto"
                            />

                            <h2 className="mt-3 text-xl font-bold text-green-700">
                                Cantón Pedro Carbo
                            </h2>

                        </div>

                        <h3 className="font-semibold text-lg mb-4">
                            Consulta Electoral
                        </h3>

                        <label className="block mb-2 text-sm font-medium">
                            Cantón
                        </label>

                        <select className="w-full border rounded-lg p-3">
                            <option>Pedro Carbo</option>
                        </select>

                        <button className="mt-4 w-full bg-yellow-500 text-white py-3 rounded-lg font-semibold hover:bg-yellow-600 transition">
                            Consultar
                        </button>

                        <button
                            onClick={() => setShowMessage(true)}
                            className="mt-3 w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
                        >
                            Votar
                        </button>

                        {showMessage && (
                            <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
                                El período de participación ciudadana ha finalizado. Gracias por su interés.
                            </div>
                        )}

                    </aside>

                    {/* Resultados */}
                    <section className="col-span-12 lg:col-span-9 bg-white rounded-2xl shadow-lg p-6">

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

                            <div>
                                <h2 className="text-3xl font-bold text-slate-800">
                                    Intención de voto para Alcaldía de Pedro Carbo
                                </h2>

                                <p className="text-slate-500 mt-2">
                                    Actualizado: 29 de mayo de 2026 • 18:30
                                </p>
                            </div>

                        </div>

                        <div className="space-y-6">

                            {candidates.map((candidate) => (
                                <div key={candidate.name}>

                                    <div className="flex items-center justify-between mb-2">

                                        <div className="flex items-center gap-3">

                                            <img
                                                src={candidate.image}
                                                alt={candidate.name}
                                                className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
                                            />

                                            <span className="font-medium text-slate-700">
                                                {candidate.name}
                                            </span>

                                        </div>

                                        <span className="font-bold text-lg">
                                            {candidate.percentage}%
                                        </span>

                                    </div>

                                    <div className="h-7 bg-slate-200 rounded-full overflow-hidden">

                                        <div
                                            className="h-full rounded-full transition-all duration-1000"
                                            style={{
                                                width: `${candidate.percentage}%`,
                                                backgroundColor: candidate.color,
                                            }}
                                        />

                                    </div>

                                </div>
                            ))}

                        </div>

                        {/* Indecisos */}
                        <div className="mt-8 border-t pt-6">

                            <h3 className="font-bold text-lg mb-4">
                                Otros Resultados
                            </h3>

                            <div className="flex justify-between py-2">
                                <span>Indecisos</span>
                                <span className="font-semibold">5.0%</span>
                            </div>

                            <div className="flex justify-between py-2">
                                <span>Voto Blanco / Nulo</span>
                                <span className="font-semibold">3.0%</span>
                            </div>

                        </div>

                        {/* Footer Profesional */}
                        <footer className="mt-10 border-t pt-6 text-sm text-slate-600">

                            <div className="grid md:grid-cols-2 gap-8">

                                <div>
                                    <h3 className="font-semibold text-slate-800 mb-3">
                                        Ficha Técnica
                                    </h3>

                                    <p>Universo: Ciudadanos habilitados para votar.</p>
                                    <p>Muestra efectiva: 1.850 entrevistas.</p>
                                    <p>Margen de error: ±2.8%.</p>
                                    <p>Nivel de confianza: 95%.</p>
                                    <p>Fecha de levantamiento: 20 al 27 de Mayo de 2026.</p>
                                    <p>Modalidad: Encuesta presencial y digital.</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-800 mb-3">
                                        Aviso Metodológico
                                    </h3>

                                    <p>
                                        Los resultados mostrados corresponden a una
                                        medición estadística de opinión ciudadana.
                                    </p>

                                    <p className="mt-2">
                                        Los datos no constituyen resultados oficiales
                                        de ningún proceso electoral.
                                    </p>

                                    <p className="mt-2">
                                        Los porcentajes pueden variar dentro del margen
                                        de error propio del estudio.
                                    </p>
                                </div>

                            </div>

                            <div className="mt-8 pt-4 border-t text-center text-slate-500">
                                © 2026 Observatorio Electoral Pedro Carbo • Todos los derechos reservados.
                            </div>

                        </footer>

                    </section>

                </div>
            </main>
        </div>
    );
}
