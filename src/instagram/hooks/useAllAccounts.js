import { useEffect, useState } from 'react';

import { fetchTransientData } from '../utils/fetch';

// Accounts saved by the older Instagram Feed Block plugin (its option ifbData), read from the same server answer the feed
// uses (msfbp_instagram_legacy_feed): their ids and account type only. Empty on sites without that plugin's accounts.
const useAllAccounts = () => {
	const [allAccounts, setAllAccounts] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let active = true;

		fetchTransientData().then(data => {
			if (!active) return;

			const users = Array.isArray(data?.users) ? data.users : [];
			setAllAccounts(users.map(user => ({ user_id: user?.id, connectType: user?.connectType || 'personal' })));
			setLoading(false);
		});

		return () => {
			active = false;
		};
	}, []);

	return { allAccounts, loading };
};
export default useAllAccounts;
