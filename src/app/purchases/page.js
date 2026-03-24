"use client";
import { useState, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Purchases() {
  const { purchases, setPurchases, inventory, setInventory, expenses, setExpenses } = useAppContext();
  
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [date, setDate] = useState("");
  const [productDisplay, setProductDisplay] = useState("");
  const [qty, setQty] = useState("");
  const [cost, setCost] = useState("");
  const [autoUpdate, setAutoUpdate] = useState(true);

  const filteredPurchases = useMemo(() => {
     return purchases.filter(p => p.product.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [purchases, searchTerm]);

  const openNewModal = () => {
     setDate(new Date().toISOString().split('T')[0]);
     setProductDisplay("");
     setQty("");
     setCost("");
     setAutoUpdate(true);
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     const totalCost = parseFloat(qty) * parseFloat(cost);
     const formattedCost = `Rs ${parseFloat(cost).toLocaleString()}`;
     const formattedTotal = `Rs ${totalCost.toLocaleString()}`;

     const newPurchase = {
        id: `P-${Date.now()}`,
        date,
        product: productDisplay,
        qty: parseInt(qty, 10),
        cost: formattedCost,
        total: formattedTotal
     };

     setPurchases([newPurchase, ...purchases]);

     if (autoUpdate) {
        // Auto update inventory
        const existingItem = inventory.find(i => i.name.toLowerCase() === productDisplay.toLowerCase());
        if (existingItem) {
           const newQty = existingItem.qty + parseInt(qty, 10);
           let calculatedStatus = "Good";
           if (newQty === 0) calculatedStatus = "Out";
           else if (newQty <= existingItem.min) calculatedStatus = "Low";
           
           setInventory(inventory.map(i => i.id === existingItem.id ? { ...i, qty: newQty, status: calculatedStatus } : i));
        } else {
           // Create new inventory item
           const newItem = {
              id: `I-${Date.now()}-auto`,
              name: productDisplay,
              category: "Other",
              qty: parseInt(qty, 10),
              min: 2,
              status: "Good"
           };
           setInventory([...inventory, newItem]);
        }

        // Auto update expenses
        const newExpense = {
           id: `E-${Date.now()}-auto`,
           date,
           category: "Product",
           amount: formattedTotal,
           note: `Purchase: ${productDisplay} (${qty} units)`
        };
        setExpenses([newExpense, ...expenses]);
     }

     setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Purchase Log</h1>
            <p className="text-sm text-gray-500 mt-1">Log new stock purchases to auto-update inventory and expenses.</p>
         </div>
         <button onClick={openNewModal} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Purchase
         </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="p-4 border-b border-gray-200 bg-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Recent Restocks</h3>
            <input 
              type="text" 
              placeholder="Search product..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary font-normal outline-none w-64" 
            />
         </div>
         
         <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-gray-200 text-sm text-gray-500 uppercase">
               <tr>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Product</th>
                  <th className="p-4 font-medium">Qty Added</th>
                  <th className="p-4 font-medium">Unit Cost</th>
                  <th className="p-4 font-medium text-right">Total Paid</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {filteredPurchases.length > 0 ? filteredPurchases.map((purchase) => (
                  <tr key={purchase.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                     <td className="p-4 text-gray-600">{purchase.date}</td>
                     <td className="p-4 font-bold text-gray-900 group-hover:text-primary-hover">{purchase.product}</td>
                     <td className="p-4 font-medium text-green-600">+{purchase.qty}</td>
                     <td className="p-4 text-gray-600 text-sm">{purchase.cost}</td>
                     <td className="p-4 font-bold text-gray-900 text-right">{purchase.total}</td>
                  </tr>
               )) : (
                  <tr>
                     <td colSpan="5" className="p-8 text-center text-gray-500">No purchases found matching your search.</td>
                  </tr>
               )}
            </tbody>
         </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                 <h3 className="font-bold text-gray-900 text-lg">
                    Log New Purchase
                 </h3>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 bg-gray-200/50 hover:bg-gray-200 p-1.5 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Date</label>
                    <input type="text" value={date} onChange={e => setDate(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Product Name</label>
                    <input type="text" value={productDisplay} onChange={e => setProductDisplay(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Loreal Shampoo" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Quantity</label>
                       <input type="number" value={qty} onChange={e => setQty(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" min="1" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Unit Cost (Rs)</label>
                       <input type="number" value={cost} onChange={e => setCost(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" min="0" step="0.01" />
                    </div>
                 </div>
                 <div className="flex items-center pt-2">
                    <input 
                      type="checkbox" 
                      id="autoUpdate" 
                      checked={autoUpdate} 
                      onChange={e => setAutoUpdate(e.target.checked)}
                      className="w-4 h-4 text-primary rounded focus:ring-primary"
                    />
                    <label htmlFor="autoUpdate" className="ml-2 text-sm text-gray-700">Auto-update inventory & add to expenses</label>
                 </div>
                 <div className="pt-4 flex flex-col space-y-3">
                    <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-sm">
                       Save Purchase
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
