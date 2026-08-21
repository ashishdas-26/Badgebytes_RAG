sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("demoproject1.controller.Agents", {

        onInit: function () {
            // Initialization for Agents View
        },

        onNavBack: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Chat", {}, true);
        },

        onNavigateToDataSources: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("DataSources");
        },

        onCreateAgent: function () {
            MessageToast.show("Create Agent feature clicked.");
        },

        onTabSelect: function (oEvent) {
            const oButton = oEvent.getSource();
            const oParent = oButton.getParent();
            const aButtons = oParent.getItems();

            aButtons.forEach(function (oBtn) {
                oBtn.removeClass("activeAgentTab");
            });

            oButton.addClass("activeAgentTab");
            MessageToast.show("Selected: " + oButton.getText());
        }

    });
});
