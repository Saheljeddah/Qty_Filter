frappe.ui.form.on('Sales Invoice',{
	onload_post_render:function(frm){
	    frm.set_query("item_code", "items", function (frm)  {
	        if(frm.warehouse){
	            var filters ={'filters': [
	                ["Item", "is_sales_item", "=",1],
	                ["Item", "has_variants", "=",0]

	            ]}
                $.extend(filters, {"query":"qty_filter.utils.item_query"});
                filters["filters"].push(["Bin", "warehouse", "=", frm.set_warehouse]);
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
	    frm.set_query("item_code", "items", function (frm)  {
			console.log(frm.set_warehouse)
	        if(frm.set_warehouse){
	            var filters ={'filters': [
	                ["Item", "is_sales_item", "=",1],
	                ["Item", "has_variants", "=",0]

	            ]}
                $.extend(filters, {"query":"qty_filter.utils.item_query"});
                filters["filters"].push(["Bin", "warehouse", "=", frm.set_warehouse]);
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


frappe.ui.form.on('Sales Invoice Item',{
	items_add(frm,cdt,cdn){
		var row = locals[cdt][cdn]
		if (row.item_code && row.warehouse){
			frappe.db.get_value('Bin',{"warehouse":row.warehouse,"item_code":row.item_code},
			'actual_qty',function(data){
				frappe.model.set_value(cdt,cdn,'actual_qty',data.actual_qty)
			})
			frm.refresh_field('items')
		}
	}
});



