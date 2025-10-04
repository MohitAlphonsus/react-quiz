import reactLogo from '../assets/ReactLogo.png';

export default function Header() {
	return (
		<header className="app-header">
			<img src={reactLogo} alt="React logo" />
			<h1>The React Quiz</h1>
		</header>
	);
}
