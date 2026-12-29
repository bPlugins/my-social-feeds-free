import { __ } from '@wordpress/i18n';
import { SelectControl, TextControl, Button } from '@wordpress/components';
import { Label } from '../../../bpl-tools/Components';
import { adminUrl } from '../utils/data';

const Authorization = ({ authorizationProps, options, onChangeAccount, onChangeBoardName, blockType, getData, attributes }) => {
    const redirect = adminUrl('edit.php?post_type=msfbp&page=my-social-feeds-settings#/authorization-settings');
    const { accountInfo } = attributes;
    const { userName, boardName } = accountInfo || {};

    return (
        <div className="msfbp-un-author">
            <h2>{authorizationProps.title}</h2>
            <p>{authorizationProps.description}</p>
            <div className="msfbp-choose-token">
                {
                    blockType !== "pinterest" && <>
                        <Label className="msfbp-token-label"> {authorizationProps.selectControlLabel} </Label>
                        <SelectControl value={blockType === "pinterest" ? userName : ''} options={options} onChange={(value) => onChangeAccount(value)} />
                    </>
                }
            </div>

            {blockType === "pinterest" && (
                <>
                    <div className='msfbp-choose-token msfbp-input-row'>
                        <Label className="msfbp-token-label">{__('User Name', 'my-social-feeds')}</Label>
                        <TextControl className="msfbp-text-control" value={blockType === "pinterest" ? userName : ''} placeholder={__('Enter Your UserName', 'my-social-feeds')} onChange={(value) => onChangeAccount(value)} />
                    </div>

                    <div className="msfbp-choose-token msfbp-input-row">
                        <Label className="msfbp-token-label">{__('Board Name', 'my-social-feeds')}</Label>
                        <TextControl className="msfbp-text-control" value={boardName} placeholder={__('Enter Your BoardName', 'my-social-feeds')} onChange={(val) => onChangeBoardName(val)} />
                    </div>

                    <Button className="msfbp-fetch-btn" onClick={getData}>
                        {__('Fetch', 'my-social-feeds')}
                    </Button>
                </>
            )}
            <a href={redirect} target="_blank" rel="noreferrer">{authorizationProps.button}</a>
        </div>
    );
};
export default Authorization;
