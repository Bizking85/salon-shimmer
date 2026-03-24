"use client";
import { useState, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Expenses() {
  const { expenses, setExpenses } = useAppContext();
  
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  // Form State
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Product");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const filteredExpenses = useMemo(() => {
     return expenses.filter(exp => {
        const matchesSearch = exp.note.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === "All Categories" || exp.category === categoryFilter;
        return matchesSearch && matchesCategory;
     });
  }, [expenses, searchTerm, categoryFilter]);

  // Calculations for stats
  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount.replace(/[^0-9.-]+/g,"")), 0);
  const highestCategoryObj = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount.replace(/[^0-9.-]+/g,""));
      return acc;
  }, {});
  const highestCategory = Object.keys(highestCategoryObj).length > 0 ? Object.keys(highestCategoryObj).reduce((a, b) => highestCategoryObj[a] > highestCategoryObj[b] ? a : b) : "N/A";

  const openNewModal = () => {
     setEditingExpense(null);
     setDate(new Date().toISOString().split('T')[0]);
     setCategory("Product");
     setAmount("");
     setNote("");
     setShowModal(true);
  };

  const openEditModal = (exp) => {
     setEditingExpense(exp);
     setDate(exp.date); // Might need formatting if not YYYY-MM-DD but keeping it simple
     setCategory(exp.category);
     setAmount(exp.amount.replace(/[^0-9.-]+/g,""));
     setNote(exp.note);
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     const expenseData = {
        id: editingExpense ? editingExpense.id : `E-${Date.now()}`,
        date,
        category,
        amount: `Rs ${parseFloat(amount).toLocaleString()}`,
        note
     };

     if (editingExpense) {
        setExpenses(expenses.map(exp => exp.id === editingExpense.id ? expenseData : exp));
     } else {
        setExpenses([expenseData, ...expenses]);
     }
     setShowModal(false);
  };

  const handleDelete = () => {
    if (editingExpense && window.confirm("Are you sure you want to delete this expense?")) {
       setExpenses(expenses.filter(exp => exp.id !== editingExpense.id));
       setShowModal(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
            <p className="text-sm text-gray-500 mt-1">Manage shop overhead, rent, and utility bills.</p>
         </div>
         <button onClick={openNewModal} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 font-medium text-sm">Total Expenses</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">Rs {totalExpenses.toLocaleString()}</p>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 font-medium text-sm">Highest Category</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{highestCategory}</p>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-gray-500 font-medium text-sm">Records</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{expenses.length}</p>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-slate-50">
            <div className="flex space-x-2">
               <input 
                 type="text" 
                 placeholder="Search expenses..." 
                 value={searchTerm}
                 onChange={e => setSearchTerm(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary outline-none w-64" 
               />
               <select 
                 value={categoryFilter}
                 onChange={e => setCategoryFilter(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:ring-2 focus:ring-primary outline-none"
               >
                  <option>All Categories</option>
                  <option>Product</option>
                  <option>Rent</option>
                  <option>Electricity</option>
                  <option>Tools</option>
                  <option>Other</option>
               </select>
            </div>
         </div>
         
         <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-gray-200 text-sm text-gray-500 uppercase">
               <tr>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Note</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {filteredExpenses.length > 0 ? filteredExpenses.map((exp) => (
                  <tr key={exp.id} onClick={() => openEditModal(exp)} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                     <td className="p-4 text-gray-600 group-hover:text-primary-hover">{exp.date}</td>
                     <td className="p-4">
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold">
                           {exp.category}
                        </span>
                     </td>
                     <td className="p-4 text-gray-600">{exp.note}</td>
                     <td className="p-4 font-bold text-gray-900">{exp.amount}</td>
                     <td className="p-4 text-right">
                        <button className="text-primary hover:text-primary-hover font-medium text-sm mr-3 opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                     </td>
                  </tr>
               )) : (
                  <tr>
                     <td colSpan="5" className="p-8 text-center text-gray-500">No expenses found matching your search.</td>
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
                    {editingExpense ? 'Edit Expense' : 'Add New Expense'}
                 </h3>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 bg-gray-200/50 hover:bg-gray-200 p-1.5 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Date</label>
                    <input type="text" value={date} onChange={e => setDate(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. 15 Mar 2026" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                       <option>Product</option>
                       <option>Rent</option>
                       <option>Electricity</option>
                       <option>Tools</option>
                       <option>Maintenance</option>
                       <option>Other</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Amount (Rs)</label>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="0.00" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Note</label>
                    <textarea value={note} onChange={e => setNote(e.target.value)} rows="3" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="Details about this expense (optional)"></textarea>
                 </div>
                 <div className="pt-4 flex flex-col space-y-3">
                    <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-sm">
                       {editingExpense ? "Save Changes" : "Add Expense"}
                    </button>
                    {editingExpense && (
                       <button type="button" onClick={handleDelete} className="w-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-2.5 rounded-lg font-bold transition-colors">
                          Delete Expense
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
