sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], function (Controller, Filter, FilterOperator, MessageToast) {
    "use strict";

    return Controller.extend("demoproject1.controller.DataSources", {

        onInit: function () {
            this._sSelectedCategory = "All Sources";
            this._sStatusFilter = "All";
            this._sSearchQuery = "";
        },

        onNavBack: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Chat", {}, true);
        },

        onAddDataSource: function () {
            MessageToast.show("Add Data Source dialog opened.");
        },

        onCategorySelect: function (oEvent) {
            const oButton = oEvent.getSource();
            const sCategory = oButton.getText();
            this._sSelectedCategory = sCategory;

            // Highlight active tab visually
            const oParentBox = oButton.getParent();
            const aButtons = oParentBox.getItems();
            aButtons.forEach(function (oBtn) {
                oBtn.removeClass("dsTabActive");
            });
            oButton.addClass("dsTabActive");

            this._applyFilters();
        },

        onSearchSources: function (oEvent) {
            this._sSearchQuery = oEvent.getParameter("newValue") || "";
            this._applyFilters();
        },

        onStatusFilterChange: function (oEvent) {
            const oSelectedItem = oEvent.getParameter("selectedItem");
            this._sStatusFilter = oSelectedItem ? oSelectedItem.getKey() : "All";
            this._applyFilters();
        },

        onRowActionPress: function (oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            if (oContext) {
                const sName = oContext.getProperty("name");
                MessageToast.show("Actions for: " + sName);
            }
        },

        _applyFilters: function () {
            const aFilters = [];

            // Category filter
            if (this._sSelectedCategory && this._sSelectedCategory !== "All Sources") {
                aFilters.push(new Filter("category", FilterOperator.EQ, this._sSelectedCategory));
            }

            // Status filter
            if (this._sStatusFilter && this._sStatusFilter !== "All") {
                aFilters.push(new Filter("status", FilterOperator.EQ, this._sStatusFilter));
            }

            // Search filter
            if (this._sSearchQuery) {
                const oSearchFilter = new Filter({
                    filters: [
                        new Filter("name", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("subtitle", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("type", FilterOperator.Contains, this._sSearchQuery)
                    ],
                    and: false
                });
                aFilters.push(oSearchFilter);
            }

            const oTable = this.byId("dataSourcesTable");
            if (oTable) {
                const oBinding = oTable.getBinding("items");
                if (oBinding) {
                    oBinding.filter(aFilters);
                }
            }
        }

    });
});
