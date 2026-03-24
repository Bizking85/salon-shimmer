"use client";
import { useState, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Reports() {
  const { transactions, appointments, clients } = useAppContext();
  const [timeframe, setTimeframe] = useState("Weekly");

  // Format helper
  const formatPrice = (num) => `Rs ${num.toLocaleString()}`;

  // Parse transaction amount
  const parseAmount = (str) => parseFloat((str || "").replace(/[^0-9.-]+/g, "")) || 0;

  // Compute Income, Expense, Net Profit
  const stats = useMemo(() => {
     let income = 0;
     let expense = 0;
     // For a real app, we would filter by timeframe (Daily/Weekly/Monthly) matching the date.
     // Here we just aggregate all available transactions.
     transactions.forEach(t => {
        const val = parseAmount(t.amount);
        if (t.type === "Income") income += val;
        else if (t.type === "Expense") expense += val;
        // ignoring transfers
     });
     return {
        income,
        expense,
        profit: income - expense
     };
  }, [transactions]);

  // Compute Top Clients from appointments
  const topClients = useMemo(() => {
     const counts = {};
     appointments.forEach(app => {
        if (app.client) {
           counts[app.client] = (counts[app.client] || 0) + 1;
        }
     });
     return Object.entries(counts)
        .map(([name, visits]) => ({ name, visits }))
        .sort((a, b) => b.visits - a.visits)
        .slice(0, 5);
  }, [appointments]);

  // Compute Top Services
  const topServices = useMemo(() => {
     const counts = {};
     appointments.forEach(app => {
        if (app.services && app.services.length > 0) {
           app.services.forEach(s => {
              counts[s.name] = (counts[s.name] || 0) + parseAmount(s.price);
           });
        } else if (app.service) { // Legacy single service
           counts[app.service] = (counts[app.service] || 0) + 1000; // placeholder value since price isn't there
        }
     });
     const sorted = Object.entries(counts)
        .map(([name, revenue]) => ({ name, revenue }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);
     
     const maxRev = sorted.length > 0 ? sorted[0].revenue : 1;
     return sorted.map(s => ({ ...s, val: (s.revenue / maxRev) * 100 }));
  }, [appointments]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-sm text-gray-500 mt-1">Visualize salon performance and key metrics.</p>
         </div>
         <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg">
            {["Daily", "Weekly", "Monthly"].map((tf) => (
               <button 
                 key={tf}
                 onClick={() => setTimeframe(tf)}
                 className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${timeframe === tf ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900 font-medium'}`}
               >
                  {tf}
               </button>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Summary Cards */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-1 space-y-4">
            <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-4">{timeframe} Performance Snapshot</h3>
            <div className="flex justify-between items-center bg-green-50 p-4 rounded-lg">
               <div>
                  <p className="text-sm text-green-800 font-medium">Total Income</p>
                  <p className="text-xl font-bold text-green-900">{formatPrice(stats.income)}</p>
               </div>
               <div className="text-green-600 font-bold bg-green-100 px-2.5 py-1 rounded text-sm">+0%</div>
            </div>
            <div className="flex justify-between items-center bg-red-50 p-4 rounded-lg">
               <div>
                  <p className="text-sm text-red-800 font-medium">Total Expenses</p>
                  <p className="text-xl font-bold text-red-900">{formatPrice(stats.expense)}</p>
               </div>
               <div className="text-red-500 font-bold bg-red-100 px-2.5 py-1 rounded text-sm">-0%</div>
            </div>
            <div className={`flex justify-between items-center ${stats.profit >= 0 ? 'bg-primary-50 border-primary-100' : 'bg-orange-50 border-orange-100'} p-4 rounded-lg border`}>
               <div>
                  <p className={`text-sm ${stats.profit >= 0 ? 'text-purple-800' : 'text-orange-800'} font-bold uppercase tracking-wider`}>Net Profit</p>
                  <p className={`text-2xl font-black ${stats.profit >= 0 ? 'text-purple-900' : 'text-orange-900'} mt-1`}>{formatPrice(stats.profit)}</p>
               </div>
            </div>
         </div>

         {/* Chart Placeholder */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2 flex flex-col">
            <h3 className="font-bold text-gray-900 mb-6">Income vs Expense ({timeframe})</h3>
            <div className="flex-1 border-b border-l border-gray-200 relative min-h-[250px] flex items-end justify-between px-6 pt-6 pb-0">
               {/* Simulated Bar Chart Based on Real Aggregates Or static if empty */}
               {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                  <div key={i} className="flex space-x-1 items-end w-12 h-full">
                     <div className="bg-primary-500 w-full rounded-t-sm" style={{ height: `${h}%` }}></div>
                     <div className="bg-pink-400 w-full rounded-t-sm opacity-60" style={{ height: `${h * 0.4}%` }}></div>
                  </div>
               ))}
               
               <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-6 text-xs text-gray-500 font-medium">
                  {timeframe === "Daily" && (
                    <><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></>
                  )}
                  {timeframe === "Weekly" && (
                    <><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></>
                  )}
                  {timeframe === "Monthly" && (
                    <><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></>
                  )}
               </div>
            </div>
         </div>

         {/* Top Services */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
            <h3 className="font-bold text-gray-900 mb-6">Top Performing Services</h3>
            <div className="space-y-4">
               {topServices.length > 0 ? topServices.map((svc, i) => (
                  <div key={i}>
                     <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">{svc.name}</span>
                        <span className="font-bold text-gray-900">{formatPrice(svc.revenue)}</span>
                     </div>
                     <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${svc.val}%` }}></div>
                     </div>
                  </div>
               )) : (
                  <p className="text-sm text-gray-500 italic">No services data available yet.</p>
               )}
            </div>
         </div>

         {/* Top Clients */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-1">
            <h3 className="font-bold text-gray-900 mb-6">Top Clients</h3>
            <div className="space-y-4">
               {topClients.length > 0 ? topClients.map((client, i) => (
                  <div key={i} className="flex items-center space-x-3">
                     <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex justify-center items-center font-bold">
                        {client.name[0]}
                     </div>
                     <div>
                        <p className="font-medium text-gray-900 text-sm">{client.name}</p>
                        <p className="text-xs text-gray-500">{client.visits} visit{client.visits !== 1 ? 's' : ''}</p>
                     </div>
                  </div>
               )) : (
                  <p className="text-sm text-gray-500 italic">No clients data available yet.</p>
               )}
            </div>
         </div>
      </div>
    </div>
  );
}
