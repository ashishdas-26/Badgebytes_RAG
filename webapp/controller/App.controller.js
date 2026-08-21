sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("demoproject1.controller.App", {

        onInit: function () {
            // Listen to route changes to update active menu item
            const oRouter = this.getOwnerComponent().getRouter();
            if (oRouter) {
                oRouter.attachRouteMatched(this._onRouteMatched, this);
            }
        },

        _onRouteMatched: function (oEvent) {
            const sRouteName = oEvent.getParameter("name");
            const oModel = this.getOwnerComponent().getModel();
            if (!oModel) {
                return;
            }

            const aNav = oModel.getProperty("/navigation");
            if (!aNav) {
                return;
            }

            aNav.forEach(function (item) {
                if (item.route === sRouteName || (sRouteName === "Chat" && (item.route === "Chat" || item.title === "Chat"))) {
                    item.activeClass = "eaipNavItemActive";
                } else {
                    item.activeClass = "";
                }
            });
            oModel.refresh(true);
        },

        onNavigationPress: function (oEvent) {
            const oItem = oEvent.getSource();
            const oContext = oItem.getBindingContext();
            if (!oContext) {
                return;
            }

            const sRoute = oContext.getProperty("route");
            const sTitle = oContext.getProperty("title");
            const oRouter = this.getOwnerComponent().getRouter();

            if (sRoute && (sRoute === "Chat" || sRoute === "Agents" || sRoute === "DataSources" || sRoute === "Insights" || sRoute === "Workflows")) {
                oRouter.navTo(sRoute);
            } else {
                MessageToast.show(sTitle + " page selected.");
            }
        },

        onNewChatPress: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            if (oRouter) {
                oRouter.navTo("Chat");
            }
            MessageToast.show("New chat started.");
        }

    });
});