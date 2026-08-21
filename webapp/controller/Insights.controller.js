sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (
    Controller,
    JSONModel
) {
    "use strict";

    return Controller.extend("demoproject1.controller.Insights", {

        onInit: function () {
            var oModel = new JSONModel({
                kpis: {
                    queries: "12,842",
                    successful: "11,562",
                    responseTime: "4.2 sec",
                    sources: "38,204"
                },
                dataSources: [
                    {
                        name: "Support Knowledge Base",
                        count: "5,231",
                        percent: 82
                    },
                    {
                        name: "Company Wiki",
                        count: "4,213",
                        percent: 66
                    },
                    {
                        name: "Support Tickets DB",
                        count: "3,842",
                        percent: 60
                    },
                    {
                        name: "Business Reports",
                        count: "2,043",
                        percent: 42
                    },
                    {
                        name: "Employee Portal",
                        count: "2,186",
                        percent: 36
                    }
                ],
                agentPerformance: [
                    {
                        agent: "General Assistant",
                        successRate: "92.1%",
                        avgTime: "3.2 sec"
                    },
                    {
                        agent: "IT Support Agent",
                        successRate: "91.3%",
                        avgTime: "4.7 sec"
                    },
                    {
                        agent: "Data Analyst",
                        successRate: "88.7%",
                        avgTime: "5.1 sec"
                    },
                    {
                        agent: "Document Analyst",
                        successRate: "90.4%",
                        avgTime: "3.8 sec"
                    },
                    {
                        agent: "Compliance Agent",
                        successRate: "93.2%",
                        avgTime: "3.6 sec"
                    }
                ],
                queriesChartHtml: this._createLineChart(),
                donutChartHtml: this._createDonutChart()
            });

            this.getView().setModel(oModel);
        },

        _createLineChart: function () {
            return `
                <div class="lineChartContainer">
                    <svg viewBox="0 0 540 200" class="lineChartSvg" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#2563eb" stop-opacity="0.15"/>
                                <stop offset="100%" stop-color="#2563eb" stop-opacity="0.0"/>
                            </linearGradient>
                        </defs>
                        <!-- Grid Lines -->
                        <line x1="40" y1="30" x2="520" y2="30" stroke="#f1f5f9" stroke-width="1"/>
                        <line x1="40" y1="75" x2="520" y2="75" stroke="#f1f5f9" stroke-width="1"/>
                        <line x1="40" y1="120" x2="520" y2="120" stroke="#f1f5f9" stroke-width="1"/>
                        <line x1="40" y1="165" x2="520" y2="165" stroke="#cbd5e1" stroke-width="1"/>

                        <!-- Y Axis Labels -->
                        <text x="10" y="34" font-size="10" fill="#94a3b8">150</text>
                        <text x="10" y="79" font-size="10" fill="#94a3b8">100</text>
                        <text x="15" y="124" font-size="10" fill="#94a3b8">50</text>
                        <text x="25" y="169" font-size="10" fill="#94a3b8">0</text>

                        <!-- Gradient Fill -->
                        <polygon points="40,165 40,140 70,120 100,145 130,125 160,150 190,110 220,135 250,120 280,140 310,115 340,130 370,80 400,105 430,90 460,100 490,75 520,40 520,165" fill="url(#chartGradient)"/>

                        <!-- Smooth Line -->
                        <polyline points="40,140 70,120 100,145 130,125 160,150 190,110 220,135 250,120 280,140 310,115 340,130 370,80 400,105 430,90 460,100 490,75 520,40" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

                        <!-- Data Point Dots -->
                        <circle cx="520" cy="40" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>

                        <!-- X Axis Dates -->
                        <text x="50" y="186" font-size="11" fill="#64748b">Apr 28</text>
                        <text x="160" y="186" font-size="11" fill="#64748b">May 5</text>
                        <text x="270" y="186" font-size="11" fill="#64748b">May 12</text>
                        <text x="380" y="186" font-size="11" fill="#64748b">May 19</text>
                        <text x="480" y="186" font-size="11" fill="#64748b">May 26</text>
                    </svg>
                </div>
            `;
        },

        _createDonutChart: function () {
            return `
                <div class="donutChartWrapper">
                    <svg viewBox="0 0 160 160" class="donutChartSvg">
                        <circle cx="80" cy="80" r="60" fill="transparent" stroke="#2563eb" stroke-width="24" stroke-dasharray="94 283" stroke-dashoffset="0"/>
                        <circle cx="80" cy="80" r="60" fill="transparent" stroke="#3b82f6" stroke-width="24" stroke-dasharray="94 283" stroke-dashoffset="-94"/>
                        <circle cx="80" cy="80" r="60" fill="transparent" stroke="#10b981" stroke-width="24" stroke-dasharray="38 283" stroke-dashoffset="-188"/>
                        <circle cx="80" cy="80" r="60" fill="transparent" stroke="#f59e0b" stroke-width="24" stroke-dasharray="45 283" stroke-dashoffset="-226"/>
                        <circle cx="80" cy="80" r="60" fill="transparent" stroke="#8b5cf6" stroke-width="24" stroke-dasharray="49 283" stroke-dashoffset="-271"/>
                    </svg>
                </div>
            `;
        },

        onPeriodChange: function (oEvent) {
            var sKey = oEvent.getSource().getSelectedKey();
            var oModel = this.getView().getModel();

            if (sKey === "7") {
                oModel.setProperty("/kpis/queries", "3,421");
                oModel.setProperty("/kpis/successful", "3,104");
                oModel.setProperty("/kpis/responseTime", "3.8 sec");
                oModel.setProperty("/kpis/sources", "10,241");
            } else if (sKey === "90") {
                oModel.setProperty("/kpis/queries", "38,920");
                oModel.setProperty("/kpis/successful", "35,812");
                oModel.setProperty("/kpis/responseTime", "4.4 sec");
                oModel.setProperty("/kpis/sources", "108,432");
            } else {
                oModel.setProperty("/kpis/queries", "12,842");
                oModel.setProperty("/kpis/successful", "11,562");
                oModel.setProperty("/kpis/responseTime", "4.2 sec");
                oModel.setProperty("/kpis/sources", "38,204");
            }
        },

        onAgentChange: function () {
            // Placeholder for agent filter
        },

        onClose: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Chat");
        }

    });
});