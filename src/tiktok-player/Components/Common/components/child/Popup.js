import LeftSideContent from './PopupContent/LeftSideContent';

const Popup = ({ index, elId, id }) => {
    return <div id={`ttp-dialog-content-${elId}${index}`} className={`msfbp-tiktok-popup ttp_modal_content dialog-content-${elId}`} >
        <div className="feedPopUpArea" >
            <LeftSideContent id={id} />
        </div>
    </div>
}
export default Popup;
