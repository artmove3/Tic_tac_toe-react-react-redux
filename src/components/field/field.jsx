import styles from './field.module.css';
import { useDispatch, useSelector } from 'react-redux';

export const Field = () => {
	// выдает warning
	// const { field, currentPlayer, isGameEnded, isDraw } = useSelector((state) => state);
	const field = useSelector((state) => state.field);
	const currentPlayer = useSelector((state) => state.currentPlayer);
	const isGameEnded = useSelector((state) => state.isGameEnded);
	const isDraw = useSelector((state) => state.isDraw);

	const dispatch = useDispatch();

	const WIN_PATTERNS = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	const onWinPatternsCompare = () => {
		dispatch({ type: 'END_GAME', payload: currentPlayer });
	};

	const onGameDraw = () => {
		dispatch({ type: 'END_GAME_DRAW' });
	};

	const onResetButtonClick = () => {
		dispatch({ type: 'RESTART_GAME' });
	};

	const defineWinner = () => {
		WIN_PATTERNS.forEach((winPattern) => {
			if (winPattern.every((item) => field[item] === currentPlayer))
				onWinPatternsCompare();
		});
		if (field.every((item) => !!item)) onGameDraw();
	};

	const fieldButtonHandle = (id) => {
		if (!field[id]) {
			dispatch({ type: 'SET_FIELD', payload: id });
			dispatch({ type: 'CHANGE_CURRENT_PLAYER' });
			defineWinner();
		}
	};

	return (
		<>
			<div className={styles.fieldContainer}>
				{field.map((el, i) => {
					return (
						<button
							className={styles.fieldButton}
							key={i}
							id={i}
							disabled={isGameEnded || isDraw}
							onClick={() => fieldButtonHandle(i)}
						>
							{el}
						</button>
					);
				})}

				<button className={styles.resetFieldButton} onClick={onResetButtonClick}>
					Начать заново
				</button>
			</div>
		</>
	);
};
