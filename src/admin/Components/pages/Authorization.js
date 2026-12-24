import { __ } from '@wordpress/i18n';

const Authorization = () => {

    return <div className="msfbp-authorization">
        <div className="msfbp-header">
            <h2>{__('Authorization Success', 'my-social-feeds')}</h2>
        </div>
    </div>
}
export default Authorization;