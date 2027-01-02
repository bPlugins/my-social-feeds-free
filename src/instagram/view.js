import { useState } from 'react';
import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import Feeds from './Feeds';
import { ownId, parseAttributes } from '../utils/safe';
import { onReady } from '../utils/ready';

// All Instagram Feed
onReady(() => {
	const ifbEls = document.querySelectorAll('.wp-block-bpifb-my-social-feeds');
	ifbEls.forEach(ifbEl => {
		const attributes = parseAttributes(ifbEl);
		if (!attributes) {
			return;
		}
		// Style selects #msfbp-instagram-<cId>.
		const cId = ownId(ifbEl, 'msfbp-instagram-feed').replace('msfbp-instagram-', '');

		createRoot(ifbEl).render(<>
			<Style attributes={attributes} clientId={cId} />

			<RenderGallery attributes={attributes} />
		</>);

		ifbEl?.removeAttribute('data-attributes');
	});
});


const RenderGallery = ({ attributes }) => {
	const [pageNumber, setPageNumber] = useState(1);

	return <Feeds attributes={attributes} pageNumber={pageNumber} setPageNumber={setPageNumber} />;
}