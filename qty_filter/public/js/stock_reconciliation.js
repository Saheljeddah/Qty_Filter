frappe.ui.form.on('Stock Reconciliation',{
	source_warehouse: function(frm) {
		let transaction_controller = new erpnext.TransactionController();
		transaction_controller.autofill_warehouse(frm.doc.items, "warehouse", frm.doc.source_warehouse);
	},
	
});