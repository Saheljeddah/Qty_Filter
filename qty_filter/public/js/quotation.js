frappe.ui.form.on('Quotation',{
	set_warehouse: function(frm) {
		let transaction_controller = new erpnext.TransactionController();
		transaction_controller.autofill_warehouse(frm.doc.items, "warehouse", frm.doc.set_warehouse);
	},
	onload_post_render:function(frm){
	    frm.set_query("item_code", "items", function (doc, cdt, cdn)  {
	        const row = locals[cdt][cdn]
	        
	        if(row.warehouse){
	            var filters ={'filters': [
	                ["Item", "is_sales_item", "=",1],
	                ["Item", "has_variants", "=",0]

	            ]}
                $.extend(filters, {"query":"qty_filter.utils.item_query"});
                filters["filters"].push(["Bin", "warehouse", "=", row.warehouse]);
	            return filters
	        }
	        else{
	            return {
	                    query: "erpnext.controllers.queries.item_query",
	                    filters: {'is_sales_item': 1, 'has_variants': 0}
	                }
	        }
	        
	    });
	},
	set_warehouse:function(frm){
	    frm.set_query("item_code", "items", function (doc, cdt, cdn)  {
	        const row = locals[cdt][cdn]
	        if(row.warehouse){
	            var filters ={'filters': [
	                ["Item", "is_sales_item", "=",1],
	                ["Item", "has_variants", "=",0]

	            ]}
                $.extend(filters, {"query":"qty_filter.utils.item_query"});
                filters["filters"].push(["Bin", "warehouse", "=", row.warehouse]);
	            return filters
	        }
	        else{
	            return {
	                    query: "erpnext.controllers.queries.item_query",
	                    filters: {'is_sales_item': 1, 'has_variants': 0}
	                }
	        }
	        
	    });
	},
});