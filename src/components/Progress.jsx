export default function Progress({
	index,
	numOfQuestions,
	points,
	maxPossiblPoints,
	answer,
}) {
	return (
		<header className="progress">
			<progress max={numOfQuestions} value={index + Number(answer !== null)} />
			<p>
				Question <strong>{index + 1}</strong> / {numOfQuestions}
			</p>
			<p>
				<strong>{points}</strong> / {maxPossiblPoints}
			</p>
		</header>
	);
}
