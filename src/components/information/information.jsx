import { useSelector } from 'react-redux';

export const Information = () => {
	const info = useSelector((state) => state.info);

	return <div>{info}</div>;
};
