sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("emptesting.emptestingmodule.controller.View1", {
        onInit: function () {
            this.onLoadData();
        },
        onLoadData : async function(){
            var oModel = this.getOwnerComponent().getModel();
            // console.log(oModel);
            var oBindList = oModel.bindList("/testingempSet");
            var aContexts = await oBindList.requestContexts();
            // console.log(aContexts);
            var aData = aContexts.flatMap(function (oContext) {
                // return oContext.getObject();
                var oData =  oContext.getObject();
                return Array.isArray(oData) ? oData : [oData];
                
            });
            var oJSModel = new sap.ui.model.json.JSONModel(aData);
            this.getView().setModel(oJSModel, "oJSModel");
        }
    });
});