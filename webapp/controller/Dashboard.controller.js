sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (
    Controller,
    JSONModel
) {
    "use strict";

    return Controller.extend("eaip.controller.Dashboard", {

        onInit: function () {

            var oSidebarModel = new JSONModel();

            oSidebarModel.loadData(
                sap.ui.require.toUrl(
                    "eaip/model/sidebar.json"
                )
            );

            this.getView().setModel(
                oSidebarModel,
                "sidebar"
            );
        },

        onNavigationPress: function (oEvent) {

            var oItem = oEvent.getSource();

            var oContext =
                oItem.getBindingContext("sidebar");

            if (!oContext) {
                return;
            }

            var sRoute =
                oContext.getProperty("route");

            console.log("Selected:", sRoute);

            this.getOwnerComponent()
                .getRouter()
                .navTo(sRoute);
        }

    });

});