sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (
    Controller,
    JSONModel,
    MessageToast
) {
    "use strict";

    return Controller.extend("demoproject1.controller.Workflows", {

        onInit: function () {
            var oModel = new JSONModel({
                query: "Why are customer complaints about Product X increasing this month, and what should we do about it?",
                time: "10:24 AM",
                totalTime: "12.0 sec",
                trace: [
                    {
                        step: "1",
                        title: "Intent Recognition",
                        description: "Identified intent: Business Analysis",
                        duration: "0.4 sec"
                    },
                    {
                        step: "2",
                        title: "Query Decomposition",
                        description: "Breakdown into 5 sub-queries",
                        duration: "0.8 sec"
                    },
                    {
                        step: "3",
                        title: "Source Selection",
                        description: "Selected relevant data sources",
                        duration: "0.6 sec"
                    },
                    {
                        step: "4",
                        title: "Retrieval",
                        description: "Retrieved 32 documents/chunks",
                        duration: "1.9 sec"
                    },
                    {
                        step: "5",
                        title: "Reasoning & Synthesis",
                        description: "LLM synthesis and analysis",
                        duration: "6.2 sec"
                    },
                    {
                        step: "6",
                        title: "Response Generation",
                        description: "Generated final response",
                        duration: "2.1 sec"
                    }
                ]
            });

            this.getView().setModel(oModel);
        },

        onTabSelect: function (oEvent) {
            var sKey = oEvent.getParameter("key");
            switch (sKey) {
                case "answer":
                    this._showAnswer();
                    break;
                case "sources":
                    this._showSources();
                    break;
                case "trace":
                    this._showTrace();
                    break;
                case "agents":
                    this._showAgentSteps();
                    break;
                case "metadata":
                    this._showMetadata();
                    break;
            }
        },

        _showAnswer: function () {
            MessageToast.show("Answer tab selected");
        },

        _showSources: function () {
            MessageToast.show("8 sources selected");
        },

        _showTrace: function () {
            MessageToast.show("Execution trace selected");
        },

        _showAgentSteps: function () {
            MessageToast.show("Agent steps selected");
        },

        _showMetadata: function () {
            MessageToast.show("Metadata selected");
        },

        onClose: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Chat");
        }

    });
});