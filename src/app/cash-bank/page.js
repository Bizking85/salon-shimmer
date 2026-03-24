"use client";
import { useState, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";

export default function CashBank() {
  const { transactions, setTransactions } = useAppContext();
  
  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");

  // Form State
  const [date, setDate] = useState("");
  const [type, setType] = useState("Income");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState("Cash");

  const filteredTransactions = useMemo(() => {
     return transactions.filter(t => {
        const matchesSearch = t.note.toLowerCase().includes(searchTerm.toLowerCase()) || t.amount.includes(searchTerm);
        const matchesType = typeFilter === "All Types" || t.type === typeFilter;
        return matchesSearch && matchesType;
     });
  }, [transactions, searchTerm, typeFilter]);

  // Calculations
  let cashBalance = 0;
  let bankBalance = 0;
  let todayCashIn = 0;
  let todayCashOut = 0;
  let todayBankIn = 0;
  let todayBankOut = 0;
  
  const todayRegex = new RegExp(`^${new Date().getDate()} `); // Simplistic check for today's date

  transactions.forEach(t => {
     const val = parseFloat(t.amount.replace(/[^0-9.-]+/g,"")) || 0;
     const isToday = t.date.match(todayRegex) || t.date === new Date().toISOString().split('T')[0];
     
     if (t.method === "Cash") {
        if (t.type === "Income") {
           cashBalance += val;
           if (isToday) todayCashIn += val;
        } else if (t.type === "Expense") {
           cashBalance -= val;
           if (isToday) todayCashOut += val;
        } else if (t.type === "Transfer") {
           // Treating transfer as cash out, bank in
           cashBalance -= val;
           if (isToday) todayCashOut += val;
        }
     } else if (t.method === "Bank") {
        if (t.type === "Income") {
           bankBalance += val;
           if (isToday) todayBankIn += val;
        } else if (t.type === "Expense") {
           bankBalance -= val;
           if (isToday) todayBankOut += val;
        } else if (t.type === "Transfer") {
           // Treating Transfer to Bank
           bankBalance += val;
           if (isToday) todayBankIn += val;
        }
     }
  });

  const openNewModal = () => {
     setEditingTransaction(null);
     setDate(new Date().toISOString().split('T')[0]);
     setType("Income");
     setAmount("");
     setNote("");
     setMethod("Cash");
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     const txData = {
        id: editingTransaction ? editingTransaction.id : `T-${Date.now()}`,
        date,
        type,
        amount: `Rs ${parseFloat(amount).toLocaleString()}`,
        note,
        method,
        color: type === 'Income' ? 'green' : type === 'Expense' ? 'red' : 'blue'
     };

     if (editingTransaction) {
        setTransactions(transactions.map(t => t.id === editingTransaction.id ? txData : t));
     } else {
        setTransactions([txData, ...transactions]);
     }
     setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Cash & Bank</h1>
            <p className="text-sm text-gray-500 mt-1">Track your salon&apos;s liquidity and daily transactions.</p>
         </div>
         <button onClick={openNewModal} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Transaction
         </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         {/* Cash Card */}
         <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-xl shadow-md p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
               <p className="text-green-100 font-medium text-sm">Cash in Hand</p>
               <h2 className="text-4xl font-bold mt-2">Rs {cashBalance.toLocaleString()}</h2>
               <div className="mt-4 flex space-x-4 text-sm">
                  <div>
                     <span className="text-green-200">Today In:</span> <span className="font-semibold">+ Rs {todayCashIn.toLocaleString()}</span>
                  </div>
                  <div>
                     <span className="text-green-200">Today Out:</span> <span className="font-semibold">- Rs {todayCashOut.toLocaleString()}</span>
                  </div>
               </div>
            </div>
            <svg className="absolute right-0 bottom-0 w-32 h-32 text-emerald-600 opacity-50 transform translate-x-4 translate-y-4" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
         </div>

         {/* Bank Card */}
         <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-xl shadow-md p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
               <p className="text-blue-200 font-medium text-sm">Bank Balance</p>
               <h2 className="text-4xl font-bold mt-2">Rs {bankBalance.toLocaleString()}</h2>
               <div className="mt-4 flex space-x-4 text-sm">
                  <div>
                     <span className="text-blue-200">Today In:</span> <span className="font-semibold">+ Rs {todayBankIn.toLocaleString()}</span>
                  </div>
                  <div>
                     <span className="text-blue-200">Today Out:</span> <span className="font-semibold">- Rs {todayBankOut.toLocaleString()}</span>
                  </div>
               </div>
            </div>
            <svg className="absolute right-0 bottom-0 w-32 h-32 text-indigo-700 opacity-50 transform translate-x-4 translate-y-4" fill="currentColor" viewBox="0 0 20 20">
               <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
               <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
            </svg>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-gray-900">Recent Transactions</h3>
            <div className="flex space-x-2">
               <input 
                 type="text" 
                 placeholder="Search..." 
                 value={searchTerm}
                 onChange={e => setSearchTerm(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none" 
               />
               <select 
                 value={typeFilter}
                 onChange={e => setTypeFilter(e.target.value)}
                 className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none bg-white"
               >
                  <option>All Types</option>
                  <option>Income</option>
                  <option>Expense</option>
                  <option>Transfer</option>
               </select>
            </div>
         </div>
         <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-gray-200 text-sm text-gray-500 uppercase">
               <tr>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Type</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Method</th>
                  <th className="p-4 font-medium">Note</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {filteredTransactions.length > 0 ? filteredTransactions.map((t, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                     <td className="p-4 text-gray-600">{t.date}</td>
                     <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold
                           ${t.color === 'green' ? 'bg-green-100 text-green-700' : 
                             t.color === 'red' ? 'bg-red-100 text-red-700' : 
                             'bg-blue-100 text-blue-700'}`}>
                           {t.type}
                        </span>
                     </td>
                     <td className={`p-4 font-bold ${t.color === 'green' ? 'text-green-600' : t.color === 'red' ? 'text-red-500' : 'text-gray-900'}`}>
                        {t.color === 'green' ? '+' : t.color === 'red' ? '-' : ''} {t.amount}
                     </td>
                     <td className="p-4 text-gray-600">{t.method}</td>
                     <td className="p-4 text-gray-600">{t.note}</td>
                  </tr>
               )) : (
                  <tr>
                     <td colSpan="5" className="p-8 text-center text-gray-500">No transactions found matching your criteria.</td>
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
                    Add Transaction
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
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Type</label>
                       <select value={type} onChange={e => setType(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                          <option>Income</option>
                          <option>Expense</option>
                          <option>Transfer</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Method</label>
                       <select value={method} onChange={e => setMethod(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                          <option>Cash</option>
                          <option>Bank</option>
                       </select>
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Amount (Rs)</label>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="0.00" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Note / Description</label>
                    <input type="text" value={note} onChange={e => setNote(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="What is this for?" />
                 </div>
                 <div className="pt-4 flex flex-col space-y-3">
                    <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-sm">
                       Save Transaction
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
