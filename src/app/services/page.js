"use client";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Services() {
  const { services, addService, updateService, deleteService } = useAppContext();
  
  const colorMap = {
     purple: "bg-primary-50 text-primary-hover border-primary-200",
     pink: "bg-pink-50 text-pink-700 border-pink-200",
     yellow: "bg-yellow-50 text-yellow-700 border-yellow-200",
     green: "bg-green-50 text-green-700 border-green-200",
     blue: "bg-blue-50 text-blue-700 border-blue-200"
  };

  const categories = ["All Services", "Hair", "Nails", "Face", "Threading/Waxing", "Makeup", "Bridal", "Body", "Extra", "Other"];
  const [activeTab, setActiveTab] = useState("All Services");
  
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form State
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState("Hair");
  const [color, setColor] = useState("purple");

  const filteredServices = activeTab === "All Services" 
    ? services 
    : services.filter(s => s.category === activeTab);

  const handleOpenAdd = () => {
     setIsEditing(false);
     setEditingId(null);
     setName(""); setPrice(""); setDuration(""); setCategory("Hair"); setColor("purple");
     setShowModal(true);
  };

  const handleOpenEdit = (service) => {
     setIsEditing(true);
     setEditingId(service.id);
     setName(service.name);
     setPrice(service.price);
     setDuration(service.duration);
     setCategory(service.category);
     setColor(service.color || "purple");
     setShowModal(true);
  };

  const handleSubmit = (e) => {
     e.preventDefault();
     if (isEditing) {
        updateService(editingId, { name, price, duration, category, color });
     } else {
        addService({ name, price, duration, category, color });
     }
     setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Services Directory</h1>
            <p className="text-sm text-gray-500 mt-1">Manage salon offerings, pricing, and timing.</p>
         </div>
         <button onClick={handleOpenAdd} className="bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Service
         </button>
      </div>

      <div className="flex space-x-2 border-b border-gray-200 overflow-x-auto pb-px">
         {categories.map((cat, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === cat ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
               {cat}
            </button>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {filteredServices.length > 0 ? filteredServices.map((service, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:-translate-y-1 transition-transform group hover:border-primary-300 hover:shadow-md flex flex-col justify-between">
               <div>
                 <div className="flex justify-between items-start mb-4">
                    <div className={`px-2.5 py-1 rounded-md text-xs font-medium border ${colorMap[service.color] || colorMap.purple}`}>
                       {service.category}
                    </div>
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button onClick={() => handleOpenEdit(service)} className="p-1 text-gray-400 hover:text-blue-600 rounded">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                       </button>
                       <button onClick={() => { if(confirm("Are you sure you want to delete this service?")) deleteService(service.id); }} className="p-1 text-gray-400 hover:text-red-600 rounded">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                       </button>
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
               </div>
               
               <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center text-gray-500 text-sm">
                     <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                     </svg>
                     {service.duration}
                  </div>
                  <div className="text-lg font-bold text-primary-hover">{service.price}</div>
               </div>
            </div>
         )) : (
            <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-gray-200 shadow-sm">
               No services found in {activeTab} category.
            </div>
         )}
      </div>

      {showModal && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
               <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold text-gray-900">{isEditing ? "Edit Service" : "Add New Service"}</h3>
                  <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>
               <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
                     <input type="text" value={name} onChange={e=>setName(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                     <input type="text" value={price} onChange={e=>setPrice(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Rs 1,500" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                     <input type="text" value={duration} onChange={e=>setDuration(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. 30m or 1h" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                     <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                        {categories.filter(c => c !== "All Services").map((c, i) => (
                           <option key={i} value={c}>{c}</option>
                        ))}
                     </select>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Color Theme</label>
                     <select value={color} onChange={e=>setColor(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                        <option value="purple">Purple</option>
                        <option value="pink">Pink</option>
                        <option value="yellow">Yellow</option>
                        <option value="green">Green</option>
                        <option value="blue">Blue</option>
                     </select>
                  </div>
                  <div className="pt-4">
                     <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors shadow-sm">
                        {isEditing ? "Update Service" : "Save Service"}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}
    </div>
  );
}
