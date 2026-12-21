import { useEffect, useState } from 'react';

import { fetchTransientData, fetchInstagramFeed } from '../utils/fetch';

const useInstagram = (attributes) => {
	const { accounts, accessToken, tokenRef, cacheTime, cacheTimePeriod } = attributes;

	const [users, setUsers] = useState([]);
	const [usersData, setUsersData] = useState({});
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const fetchData = async () => {
			try {
				setLoading(true);

				const data = await fetchTransientData();
				const { users = [], usersData = {} } = data;

				const fUsers = users.filter(u => accounts.some(a => a.user_id == parseInt(u.id)));
				const fUsersData = Object.fromEntries(
					Object.entries(usersData).filter(([key]) => fUsers.some(user => user.username === key))
				);

				if (fUsers?.length) {
					setUsers(fUsers);
					setUsersData(fUsersData);
				} else if (tokenRef || accessToken?.[0]) {
					// On the page only tokenRef is there (render.php removes the token); in the editor the token is sent.
					const { user, userData } = await fetchInstagramFeed({ ref: tokenRef || '', token: tokenRef ? '' : accessToken[0], cacheTime, cacheTimePeriod });
					setUsers(user ? [user] : []);
					setUsersData(userData || {});
				}
			} catch {
				setUsers([]);
				setUsersData({});
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, [accounts, accessToken, tokenRef]);

	return { users, usersData, loading };
};
export default useInstagram;