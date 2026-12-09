export default function WorksheetHeader({ title, emphasis, description, metric, value, unit, progress = 0 }) {
    return (
        <header className="worksheet-heading" data-enter>
            <div>
                <p className="kicker">M S Ramaiah Institute of Technology</p>
                <h1>{title} <em>{emphasis}</em></h1>
                <p className="intro">{description}</p>
            </div>
            <div className="readout">
                <div className="dial" aria-hidden="true">
                    {Array.from({ length: 31 }, (_, index) => (
                        <i key={index} style={{ '--tick': index, '--lit': index / 30 <= progress ? 'var(--accent)' : 'var(--tick-off)' }} />
                    ))}
                </div>
                <div className="reading">
                    <span className="kicker">{metric}</span>
                    <strong key={value}>{value} <small>{unit}</small></strong>
                </div>
            </div>
        </header>
    );
}
