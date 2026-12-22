import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Welcome/style.scss';
import OverviewBase from '../../../../bpl-tools/Admin/Welcome/Overview/Base';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';

// Welcome page: the overview with the Free Plan badge and a plain link to the Pricing tab, getting started, the changelog and the help cards.
const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<OverviewBase
				{...props}
				planBadge={<span className='planBadge isFree'>{__('Free Plan', 'my-social-feeds')}</span>}
				upgradeLink={<a className='ghostBtn' href='#pricing'>{__('Get Pro', 'my-social-feeds')}</a>}
			/>

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<Info {...props} />
		</div>
	</div>;
};
export default Welcome;
