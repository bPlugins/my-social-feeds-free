import { __ } from '@wordpress/i18n';
import { useEffect } from "react";
import Profile from './Profile/Profile';
import Default from './Layout/Default';
import { loadingIcon } from '../../utils/icons';
import { bindLightbox } from '../../../utils/lightbox';


// Authorization (the account fields) comes from the editor only, so the page's script does not load the editor's components.
const Layout = ({ attributes, pins, elId, status, loading, allNames, setAttributes, fetchPins, isBackEnd, Authorization }) => {
  const { elements, columns, fancyApps, accountInfo } = attributes;
  const { isProfile, isPins } = elements;
  const { left, middle, right } = fancyApps;
  const { infobar } = left;
  const { zoomIn, zoomOut } = middle;
  const { slideshow, thumbs, close } = right;

  // The saved fancyApps toggles, under Peekbox's button names.
  useEffect(() => bindLightbox(`bpinterest-dialog-${elId}`, {
    toolbar: {
      start: [infobar && 'counter'].filter(Boolean),
      center: [
        zoomIn && 'zoomIn',
        zoomOut && 'zoomOut',
      ].filter(Boolean),
      end: [
        slideshow && 'slideshow',
        thumbs && 'thumbnails',
        close && 'close',
      ].filter(Boolean),
    },
  }), [elId, JSON.stringify(fancyApps)]);

  if (loading) {
    return <div className='msfbp-loading-area'>{loadingIcon}</div>
  }

  const options = [
    { label: __('Select UserName', 'my-social-feeds'), value: '' },
    ...(Array.isArray(allNames) ? allNames : []),
  ];


  const onChangeAccount = (val) => {
    setAttributes({ accountInfo: { ...accountInfo, userName: val } });
  }

  const onChangeBoardName = (val) => {
    setAttributes({ accountInfo: { ...accountInfo, boardName: val } });
  }

  const getData = () => {
    fetchPins();
  }

  const authorizationProps = {
    "title": __("User Name And Board Name Required", "my-social-feeds"),
    "description": __("Please connect a Pinterest account to display the pins.", "my-social-feeds"),
    "button": __("Connect New Account", "my-social-feeds"),
    "bottomDes": __("🔒 Secure connection via Pinterest", "my-social-feeds"),
    "selectControlLabel": __("Choose Connected Account", "my-social-feeds")
  };

  const authorizationMeinProps = { options, onChangeAccount, onChangeBoardName, authorizationProps, attributes, setAttributes, blockType: "pinterest", getData };

  if (isBackEnd && Authorization && (status == 404 || status == 403)) {
    return <Authorization {...authorizationMeinProps} />
  } else if (status == 404 || status == 403) {
    return <span></span>
  }

  return <div className='msfbp-main-layout'>
    {isProfile && <Profile attributes={attributes} pins={pins} />}

    {isPins && <div className={`msfbp-layout msfbp-default msfbp-columns-${columns.desktop} msfbp-columns-tablet-${columns.tablet} msfbp-columns-mobile-${columns.mobile}`}>
      <Default pins={pins} elId={elId} />
    </div>}
  </div>
}
export default Layout;