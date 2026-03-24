"use client";
import { useState, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Inventory() {
  const { inventory, setInventory } = useAppContext();
  
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Wash");
  const [qty, setQty] = useState(0);
  const [min, setMin] = useState(0);

  const filteredInventory = useMemo(() => {
     return inventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "All Status" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
     });
  }, [inventory, searchTerm, statusFilter]);

  const openNewModal = () => {
     setEditingItem(null);
     setName("");
     setCategory("Wash");
     setQty(0);
     setMin(2);
     setShowModal(true);
  };

  const openEditModal = (item) => {
     setEditingItem(item);
     setName(item.name);
     setCategory(item.category);
     setQty(item.qty);
     setMin(item.min);
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     
     let calculatedStatus = "Good";
     if (qty === 0) calculatedStatus = "Out";
     else if (qty <= min) calculatedStatus = "Low";

     const itemData = {
        id: editingItem ? editingItem.id : `I-${Date.now()}`,
        name,
        category,
        qty: parseInt(qty, 10),
        min: parseInt(min, 10),
        status: calculatedStatus
     };

     if (editingItem) {
        setInventory(inventory.map(item => item.id === editingItem.id ? itemData : item));
     } else {
        setInventory([...inventory, itemData]);
     }
     setShowModal(false);
  };

  const handleDelete = () => {
     if (editingItem && window.confirm("Delete this product from inventory?")) {
        setInventory(inventory.filter(item => item.id !== editingItem.id));
        setShowModal(false);
     }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-sm text-gray-500 mt-1">Track products, usage, and monitor stock levels.</p>
         </div>
         <button onClick={openNewModal} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Product
         </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-slate-50">
            <div className="flex space-x-2">
               <input 
                 type="text" 
                 placeholder="Search inventory..." 
                 value={searchTerm}
                 onChange={e => setSearchTerm(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary outline-none w-64" 
               />
               <select 
                 value={statusFilter}
                 onChange={e => setStatusFilter(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:ring-2 focus:ring-primary outline-none"
               >
                  <option>All Status</option>
                  <option>Good</option>
                  <option>Low</option>
                  <option>Out</option>
               </select>
            </div>
         </div>
         
         <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-gray-200 text-sm text-gray-500 uppercase">
               <tr>
                  <th className="p-4 font-medium">Product Name</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Stock Level</th>
                  <th className="p-4 font-medium">Min Qty</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {filteredInventory.length > 0 ? filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                     <td className="p-4 font-medium text-gray-900">{item.name}</td>
                     <td className="p-4 text-gray-600 text-sm">{item.category}</td>
                     <td className="p-4 font-bold text-gray-900">{item.qty} units</td>
                     <td className="p-4 text-gray-500 text-sm">{item.min}</td>
                     <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold
                           ${item.status === 'Good' ? 'bg-green-100 text-green-700' : 
                             item.status === 'Low' ? 'bg-yellow-100 text-yellow-700' : 
                             'bg-red-100 text-red-700'}`}>
                           {item.status}
                        </span>
                     </td>
                     <td className="p-4 text-right">
                        <button onClick={() => openEditModal(item)} className="text-primary hover:text-purple-800 font-medium text-sm mr-3 opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                     </td>
                  </tr>
               )) : (
                  <tr>
                     <td colSpan="6" className="p-8 text-center text-gray-500">No inventory products found matching your search.</td>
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
                    {editingItem ? 'Edit Product' : 'Add New Product'}
                 </h3>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 bg-gray-200/50 hover:bg-gray-200 p-1.5 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Product Name</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                       <option>Wash</option>
                       <option>Color</option>
                       <option>Nails</option>
                       <option>Face</option>
                       <option>Styling</option>
                       <option>Other</option>
                    </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Current Qty</label>
                       <input type="number" value={qty} onChange={e => setQty(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Minimum Qty</label>
                       <input type="number" value={min} onChange={e => setMin(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="Alert threshold" />
                    </div>
                 </div>
                 <div className="pt-4 flex flex-col space-y-3">
                    <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-sm">
                       {editingItem ? "Save Changes" : "Save Product"}
                    </button>
                    {editingItem && (
                       <button type="button" onClick={handleDelete} className="w-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-2.5 rounded-lg font-bold transition-colors">
                          Delete Product
                       </button>
                    )}
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
