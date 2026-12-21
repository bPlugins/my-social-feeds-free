import { createRoot } from 'react-dom';

import DealPage from '../../../bpl-tools/Admin/DealPage';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo, dealPageInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
    const el = document.getElementById(id);
    if (!el) {
        return;
    }

    let info = {};
    try {
        info = JSON.parse(el.dataset.info || '{}');
    } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('My Social Feeds: Invalid data JSON', e);
    }

    createRoot(el).render(render(info));

    el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
    mount('msfbpDashboard', info => <App {...dashboardInfo(info)} />);

    mount('msfbpDeal', info => <DealPage {...dealPageInfo(info)} />);
});
