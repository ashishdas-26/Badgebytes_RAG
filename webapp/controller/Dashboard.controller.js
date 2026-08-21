sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/mvc/XMLView"
], function (
    Controller,
    JSONModel,
    XMLView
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

            this._navigateToPage(sRoute);
        },


        _navigateToPage: function (sRoute) {

            switch (sRoute) {

                case "agents":

                    this._loadDetailPage(
                        "eaip.view.Agents",
                        "Agents"
                    );

                    break;

                case "chat":

                    this._loadDetailPage(
                        "eaip.view.Chat",
                        "Chat"
                    );

                    break;

                default:

                    console.warn(
                        "No page configured:",
                        sRoute
                    );
            }
        },


        _loadDetailPage: function (
            sViewName,
            sPageId
        ) {

            var oSplitApp =
                this.byId("splitApp");

            var oExistingPage =
                this.byId(sPageId);


            if (oExistingPage) {

                oSplitApp.toDetail(
                    oExistingPage.getId()
                );

                return;
            }


            XMLView.create({
                id: sPageId,
                viewName: sViewName
            }).then(function (oView) {

                oSplitApp.addDetailPage(
                    oView
                );

                oSplitApp.toDetail(
                    oView.getId()
                );

            }).catch(function (oError) {

                console.error(
                    "Unable to load:",
                    sViewName,
                    oError
                );

            });
        }

    });

});