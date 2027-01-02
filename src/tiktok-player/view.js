
import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

import './style.scss';
import Style from '../tiktok-player/Components/Common/Style';
import Feeds from '../tiktok-player/Components/Common/Feeds';
import { ownId, parseAttributes } from '../utils/safe';
import { onReady } from '../utils/ready';

// Player for Tiktok
onReady(() => {
	const allBlockDirectory = document.querySelectorAll('.wp-block-ttp-tiktok-player');

	allBlockDirectory.forEach(feedsEl => {
		const attributes = parseAttributes(feedsEl);
		if (!attributes) {
			return;
		}

		const id = ownId(feedsEl, 'msfbp-tiktok-feed');

		createRoot(feedsEl).render(<>
			<Style attributes={attributes} elId={id} />
			<Feeds attributes={attributes} elId={id} isBackend={false} react={{ useEffect, useState }} directory={feedsEl} />
		</>);

		feedsEl?.removeAttribute('data-attributes');
	});
});