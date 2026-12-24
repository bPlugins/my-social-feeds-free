import LeftSideContent from './PopupContent/LeftSideContent';

const Popup = ({ index, elId, id }) => {
    return <div id={`msfbp-tiktok-dialog-content-${elId}${index}`} className={`msfbp-tiktok-popup msfbp-dialog-content-${elId}`} >
        <div className="msfbp-feed-pop-up-area" >
            <LeftSideContent id={id} />
        </div>
    </div>
}
export default Popup;
