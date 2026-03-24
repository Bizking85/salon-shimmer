"use client";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Bridal() {
  const { bridalBookings, setBridalBookings } = useAppContext();
  
  const [showModal, setShowModal] = useState(false);
  
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("05:00 AM");
  const [pkg, setPkg] = useState("Gold Package");
  const [advance, setAdvance] = useState("");
  const [balance, setBalance] = useState("");
  const [location, setLocation] = useState("Home");

  const openNewModal = () => {
     setName("");
     setDate(new Date().toISOString().split('T')[0]);
     setTime("05:00 AM");
     setPkg("Gold Package");
     setAdvance("");
     setBalance("");
     setLocation("Home");
     setShowModal(true);
  };

  const handleSave = (e) => {
     e.preventDefault();
     const newBooking = {
        id: `B-${Date.now()}`,
        name,
        date,
        time,
        package: pkg,
        advance: `Rs ${parseFloat(advance).toLocaleString()}`,
        balance: `Rs ${parseFloat(balance).toLocaleString()}`,
        location
     };

     setBridalBookings([newBooking, ...bridalBookings]);
     setShowModal(false);
  };

  return (
    <div className="space-y-6 border-t-8 border-yellow-400 -mt-6 pt-6 -mx-6 px-6">
      <div className="flex items-center justify-between">
         <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v1a1 1 0 001 1h6a1 1 0 001-1v-1M10 2a8 8 0 100 16 8 8 0 000-16z" />
               </svg>
            </div>
            <div>
               <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">Bridal Bookings <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full uppercase tracking-widest font-bold">Premium</span></h1>
               <p className="text-sm text-gray-500 mt-1">Manage special bridal packages, locations, and advances.</p>
            </div>
         </div>
         <button onClick={openNewModal} className="bg-yellow-500 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-yellow-600 transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Booking
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {bridalBookings.length > 0 ? bridalBookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-yellow-200 overflow-hidden hover:shadow-md transition-shadow relative">
               <div className="absolute top-0 left-0 w-2 h-full bg-yellow-400"></div>
               <div className="p-6 ml-2">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <h3 className="text-xl font-bold text-gray-900">{booking.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{booking.package}</p>
                     </div>
                     <span className="px-3 py-1 bg-yellow-50 text-yellow-800 rounded-full text-xs font-bold border border-yellow-200">
                        {booking.date}
                     </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                     <div className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 mr-2 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {booking.time}
                     </div>
                     <div className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 mr-2 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {booking.location}
                     </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center border border-gray-100">
                     <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Advance Paid</p>
                        <p className="font-bold text-gray-900 mt-1">{booking.advance}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-xs text-red-500 font-semibold uppercase tracking-wider">Balance Due</p>
                        <p className="font-bold text-red-600 mt-1 text-lg">{booking.balance}</p>
                     </div>
                  </div>
               </div>
            </div>
         )) : (
            <div className="col-span-full py-16 text-center text-gray-500 bg-white border border-yellow-200 rounded-xl border-dashed">
               <h3 className="text-lg font-bold text-gray-900 mb-2">No Bridal Bookings</h3>
               <p>Create a new booking to get started.</p>
            </div>
         )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-yellow-50">
                 <h3 className="font-bold text-gray-900 text-lg">
                    New Bridal Booking
                 </h3>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 bg-gray-200/50 hover:bg-gray-200 p-1.5 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Bride&apos;s Name</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Date</label>
                       <input type="text" value={date} onChange={e => setDate(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Time</label>
                       <input type="text" value={time} onChange={e => setTime(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" placeholder="e.g. 05:00 AM" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Package</label>
                       <select value={pkg} onChange={e => setPkg(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none">
                          <option>Gold Package</option>
                          <option>Silver Package</option>
                          <option>Platinum Package</option>
                          <option>Trial</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Location</label>
                       <select value={location} onChange={e => setLocation(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none">
                          <option>Home</option>
                          <option>Hotel</option>
                          <option>Salon</option>
                       </select>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Advance (Rs)</label>
                       <input type="number" value={advance} onChange={e => setAdvance(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-900 mb-2">Balance (Rs)</label>
                       <input type="number" value={balance} onChange={e => setBalance(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" />
                    </div>
                 </div>
                 <div className="pt-4 flex flex-col space-y-3">
                    <button type="submit" className="w-full bg-yellow-500 text-white py-2.5 rounded-lg font-bold hover:bg-yellow-600 transition-colors shadow-sm">
                       Save Booking
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
