type Props = {readonly count: number}

export function Compteur({setCount, count}: Props) {
    return (
        <>
            <button onClick={() => setCount(count++)}>+1</button>
            <button onClick={() => setCount(0)}>Réinitialiser</button>
        </>
    )
}