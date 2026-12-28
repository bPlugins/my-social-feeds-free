import { useEffect, useState } from 'react';

import { fetchTransientData, fetchInstagramFeed } from '../utils/fetch';

const useInstagram = (attributes) => {
	const { accounts = [], accessToken, tokenId, tokenRef, cacheTime, cacheTimePeriod } = attributes;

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
				} else if (tokenRef || tokenId || accessToken?.[0]) {
					// On the page only tokenRef is there (render.php removes the token); the editor sends the token's id, or the token of a block saved before 1.0.11.
					const { user, userData } = await fetchInstagramFeed({ ref: tokenRef || '', id: tokenRef ? '' : (tokenId || ''), token: tokenRef || tokenId ? '' : accessToken[0], cacheTime, cacheTimePeriod });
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
	}, [accounts, accessToken, tokenId, tokenRef]);

	return { users, usersData, loading };
};
export default useInstagram;