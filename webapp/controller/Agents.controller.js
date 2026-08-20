sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (
    Controller,
    MessageToast
) {
    "use strict";

    return Controller.extend("eaip.controller.Agents", {

        onInit: function () {
        },

        onCreateAgent: function () {

            MessageToast.show(
                "Create Agent"
            );

        }

    });

});