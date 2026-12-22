import { createRoot } from 'react-dom';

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
