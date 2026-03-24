"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { useAppContext } from "../../context/AppContext";

const HOLIDAYS_2026 = {
   "2026-01-03": "Duruthu Full Moon Poya",
   "2026-01-15": "Tamil Thai Pongal",
   "2026-02-01": "Nawam Full Moon Poya",
   "2026-02-04": "Independence Day",
   "2026-02-15": "Maha Sivarathri",
   "2026-03-02": "Medin Full Moon Poya",
   "2026-03-21": "Id-Ul-Fitr",
   "2026-04-01": "Bak Full Moon Poya",
   "2026-04-03": "Good Friday",
   "2026-04-13": "Day Prior to New Year",
   "2026-04-14": "Sinhala & Tamil New Year",
   "2026-05-01": "May Day / Vesak",
   "2026-05-02": "Day Following Vesak",
   "2026-05-28": "Id-Ul-Alha",
   "2026-05-30": "Adhi Poson Poya",
   "2026-06-29": "Poson Full Moon Poya",
   "2026-07-29": "Esala Full Moon Poya",
   "2026-08-26": "Milad-Un-Nabi",
   "2026-08-27": "Nikini Full Moon Poya",
   "2026-09-26": "Binara Full Moon Poya",
   "2026-10-25": "Vap Full Moon Poya",
   "2026-11-08": "Deepavali Festival",
   "2026-11-24": "Il Full Moon Poya",
   "2026-12-23": "Unduvap Full Moon Poya",
   "2026-12-25": "Christmas Day"
};

