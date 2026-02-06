import MetricLogger from '@/components/MetricLogger';

export const metadata = {
    title: 'Registro de Métricas | FitTrack',
};

export default function MetricsPage() {
    return (
        <main style={{ padding: '3rem', maxWidth: '1000px' }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Registro Diario</h1>
            <MetricLogger />
        </main>
    );
}
