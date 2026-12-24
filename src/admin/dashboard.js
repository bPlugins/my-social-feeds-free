import { createRoot } from 'react-dom';
// Registers the core store: the Our Plugins tab reads the installed plugins from it, and WordPress 6.5 does not load it by itself.
import '@wordpress/core-data';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
    const el = document.getElementById(id);
    if (!el) {
        return;
    }

    let info = {};
    try {
        info = JSON.parse(el.dataset.info || '{}');
    } catch {
        // Invalid data: the dashboard opens with its defaults.
    }

    createRoot(el).render(render(info));

    el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
    mount('msfbpDashboard', info => <App {...dashboardInfo(info)} />);
});