export default function Appointments() {
  const { appointments, addAppointment, updateAppointment, deleteAppointment, whatsapp, salonName, services: globalServices } = useAppContext();
  
  // Modals state
  const [showModal, setShowModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  // Form state
  const [client, setClient] = useState("");
  const [selectedServices, setSelectedServices] = useState([]); // Array of service objects
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("Booked"); 

  // Dropdown state for multi-select
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
     function handleClickOutside(event) {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
           setShowServiceDropdown(false);
        }
     }
     document.addEventListener("mousedown", handleClickOutside);
     return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // Calendar State
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Generate Two Months
  const calendarMonths = useMemo(() => {
     const today = new Date();
     const months = [];
     
     for (let mOffset = 0; mOffset < 2; mOffset++) {
        // Compute date robustly regardless of starting date
        const d = new Date(today.getFullYear(), today.getMonth() + mOffset, 1);
        
        const monthName = d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
        const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        const startDayOfWeek = d.getDay(); // 0 is Sunday
        
        const days = [];
        // pad empty days
        for(let i=0; i<startDayOfWeek; i++) {
           days.push(null);
        }
        for(let i=1; i<=daysInMonth; i++) {
           const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
           // Note: JS Date handles local tz comparison reliably if we compare components
           const isTodayMonth = today.getMonth() === d.getMonth() && today.getFullYear() === d.getFullYear();
           const isToday = isTodayMonth && today.getDate() === i;
           
           days.push({
              dateStr,
              dateNum: i,
              isToday: isToday,
              holiday: HOLIDAYS_2026[dateStr]
           });
        }
        months.push({ name: monthName, days });
     }
     return months;
  }, []);

  const filteredAppointments = appointments.filter(a => a.date === selectedDate);

  const openNewModal = () => {
     setEditingAppointment(null);
     setClient("");
     setSelectedServices([]);
     setDate(selectedDate || new Date().toISOString().split('T')[0]);
     setTime("10:00 AM");
     setPhone("");
     setStatus("Booked");
     setShowModal(true);
  };

  const openEditModal = (app) => {
     setEditingAppointment(app);
     setClient(app.client);
     // Handle legacy single-string 'service' gracefully by wrapping in object array if needed
     if (typeof app.service === 'string') {
        /* eslint-disable */
        setSelectedServices([{ id: `legacy-${Date.now()}`, name: app.service, price: 0 }]);
        /* eslint-enable */
     } else {
        setSelectedServices(app.services || []);
     }
     setDate(app.date);
     setTime(app.time);
     setPhone(app.phone || "");
     setStatus(app.status || "Booked");
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     if (!selectedServices || selectedServices.length === 0) {
        alert("Please select at least one service.");
        return;
     }

     const appointmentData = {
        client,
        services: selectedServices, 
        service: selectedServices.map(s => s.name).join(", "), // Legacy fallback for other pages
        date, 
        time, 
        phone, 
        status,
        color: selectedServices[0]?.color || "purple"
     };

     if (editingAppointment) {
        updateAppointment(editingAppointment.id, appointmentData);
     } else {
        const srNumber = `SRV-${Math.floor(1000 + Math.random() * 9000)}`;
        addAppointment({ id: srNumber, ...appointmentData });
     }
     setShowModal(false);
  };

  const handleDelete = () => {
     if (editingAppointment && window.confirm("Are you sure you want to delete this appointment?")) {
        deleteAppointment(editingAppointment.id);
        setShowModal(false);
     }
  };

  const toggleService = (svc) => {
     if (selectedServices.find(s => s.id === svc.id)) {
        setSelectedServices(selectedServices.filter(s => s.id !== svc.id));
     } else {
        setSelectedServices([...selectedServices, svc]);
     }
  };

  const removeSelectedService = (e, svcId) => {
     e.preventDefault();
     e.stopPropagation();
     setSelectedServices(selectedServices.filter(s => s.id !== svcId));
  };

  const generateWhatsAppLink = (app) => {
     const targetPhone = app.phone || whatsapp || "";
     const servicesList = app.services && app.services.length > 0 ? 
                          app.services.map(s => s.name).join(", ") : 
                          app.service;
     const message = `Hello ${app.client}! \u{1F31F}\n\nYour appointment for *${servicesList}* is confirmed on *${app.date}* at *${app.time}*.\nYour amazing style awaits at *${salonName}*!\n\nService Number: *${app.id}*\n\nSee you soon! \u{1F487}\u200D\u2640\uFE0F\u{1F485}`;
     return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
            <p className="text-sm text-gray-500 mt-1">Manage client bookings and schedules.</p>
         </div>
         <button onClick={openNewModal} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Booking
         </button>
      </div>

      {/* Two Month Calendar View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
         {calendarMonths.map((monthData, midx) => (
            <div key={midx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col">
               <h3 className="text-center font-bold text-gray-900 mb-4">{monthData.name}</h3>
               <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                     <div key={d} className="text-xs font-bold text-gray-400 uppercase">{d}</div>
                  ))}
               </div>
               <div className="grid grid-cols-7 gap-1 flex-1">
                  {monthData.days.map((day, didx) => (
                     day ? (
                        <button 
                           key={didx}
                           onClick={() => setSelectedDate(day.dateStr)}
                           className={`relative flex flex-col items-center justify-center p-2 rounded-lg border transition-all h-12 w-full ${selectedDate === day.dateStr ? 'bg-primary text-white border-primary shadow-md transform scale-105 z-10' : day.isToday ? 'bg-purple-50 text-primary-hover border-purple-200 font-bold' : 'bg-white text-gray-700 border-transparent hover:border-gray-200 hover:bg-gray-50'}`}
                           title={day.holiday ? day.holiday : day.dateStr}
                        >
                           <span className="text-sm">{day.dateNum}</span>
                           {day.holiday && (
                              <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${selectedDate === day.dateStr ? 'bg-white' : 'bg-red-500'}`}></span>
                           )}
                        </button>
                     ) : (
                        <div key={`empty-${didx}`} className="p-2"></div>
                     )
                  ))}
               </div>
               {/* Quick Holiday Legend for internal visual reference */}
               <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-2 text-[10px] text-gray-500 min-h-[20px]">
                  {monthData.days.filter(d => d && d.holiday).length > 0 ? (
                     monthData.days.filter(d => d && d.holiday).map((hd, hid) => (
                        <span key={hid} className="flex items-center"><span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1"></span>{hd.dateNum}: {hd.holiday}</span>
                     ))
                  ) : (
                     <span className="text-center w-full">No holidays this month</span>
                  )}
               </div>
            </div>
         ))}
      </div>

      {/* Appointments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {filteredAppointments.length > 0 ? filteredAppointments.map((app, idx) => (
            <div key={idx} className={`bg-white rounded-xl border-l-4 ${app.status === 'Cancelled' ? 'border-l-red-400 opacity-60' : app.status === 'Completed' ? 'border-l-green-400' : 'border-l-primary'} shadow-sm p-6 hover:-translate-y-1 transition-transform relative group flex flex-col`}>
               <div className="flex justify-between items-start mb-4">
                  <div>
                     <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded inline-block">{app.id}</span>
                     {app.status && app.status !== "Booked" && (
                        <span className={`text-xs font-bold px-2 py-1 rounded inline-block ml-2 ${app.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{app.status}</span>
                     )}
                  </div>
                  <button onClick={() => openEditModal(app)} className="text-gray-400 hover:text-primary transition-colors cursor-pointer bg-gray-50 hover:bg-primary-50 p-2 rounded-full">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                     </svg>
                  </button>
               </div>
               
               <h3 className="text-lg font-bold text-gray-900 truncate">{app.client}</h3>
               
               <div className="mt-2 text-sm text-gray-500 flex flex-wrap gap-1">
                  {app.services && app.services.length > 0 ? (
                     app.services.map((s, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">{s.name}</span>
                     ))
                  ) : (
                     <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">{app.service}</span>
                  )}
               </div>
               
               <div className="mt-4 flex items-center text-sm font-medium text-gray-900 bg-slate-50 p-2 rounded-lg">
                  <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {app.time}
               </div>

               {app.status !== 'Cancelled' && (
                 <div className="mt-auto pt-4 border-t border-gray-100">
                    <a href={generateWhatsAppLink(app)} target="_blank" rel="noopener noreferrer" className="w-full flex justify-center items-center bg-green-50 text-green-600 hover:bg-green-100 py-2 rounded-lg font-bold shadow-sm transition-colors text-sm">
                       <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                       WhatsApp
                    </a>
                 </div>
               )}
            </div>
         )) : (
            <div className="col-span-full py-16 text-center text-gray-500 bg-white border border-gray-200 rounded-xl border-dashed">
               <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
               <h3 className="text-lg font-bold text-gray-900">No Appointments</h3>
               <p className="max-w-xs mx-auto mt-1">There are no appointments scheduled for the selected date.</p>
               <button onClick={openNewModal} className="mt-4 text-primary font-bold hover:underline">Book an Appointment</button>
            </div>
         )}
      </div>

      {/* Add / Edit Appointment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                 <h3 className="font-bold text-gray-900 text-lg">
                    {editingAppointment ? `Edit Appointment - ${editingAppointment.id}` : 'Schedule New Appointment'}
                 </h3>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 bg-gray-200/50 hover:bg-gray-200 p-1.5 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <div className="overflow-y-auto w-full">
                 <form onSubmit={handleSave} className="p-6 space-y-5">
                    
                    {/* Status Toggle if Editing */}
                    {editingAppointment && (
                       <div>
                           <label className="block text-sm font-bold text-gray-900 mb-2">Current Status</label>
                           <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none bg-slate-50 font-medium">
                              <option value="Booked">Booked</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                           </select>
                       </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                       <div className="col-span-2">
                          <label className="block text-sm font-bold text-gray-900 mb-2">Client Name <span className="text-primary">*</span></label>
                          <input type="text" value={client} onChange={e => setClient(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="Enter full name" />
                       </div>
                       
                       <div className="col-span-2">
                          <label className="block text-sm font-bold text-gray-900 mb-2">Client Contact (WhatsApp)</label>
                          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. 0771234567" />
                       </div>

                       <div className="col-span-2 relative" ref={dropdownRef}>
                          <label className="block text-sm font-bold text-gray-900 mb-2">Services Requested <span className="text-primary">*</span></label>
                          <div 
                             className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus-within:ring-2 focus-within:ring-primary bg-white cursor-pointer min-h-[44px] flex flex-wrap gap-1 items-center"
                             onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                          >
                             {selectedServices.length === 0 && <span className="text-gray-400">Select services...</span>}
                             {selectedServices.map(svc => (
                                <span key={svc.id} className="bg-primary/10 text-primary px-2 py-1 rounded text-xs flex items-center font-bold">
                                   {svc.name}
                                   <button onClick={(e) => removeSelectedService(e, svc.id)} className="ml-1 hover:text-red-500 rounded-full bg-white bg-opacity-50 p-0.5">
                                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                                   </button>
                                </span>
                             ))}
                          </div>
                          {showServiceDropdown && (
                             <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                                {globalServices && globalServices.map((svc) => (
                                   <div 
                                      key={svc.id} 
                                      className="flex items-center px-4 py-2 hover:bg-slate-50 cursor-pointer border-b border-gray-50 last:border-0"
                                      onClick={() => toggleService(svc)}
                                   >
                                      <input 
                                         type="checkbox" 
                                         checked={!!selectedServices.find(s => s.id === svc.id)}
                                         onChange={() => {}}
                                         className="w-4 h-4 text-primary rounded mr-3"
                                      />
                                      <div className="flex-1">
                                         <div className="text-sm font-bold text-gray-900">{svc.name}</div>
                                         <div className="text-xs text-gray-500">{svc.duration} • {svc.price}</div>
                                      </div>
                                   </div>
                                ))}
                             </div>
                          )}
                       </div>

                       <div>
                          <label className="block text-sm font-bold text-gray-900 mb-2">Date</label>
                          <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" />
                       </div>

                       <div>
                          <label className="block text-sm font-bold text-gray-900 mb-2">Time Slot</label>
                          <select value={time} onChange={e=>setTime(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none bg-white">
                             <option>09:00 AM</option>
                             <option>10:00 AM</option>
                             <option>11:00 AM</option>
                             <option>12:00 PM</option>
                             <option>01:00 PM</option>
                             <option>02:30 PM</option>
                             <option>04:00 PM</option>
                             <option>05:30 PM</option>
                          </select>
                       </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex flex-col space-y-3">
                       <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-md">
                          {editingAppointment ? "Update Appointment" : "Confirm Booking"}
                       </button>
                       {editingAppointment && (
                          <button type="button" onClick={handleDelete} className="w-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-3 rounded-lg font-bold transition-colors">
                             Delete Permanently
                          </button>
                       )}
                    </div>
                 </form>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

