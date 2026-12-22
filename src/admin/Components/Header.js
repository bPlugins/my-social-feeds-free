import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';

// Dashboard header: an "Our Plugins" link and a plain "Get Pro" button to the Pricing tab.
const Header = (props) => <HeaderBase {...props} buttons={<>
	{props.displayOurPlugins && <a className='linkButton' href='#our-plugins'>{__('Our Plugins', 'my-social-feeds')}</a>}

	<Button className='upgrade' href='#pricing'>{__('Get Pro', 'my-social-feeds')}</Button>
</>} />;
export default Header;
