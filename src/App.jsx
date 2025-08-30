import styles from './App.module.css';
import { Field } from './components/field/field';
import { Information } from './components/information/information';

function App() {
	return (
		<div className={styles.app}>
			<Information />
			<Field />
		</div>
	);
}

export default App;
