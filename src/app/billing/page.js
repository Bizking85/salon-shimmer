"use client";
import { useState, useMemo, useRef, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Billing() {
  const { clients, appointments, services: allServices, salonName, whatsapp: salonWhatsapp, transactions, setTransactions } = useAppContext();

  const [selectedClient, setSelectedClient] = useState(""); // Can be manually typed or selected
  const [clientPhone, setClientPhone] = useState("");
  const [billServices, setBillServices] = useState([]); // Array of { id: unique, name, price, staff }
  const [discountPercent, setDiscountPercent] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [amountPaid, setAmountPaid] = useState("");
  
  const [showClientDrop, setShowClientDrop] = useState(false);
  const [showApptDrop, setShowApptDrop] = useState(false);
  const [showServiceDrop, setShowServiceDrop] = useState(false);

  // Calculation Refs
  const clientDropRef = useRef(null);
  const apptDropRef = useRef(null);
  const serviceDropRef = useRef(null);

  useEffect(() => {
     function handleClickOutside(event) {
        if (clientDropRef.current && !clientDropRef.current.contains(event.target)) setShowClientDrop(false);
        if (apptDropRef.current && !apptDropRef.current.contains(event.target)) setShowApptDrop(false);
        if (serviceDropRef.current && !serviceDropRef.current.contains(event.target)) setShowServiceDrop(false);
     }
     document.addEventListener("mousedown", handleClickOutside);
     return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute Subtotal by parsing string prices (e.g. "Rs 1,500" -> 1500)
  const parsePrice = (priceStr) => {
     if (!priceStr) return 0;
     const numericPart = priceStr.toString().replace(/[^0-9.]/g, '');
     return parseFloat(numericPart) || 0;
  };

  const formatPrice = (amount) => {
     return `Rs ${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const subtotalNumeric = useMemo(() => {
     return billServices.reduce((sum, item) => sum + parsePrice(item.price), 0);
  }, [billServices]);

  const discountAmount = (subtotalNumeric * discountPercent) / 100;
  const totalNumeric = subtotalNumeric - discountAmount;
  
  const paidNumeric = parsePrice(amountPaid) || 0;
  const balanceNumeric = totalNumeric - paidNumeric;

  const handleImportAppointment = (app) => {
     setSelectedClient(app.client);
     setClientPhone(app.phone || "");
     
     // Build services from appointment
     const newServices = [];
     if (app.services && app.services.length > 0) {
        app.services.forEach(s => {
           newServices.push({ uid: Date.now() + Math.random(), name: s.name, price: s.price, staff: "Any" });
        });
     } else if (app.service) { // Legacy fallback
        /* eslint-disable */
        newServices.push({ uid: Date.now() + Math.random(), name: app.service, price: "Rs 0", staff: "Any" });
        /* eslint-enable */
     }
     
     setBillServices([...billServices, ...newServices]);
     setShowApptDrop(false);
  };

  const handleSelectClient = (c) => {
     setSelectedClient(c.name);
     setClientPhone(c.phone);
     setShowClientDrop(false);
  };

  const handleAddService = (svc) => {
     /* eslint-disable */
     setBillServices([...billServices, { uid: Date.now() + Math.random(), name: svc.name, price: svc.price, staff: "Any" }]);
     /* eslint-enable */
     setShowServiceDrop(false);
  };

  const handleRemoveService = (uid) => {
     setBillServices(billServices.filter(s => s.uid !== uid));
  };
  
  const handlePrint = () => {
     window.print();
  };

  const handleEndBill = () => {
     if (billServices.length === 0) {
        alert("Please add services to the bill first.");
        return;
     }

     // Save as a transaction
     const newTx = {
        id: `T-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: "Income",
        amount: `Rs ${totalNumeric.toLocaleString()}`,
        method: paymentMethod,
        note: `Bill Service - ${selectedClient || 'Walk-in'}`,
        color: "green"
     };
     setTransactions([newTx, ...transactions]);

     // Reset form
     setBillServices([]);
     setSelectedClient("");
     setClientPhone("");
     setDiscountPercent(0);
     setAmountPaid("");
     setPaymentMethod("Cash");
     alert("Bill ended successfully and transaction recorded!");
  };

  const generateWhatsAppBill = () => {
     const targetPhone = clientPhone || salonWhatsapp || "";
     let message = `🧾 *Invoice from ${salonName}*\n\n`;
     message += `*Client:* ${selectedClient || 'Walk-in'}\n`;
     message += `*Date:* ${new Date().toLocaleDateString()}\n\n`;
     message += `*Services:*\n`;
     
     billServices.forEach(s => {
        message += `- ${s.name}: ${typeof s.price === 'number' ? formatPrice(s.price) : s.price}\n`;
     });
     
     message += `\n*Subtotal:* ${formatPrice(subtotalNumeric)}\n`;
     if (discountPercent > 0) message += `*Discount:* ${discountPercent}% (-${formatPrice(discountAmount)})\n`;
     message += `*Total Amount:* ${formatPrice(totalNumeric)}\n\n`;
     message += `Thank you for visiting us! 🌟`;
     
     window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col print:h-auto print:block">
      
      {/* Non-Printable Header */}
      <div className="flex items-center justify-between mb-6 print:hidden">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">New Checkout</h1>
            <p className="text-sm text-gray-500 mt-1">Create a new bill for client services.</p>
         </div>
         
         <div className="flex space-x-3 items-center" ref={apptDropRef}>
            <div className="relative">
               <button 
                  onClick={() => setShowApptDrop(!showApptDrop)}
                  className="text-primary hover:text-primary-hover bg-primary-50 px-4 py-2.5 rounded-lg font-bold shadow-sm flex items-center transition-colors border border-primary-200"
               >
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Import Appointment
               </button>
               {showApptDrop && (
                  <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                     {appointments.filter(a => a.status !== "Completed" && "Cancelled").length > 0 ? (
                        appointments.filter(a => a.status !== "Completed" && a.status !== "Cancelled").map(app => (
                           <button 
                              key={app.id} 
                              onClick={() => handleImportAppointment(app)}
                              className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-gray-100 last:border-0"
                           >
                              <div className="font-bold text-gray-900">{app.client}</div>
                              <div className="text-xs text-gray-500 truncate">{app.services?.map(s => s.name).join(", ") || app.service}</div>
                              <div className="text-xs text-primary mt-1">{app.date} • {app.time}</div>
                           </button>
                        ))
                     ) : (
                        <div className="p-4 text-sm text-gray-500 text-center">No active appointments found.</div>
                     )}
                  </div>
               )}
            </div>
         </div>
      </div>

      <div className="flex-1 grid md:grid-cols-12 gap-6 min-h-0 print:block">
        
        {/* Left Column (8 span) */}
        <div className="md:col-span-8 flex flex-col print:mb-8">
           {/* Client Selection */}
           <div className="mb-4 print:mb-2 relative" ref={clientDropRef}>
              <label className="block text-sm font-medium text-gray-700 mb-2 print:hidden">Client Details</label>
              
              <div className="flex items-center space-x-2">
                 <input 
                   type="text" 
                   value={selectedClient}
                   onChange={e => setSelectedClient(e.target.value)}
                   onFocus={() => setShowClientDrop(true)}
                   placeholder="Client Name..." 
                   className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all print:border-none print:p-0 print:text-lg print:font-bold print:w-auto" 
                 />
                 <input 
                   type="text" 
                   value={clientPhone}
                   onChange={e => setClientPhone(e.target.value)}
                   placeholder="Phone (for WhatsApp)..." 
                   className="w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all print:border-none print:p-0 print:text-sm print:text-gray-600 print:w-auto" 
                 />
              </div>

              {showClientDrop && clients.length > 0 && (
                 <div className="absolute left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-10 max-h-48 overflow-y-auto">
                    {clients.filter(c => c.name.toLowerCase().includes(selectedClient.toLowerCase()) || c.phone.includes(selectedClient)).map(c => (
                       <button 
                         key={c.id || c.phone} 
                         onClick={() => handleSelectClient(c)}
                         className="w-full text-left px-4 py-2 hover:bg-slate-50 border-b border-gray-50 flex justify-between items-center"
                       >
                          <span className="font-bold">{c.name}</span>
                          <span className="text-xs text-gray-500">{c.phone}</span>
                       </button>
                    ))}
                 </div>
              )}
           </div>

           {/* Added Services */}
           <div className="flex-1 flex flex-col min-h-0 border border-gray-200 rounded-lg overflow-hidden bg-white print:border-none print:overflow-visible">
              <div className="bg-slate-50 p-3 border-b border-gray-200 flex justify-between items-center print:bg-white print:border-b-2 print:border-gray-900 print:px-0 relative" ref={serviceDropRef}>
                 <h3 className="font-semibold text-gray-700 text-sm print:text-gray-900 print:uppercase print:tracking-widest">Services ({billServices.length} items)</h3>
                 
                 <div className="print:hidden">
                    <button onClick={() => setShowServiceDrop(!showServiceDrop)} className="text-primary font-medium text-sm hover:text-primary-hover flex items-center">
                       <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                       </svg>
                       Add Service
                    </button>
                    {showServiceDrop && (
                       <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-xl z-10 max-h-60 overflow-y-auto">
                          {allServices.map(svc => (
                             <button key={svc.id} onClick={() => handleAddService(svc)} className="w-full text-left px-4 py-2 hover:bg-slate-50 border-b border-gray-50 flex justify-between items-center">
                                <span className="font-bold text-sm truncate pr-2">{svc.name}</span>
                                <span className="text-xs text-primary whitespace-nowrap">{svc.price}</span>
                             </button>
                          ))}
                       </div>
                    )}
                 </div>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-3 print:overflow-visible print:px-0">
                 {billServices.map(svc => (
                    <div key={svc.uid} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-slate-50 transition-colors group print:border-none print:border-b print:rounded-none print:px-0">
                       <div className="flex-1">
                          <input 
                             type="text" 
                             value={svc.name} 
                             onChange={e => {
                                const newSvc = [...billServices];
                                const index = newSvc.findIndex(s => s.uid === svc.uid);
                                newSvc[index].name = e.target.value;
                                setBillServices(newSvc);
                             }}
                             className="font-bold text-gray-900 bg-transparent border-none focus:ring-0 p-0 w-full"
                          />
                          <p className="text-xs text-gray-500 mt-0.5 print:hidden">Staff: {svc.staff}</p>
                       </div>
                       <div className="flex items-center space-x-4">
                          <input 
                             type="text" 
                             value={svc.price} 
                             onChange={e => {
                                const newSvc = [...billServices];
                                const index = newSvc.findIndex(s => s.uid === svc.uid);
                                newSvc[index].price = e.target.value;
                                setBillServices(newSvc);
                             }}
                             className="font-bold text-gray-900 bg-transparent border-none focus:ring-0 text-right w-24 p-0"
                          />
                          <button onClick={() => handleRemoveService(svc.uid)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity print:hidden">
                             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                             </svg>
                          </button>
                       </div>
                    </div>
                 ))}
                 {billServices.length === 0 && (
                    <div className="text-center py-8 text-gray-400 print:hidden">No services added to this bill.</div>
                 )}
              </div>
           </div>
        </div>

        {/* Right Column (4 span) */}
        <div className="md:col-span-4 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col print:border-none print:shadow-none print:p-0">
           <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4 mb-4 print:hidden">Payment Summary</h3>
           
           <div className="space-y-3 mb-6 flex-1">
              <div className="flex justify-between text-gray-600">
                 <span>Subtotal</span>
                 <span className="font-medium text-gray-900">{formatPrice(subtotalNumeric)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                 <span>Discount (%)</span>
                 <input 
                   type="number" 
                   value={discountPercent} 
                   onChange={e => setDiscountPercent(parseFloat(e.target.value) || 0)}
                   className="w-16 text-right border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary print:border-none print:p-0 print:w-auto" 
                 />
              </div>
              <div className="flex justify-between items-center text-gray-600 print:hidden">
                 <span>Taxes (0%)</span>
                 <span>Rs 0</span>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between items-center print:border-gray-900">
                 <span className="text-lg font-bold text-gray-900">Total</span>
                 <span className="text-2xl font-bold text-primary-hover print:text-black">{formatPrice(totalNumeric)}</span>
              </div>
           </div>

           <div className="mt-auto space-y-6">
              <div className="print:hidden">
                 <label className="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
                 <div className="grid grid-cols-3 gap-2">
                    {["Cash", "Bank", "Card"].map(m => (
                       <button 
                         key={m}
                         onClick={() => setPaymentMethod(m)} 
                         className={`py-2 border font-medium rounded-lg transition-colors ${paymentMethod === m ? 'border-primary bg-primary-50 text-primary-hover border-2' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                       >
                          {m}
                       </button>
                    ))}
                 </div>
              </div>

              <div className="space-y-3 print:hidden">
                 <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-gray-700">Amount Paid</label>
                    <input 
                      type="number" 
                      value={amountPaid} 
                      onChange={e => setAmountPaid(e.target.value)}
                      placeholder={totalNumeric.toString()}
                      className="w-24 text-right border border-gray-300 rounded-md px-2 py-1 font-bold focus:outline-none focus:ring-1 focus:ring-primary" 
                    />
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Balance Due</span>
                    <span className={`text-sm font-bold ${balanceNumeric > 0 ? 'text-red-500' : 'text-green-600'}`}>
                       {formatPrice(balanceNumeric)}
                    </span>
                 </div>
              </div>
                     <div className="pt-4 border-t border-gray-100 print:hidden mt-4">
                 <button onClick={handleEndBill} className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-lg text-lg mb-3">
                    End & Save Bill
                 </button>
                 <div className="grid grid-cols-2 gap-3">
                    <button onClick={generateWhatsAppBill} className="w-full bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-colors shadow-sm flex items-center justify-center">
                       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                       WhatsApp
                    </button>
                    <button onClick={handlePrint} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-900 transition-colors shadow-sm flex items-center justify-center">
                       <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                       View PDF
                    </button>
                 </div>
              </div>        </div>
          </div>
        </div>
      </div>
  );
}


