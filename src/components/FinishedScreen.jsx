export default function FinishedScreen({ points, maxPossiblPoints, dispatch }) {
	const percentage = (points / maxPossiblPoints) * 100;
	return (
		<div>
			<p className="result">
				You scored <strong>{points}</strong> out of {maxPossiblPoints}{' '}
				{Math.ceil(percentage)}%
			</p>
			<button
				className="btn btn-ui"
				onClick={() => dispatch({ type: 'restart' })}
			>
				Restart Quiz
			</button>
		</div>
	);
}
