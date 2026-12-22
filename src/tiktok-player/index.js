import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { tiktok } from './utils/icons';

registerBlockType(metadata, {
	icon: tiktok,
	edit: Edit
});