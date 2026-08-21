sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "demoproject1/model/models"
], (UIComponent, JSONModel, models) => {
    "use strict";

    return UIComponent.extend("demoproject1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // create main JSON model from data.json
            const oModel = new JSONModel();
            oModel.loadData(sap.ui.require.toUrl("demoproject1/model/data.json"));
            this.setModel(oModel);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});