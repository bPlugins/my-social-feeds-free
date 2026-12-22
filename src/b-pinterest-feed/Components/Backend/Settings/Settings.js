import { InspectorControls } from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";


// Settings Components
import { tabController } from "../../../../../../bpl-tools/utils/functions";
import { generalStyleTabs } from "../../../utils/options";
import Style from './Style/Style';
import General from './General/General';
import MoreInPro from '../../../../utils/MoreInPro';

const Settings = ({ attributes, setAttributes, fetchPins, updateObject, clientId, allNames }) => {

  const getData = () => {
    fetchPins();
  }

  return (
    <>
      <InspectorControls>
        <TabPanel className="bPlTabPanel" activeClass="activeTab" tabs={generalStyleTabs} onSelect={tabController}>
          {(tab) => (
            <>
              {"general" === tab.name && (
                <>
                  <General allNames={allNames} attributes={attributes} clientId={clientId} updateObject={updateObject} getData={getData} setAttributes={setAttributes} />
                </>
              )}

              {"style" === tab.name && (
                <>
                  <Style attributes={attributes} updateObject={updateObject} />
                </>
              )}
            </>
          )}
        </TabPanel>

        <MoreInPro />
      </InspectorControls>
    </>
  );
};
export default Settings;
