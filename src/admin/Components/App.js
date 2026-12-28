
import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';
import Welcome from '../../../../bpl-tools/Admin/Welcome';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';

import Layout from './Layout';
import { demoInfo, pricingInfo, productInfo, welcomeInfo } from '../utils/data';
import Authorization from './pages/Authorization';
import AuthorizationSettings from './AuthorizationSettings';


const App = (props) => {
    const { adminUrl } = props;

    useEffect(() => {
        if (window.location.href.includes('isCloseModal')) {

            const data = getDataParamsFromUrl();
            if (data === 'lbb_auth_modal') {
                setTimeout(() => {
                    window.close();
                }, 1000);
            }
        }
    }, []);

    if (window.location.href.includes('isCloseModal')) {
        return <Authorization />
    }

    useEffect(() => {
        if (window.location.hash) return;

        const params = new URLSearchParams(window.location.search);
        const page = params.get('page');

        if (page === 'my-social-feeds-settings') {
            window.location.hash = '#/authorization-settings';
        } else {
            window.location.hash = '#/';
        }
    }, []);

    return <Router>
        <Routes>
            <Route path='/' element={<Layout {...props} />}>
                <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />
                <Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

                <Route path='authorization-settings' element={<AuthorizationSettings {...props} />} />
                <Route path='demos' element={<Demos {...props} demoInfo={demoInfo()} />} />
                {/* Plan data is bundled (productInfo): these pages make no request */}
                <Route path='pricing' element={<Pricing pricingInfo={pricingInfo()} options={{}} product={productInfo()} {...props} />} />
                <Route path='feature-comparison' element={<FeatureCompare plans={['free', 'pro']} product={productInfo()} ctaBanner={{ description: __('Get Pro for every feature, future updates and priority support, with a 14-day money-back guarantee.', 'my-social-feeds') }} {...props} />} />

                {/* Old links to #/settings open the Instagram and TikTok settings. */}
                <Route path='settings' element={<Navigate to='/authorization-settings' replace />} />
                <Route path='our-plugins' element={<OurPlugins {...props} />} />

                <Route path='*' element={<Navigate to='/welcome' replace />} />
            </Route>
        </Routes>
    </Router>;
};
export default App;

export function getDataParamsFromUrl() {

    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('isCloseModal');


    return dataParam ? dataParam : null;

}