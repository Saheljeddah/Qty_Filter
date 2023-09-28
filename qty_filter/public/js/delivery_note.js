frappe.ui.form.on('Delivery Note',{
	onload_post_render:function(frm){
	    frm.set_query("item_code", "items", function (frm)  {
	        if(frm.set_warehouse){
				console.log(frm.warehouse)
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



