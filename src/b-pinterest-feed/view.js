import { createRoot } from 'react-dom/client';
import { useState, useEffect } from 'react';
// import Style from './Components/Common/Style';
// import BlockName from './Components/Frontend/BlockName';

import './style.scss';
import Layout from './Components/Common/Layout';
import Style from './Components/Common/Style';
import { ajaxUrl, nonce } from '../utils/data';
import { ownId, parseAttributes } from '../utils/safe';
import { onReady } from '../utils/ready';

onReady(() => {
	const blockNameEls = document.querySelectorAll('.wp-block-bpf-b-pinterest-feed');

	blockNameEls.forEach(feedsEl => {
		const attributes = parseAttributes(feedsEl);
		if (!attributes?.accountInfo) {
			return;
		}

		createRoot(feedsEl).render(<>
			<RenderLayout attributes={attributes} id={ownId(feedsEl, 'msfbp-pinterest-feed')} />
		</>);

		feedsEl?.removeAttribute('data-attributes');
	});
});

const RenderLayout = ({ attributes, id }) => {
	const { accountInfo, boardSig = '' } = attributes;
	const { userName, boardName } = accountInfo;
	const [pins, setPins] = useState([]);
	const [status, setStatus] = useState();
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		setLoading(true);
		const fetchPins = async () => {
			try {
				const res = await fetch(`${ajaxUrl()}?${new URLSearchParams({ action: 'msfbp_pinterest_feed', userName: userName || '', boardName: boardName || '', sig: boardSig, nonce: nonce('pinterest') })}`);
				const response = await res.json();
				setPins(response.data?.data);
				setStatus(response.success ? response.data : 404); // Every error shows nothing to visitors.
			} catch {
				setStatus(404);
			} finally {
				setLoading(false);
			}
		}
		fetchPins();
	}, []);

	return <>
		<Style attributes={attributes} eleId={id} />
		<Layout isBackEnd={false} attributes={attributes} pins={pins} elId={id} status={status} loading={loading} />
	</>
}