sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("demoproject1.controller.Chat", {

        onInit: function () {
            // Create JSON model
            const oModel = new JSONModel();

            // Load JSON data from model/data.json
            oModel.loadData(
                sap.ui.require.toUrl("demoproject1/model/data.json")
            );

            // Set model to the view
            this.getView().setModel(oModel);
        },

        onSelectConversation: function (oEvent) {
            const oSelectedItem = oEvent.getSource();
            const oContext = oSelectedItem.getBindingContext();
            if (!oContext) {
                return;
            }

            const sPath = oContext.getPath();
            const oModel = this.getView().getModel();
            const aConversations = oModel.getProperty("/recentConversations");

            aConversations.forEach(function (oConv, iIndex) {
                const sConvPath = "/recentConversations/" + iIndex;
                oModel.setProperty(sConvPath + "/selected", sConvPath === sPath);
            });
        },

        onSendMessage: function () {
            const oInput = this.byId("chatInput");
            if (!oInput) {
                return;
            }

            const sValue = oInput.getValue().trim();
            if (!sValue) {
                return;
            }

            const oModel = this.getView().getModel();
            oModel.setProperty("/chat/question", sValue);
            
            // Format current time
            const oDate = new Date();
            const sTime = oDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            oModel.setProperty("/chat/time", sTime);

            // Clear input
            oInput.setValue("");

            MessageToast.show("Question updated!");
        },

        onEvidencePress: function (oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            if (oContext) {
                const sTitle = oContext.getProperty("title");
                MessageToast.show("Opening details for: " + sTitle);
            }
        },

        onSourcePress: function (oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            if (oContext) {
                const sTitle = oContext.getProperty("title");
                MessageToast.show("Opening source: " + sTitle);
            }
        },

        onViewAllConversations: function () {
            MessageToast.show("View all conversations clicked.");
        },

        onViewAllSources: function () {
            this.onNavigateToDataSources();
        },

        onNavigateToDataSources: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("DataSources");
        },

        onNavigateToAgents: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Agents");
        }

    });
});