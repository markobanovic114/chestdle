import "./Sideboard.css";

type SideboardProps = {
    coins?: number;
    steps: number;
    score?: number;
};

export default function Sideboard({ coins = 0, steps, score = steps }: SideboardProps) {
    return (
        <aside className="sideboard" aria-label="Podatci o igri">
            <h2 className="sideboard-title">Podatci o igri</h2>
            <dl className="sideboard-stats">
                <div className="sideboard-stat">
                    <dt>Novčići</dt>
                    <dd>{coins}</dd>
                </div>
                <div className="sideboard-stat">
                    <dt>Koraci</dt>
                    <dd>{steps}</dd>
                </div>
                <div className="sideboard-stat">
                    <dt>Rezultat</dt>
                    <dd>{score}</dd>
                </div>
            </dl>
        </aside>
    );
}
