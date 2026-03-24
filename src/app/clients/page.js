"use client";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Clients() {
  const { clients, setClients } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(clients[0] || null);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Basic"); // For detail panel
  const [modalTab, setModalTab] = useState("Basic"); // For add client modal

  // Form State
  const [formData, setFormData] = useState({
     name: "", phone: "", whatsapp: "", address: "", birthday: "", gender: "Female", occupation: "", notes: "",
     skinType: "Normal", skinProblems: [], allergyProne: false, sensitiveSkin: false, knownSkinAllergies: "", reactionHistory: "", usingSkinMedicine: false, dermatologist: false,
     hairType: "Straight", hairCondition: "Normal", scalpCondition: "Normal", previousTreatments: [], allergicToDye: false,
     nailCondition: "Normal", nailSensitive: false, skinCracks: false, nailDiabetes: false,
     knownGeneralAllergies: "", asthma: false, diabetes: false, highBP: false, pregnancy: false, skinDisease: false, takingMedicine: false, recentSurgery: false, sensitiveToPain: false,
     preferredServices: "", preferredStaff: "", preferredProducts: "", preferredTime: "", budgetRange: "", bridalClient: false, regularClient: false,
     weddingDate: "", eventDate: "", kidsClients: false, packageMember: false, vipClient: false, discountEligible: false
  });

  const handleInputChange = (e) => {
     const { name, value, type, checked } = e.target;
     setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };
  
  const handleArrayChange = (name, value) => {
     setFormData(prev => {
        const arr = prev[name];
        if (arr.includes(value)) return { ...prev, [name]: arr.filter(i => i !== value) };
        return { ...prev, [name]: [...arr, value] };
     });
  };

  const calculateAge = (dob) => {
     if (!dob) return "";
     /* eslint-disable */
     const diff = Date.now() - new Date(dob).getTime();
     /* eslint-enable */
     const age = new Date(diff); 
     return Math.abs(age.getUTCFullYear() - 1970);
  };

  const handleAddClient = (e) => {
     e.preventDefault();
     const newClient = {
        ...formData,
        id: `C-${Date.now()}`,
        lastVisit: "New Client",
        spent: "Rs 0",
        visitCount: 0
     };
     setClients([...clients, newClient]);
     setShowModal(false);
     setFormData({
         name: "", phone: "", whatsapp: "", address: "", birthday: "", gender: "Female", occupation: "", notes: "",
         skinType: "Normal", skinProblems: [], allergyProne: false, sensitiveSkin: false, knownSkinAllergies: "", reactionHistory: "", usingSkinMedicine: false, dermatologist: false,
         hairType: "Straight", hairCondition: "Normal", scalpCondition: "Normal", previousTreatments: [], allergicToDye: false,
         nailCondition: "Normal", nailSensitive: false, skinCracks: false, nailDiabetes: false,
         knownGeneralAllergies: "", asthma: false, diabetes: false, highBP: false, pregnancy: false, skinDisease: false, takingMedicine: false, recentSurgery: false, sensitiveToPain: false,
         preferredServices: "", preferredStaff: "", preferredProducts: "", preferredTime: "", budgetRange: "", bridalClient: false, regularClient: false,
         weddingDate: "", eventDate: "", kidsClients: false, packageMember: false, vipClient: false, discountEligible: false
     });
     setModalTab("Basic");
  };

  const filteredClients = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

  return (
    <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Client List */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-slate-50">
          <div className="relative w-64">
             <input 
               type="text" 
               placeholder="Search clients..." 
               value={search}
               onChange={e => setSearch(e.target.value)}
               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
             />
             <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </div>
          <button onClick={() => setShowModal(true)} className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-sm text-sm flex items-center">
             <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
             </svg>
             Add Client
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 sticky top-0 border-b border-gray-200 text-sm text-gray-500 uppercase">
              <tr>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Phone</th>
                <th className="p-4 font-medium">VIP</th>
                <th className="p-4 font-medium">Last Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClients.map((c, i) => (
                <tr key={i} onClick={() => setSelectedClient(c)} className={`cursor-pointer transition-colors group ${selectedClient?.id === c.id ? 'bg-primary-50' : 'hover:bg-gray-50'}`}>
                  <td className="p-4 font-bold text-gray-900 group-hover:text-primary-hover">{c.name}</td>
                  <td className="p-4 text-gray-600">{c.phone}</td>
                  <td className="p-4 text-gray-600">
                     {c.vipClient && <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full font-bold">VIP</span>}
                  </td>
                  <td className="p-4 text-gray-600">{c.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedClient ? (
        <div className="w-full md:w-[28rem] bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col flex-shrink-0 h-full overflow-hidden">
           <div className="p-6 border-b border-gray-200 bg-slate-50 shrink-0">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                     <div className="w-16 h-16 rounded-full bg-primary-100 text-primary flex items-center justify-center text-xl font-bold uppercase shrink-0">
                        {selectedClient.name[0]}
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                           {selectedClient.name}
                           {selectedClient.vipClient && <span className="px-2 py-0.5 bg-yellow-400 text-yellow-900 text-xs rounded-full shadow-sm">VIP</span>}
                        </h2>
                        <p className="text-gray-500 text-sm">{selectedClient.phone}</p>
                        <p className="text-gray-400 text-xs mt-0.5">Visits: {selectedClient.visitCount || 0} | Spent: {selectedClient.spent}</p>
                     </div>
                  </div>
               </div>
               <div className="flex space-x-1 overflow-x-auto pb-1 hide-scrollbar">
                  {["Basic", "Skin/Hair", "Health", "Prefs"].map(tab => (
                     <button key={tab} onClick={()=>setActiveTab(tab)} className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-primary text-white shadow-sm' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
                        {tab}
                     </button>
                  ))}
               </div>
           </div>

           <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === "Basic" && (
                 <div className="space-y-4 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                       <div><span className="text-gray-500 block mb-1 text-xs uppercase font-semibold">Birthday</span><span className="font-medium text-gray-900">{selectedClient.birthday || 'N/A'} {selectedClient.birthday && `(${calculateAge(selectedClient.birthday)} yrs)`}</span></div>
                       <div><span className="text-gray-500 block mb-1 text-xs uppercase font-semibold">Gender</span><span className="font-medium text-gray-900">{selectedClient.gender || 'N/A'}</span></div>
                       <div><span className="text-gray-500 block mb-1 text-xs uppercase font-semibold">WhatsApp</span><span className="font-medium text-gray-900">{selectedClient.whatsapp || 'N/A'}</span></div>
                       <div><span className="text-gray-500 block mb-1 text-xs uppercase font-semibold">Occupation</span><span className="font-medium text-gray-900">{selectedClient.occupation || 'N/A'}</span></div>
                       <div className="col-span-2"><span className="text-gray-500 block mb-1 text-xs uppercase font-semibold">Address</span><span className="font-medium text-gray-900">{selectedClient.address || 'N/A'}</span></div>
                    </div>
                    {selectedClient.notes && (
                       <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-lg border border-yellow-200 text-sm">
                          <span className="font-bold flex items-center mb-1"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg> Notes:</span>
                          {selectedClient.notes}
                       </div>
                    )}
                 </div>
              )}
              {activeTab === "Skin/Hair" && (
                 <div className="space-y-6 text-sm divide-y divide-gray-100">
                    <div className="space-y-3">
                       <h3 className="font-bold text-primary flex items-center"><span className="text-lg mr-2">🧴</span> Skin Profile</h3>
                       <div className="grid grid-cols-2 gap-3 text-xs">
                          <div><span className="text-gray-500 font-semibold block">Skin Type</span>{selectedClient.skinType || 'N/A'}</div>
                          <div><span className="text-gray-500 font-semibold block">Sensitive/Allergy?</span>{selectedClient.sensitiveSkin ? 'Yes' : 'No'} / {selectedClient.allergyProne ? 'Yes' : 'No'}</div>
                          {selectedClient.skinProblems?.length > 0 && <div className="col-span-2"><span className="text-gray-500 font-semibold block">Problems</span>{selectedClient.skinProblems.join(', ')}</div>}
                       </div>
                    </div>
                    <div className="space-y-3 pt-4">
                       <h3 className="font-bold text-primary flex items-center"><span className="text-lg mr-2">💇‍♀️</span> Hair Profile</h3>
                       <div className="grid grid-cols-2 gap-3 text-xs">
                          <div><span className="text-gray-500 font-semibold block">Hair Type</span>{selectedClient.hairType || 'N/A'}</div>
                          <div><span className="text-gray-500 font-semibold block">Condition</span>{selectedClient.hairCondition || 'N/A'}</div>
                          <div><span className="text-gray-500 font-semibold block">Scalp</span>{selectedClient.scalpCondition || 'N/A'}</div>
                          <div><span className="text-gray-500 font-semibold block">Dye Allergy?</span>{selectedClient.allergicToDye ? 'Yes' : 'No'}</div>
                          {selectedClient.previousTreatments?.length > 0 && <div className="col-span-2"><span className="text-gray-500 font-semibold block">Previous Treatments</span>{selectedClient.previousTreatments.join(', ')}</div>}
                       </div>
                    </div>
                 </div>
              )}
              {activeTab === "Health" && (
                 <div className="space-y-4 text-sm">
                    <h3 className="font-bold text-red-600 flex items-center border-b border-red-100 pb-2 mb-3"><span className="text-lg mr-2">🩺</span> Health & Safety Alerts</h3>
                    <div className="grid grid-cols-2 gap-y-3 text-gray-700">
                       <div className="flex items-center gap-2">{selectedClient.asthma ? '🔴' : '✅'} Asthma</div>
                       <div className="flex items-center gap-2">{selectedClient.diabetes ? '🔴' : '✅'} Diabetes</div>
                       <div className="flex items-center gap-2">{selectedClient.highBP ? '🔴' : '✅'} High BP</div>
                       <div className="flex items-center gap-2">{selectedClient.pregnancy ? '🔴' : '✅'} Pregnancy</div>
                       <div className="flex items-center gap-2">{selectedClient.skinDisease ? '🔴' : '✅'} Skin Disease</div>
                       <div className="flex items-center gap-2">{selectedClient.recentSurgery ? '🔴' : '✅'} Recent Surgery</div>
                    </div>
                    {selectedClient.knownGeneralAllergies && (
                       <div className="mt-4 p-3 bg-red-50 text-red-800 rounded-lg border border-red-200">
                          <span className="font-bold block text-xs uppercase mb-1">Known Allergies:</span>
                          {selectedClient.knownGeneralAllergies}
                       </div>
                    )}
                 </div>
              )}
              {activeTab === "Prefs" && (
                 <div className="space-y-4 text-sm">
                    <h3 className="font-bold text-primary border-b border-gray-100 pb-2">Service Preferences & History</h3>
                    <div className="grid grid-cols-1 gap-3">
                       <div><span className="text-gray-500 block text-xs font-semibold uppercase">Preferred Services</span>{selectedClient.preferredServices || 'None'}</div>
                       <div><span className="text-gray-500 block text-xs font-semibold uppercase">Preferred Staff</span>{selectedClient.preferredStaff || 'Any'}</div>
                       <div><span className="text-gray-500 block text-xs font-semibold uppercase">Budget Range</span>{selectedClient.budgetRange || 'N/A'}</div>
                       
                       <div className="mt-4">
                           <span className="text-gray-500 block text-xs font-semibold uppercase">Badges / Tags</span>
                           <div className="flex flex-wrap gap-2 mt-1">
                              {selectedClient.bridalClient && <span className="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded-md">Bridal Client</span>}
                              {selectedClient.regularClient && <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md">Regular</span>}
                              {selectedClient.kidsClients && <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md">Kids/Family</span>}
                              {selectedClient.discountEligible && <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-md">Discount Eligible</span>}
                           </div>
                       </div>
                    </div>
                 </div>
              )}
           </div>
        </div>
      ) : (
        <div className="w-full md:w-80 bg-slate-50 rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center justify-center text-gray-400">
           <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
           <p>Select a client to view details</p>
        </div>
      )}

      {/* Add Client / Edit Client Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
              <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-slate-50 shrink-0">
                 <div>
                    <h3 className="text-xl font-bold text-gray-900">Add New Client</h3>
                    <p className="text-sm text-gray-500">Fill in comprehensive client details.</p>
                 </div>
                 <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-full p-1.5 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              
              <div className="flex border-b border-gray-200 shrink-0 bg-white px-2 overflow-x-auto hide-scrollbar">
                 {["Basic", "Skin Profile", "Hair Profile", "Nails", "Health & Safety", "Preferences", "Optional"].map((tab) => (
                    <button key={tab} type="button" onClick={() => setModalTab(tab)} className={`px-4 py-3 text-sm font-bold border-b-2 whitespace-nowrap transition-colors ${modalTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-800'}`}>
                       {tab}
                    </button>
                 ))}
              </div>

              <form id="addClientForm" onSubmit={handleAddClient} className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
                 {modalTab === "Basic" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label><input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number *</label><input type="text" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp Number</label><input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Date of Birth</label><input type="date" name="birthday" value={formData.birthday} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
                          <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none">
                             <option>Female</option><option>Male</option><option>Other</option>
                          </select>
                       </div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Occupation</label><input type="text" name="occupation" value={formData.occupation} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div className="col-span-1 md:col-span-2"><label className="block text-sm font-semibold text-gray-700 mb-1">Address</label><input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" /></div>
                       <div className="col-span-1 md:col-span-2"><label className="block text-sm font-semibold text-gray-700 mb-1">Notes</label><textarea name="notes" value={formData.notes} onChange={handleInputChange} rows="3" className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none"></textarea></div>
                    </div>
                 )}

                 {modalTab === "Skin Profile" && (
                    <div className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                             <label className="block text-sm font-semibold text-gray-700 mb-2">Skin Type</label>
                             <select name="skinType" value={formData.skinType} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none">
                                <option>Normal</option><option>Oily</option><option>Dry</option><option>Combination</option><option>Sensitive</option>
                             </select>
                          </div>
                          <div className="flex flex-col gap-2">
                             <label className="flex items-center space-x-2 mt-7"><input type="checkbox" name="allergyProne" checked={formData.allergyProne} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Allergy Prone</span></label>
                             <label className="flex items-center space-x-2"><input type="checkbox" name="sensitiveSkin" checked={formData.sensitiveSkin} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Extremely Sensitive Skin</span></label>
                          </div>
                       </div>
                       <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Skin Problems (Select multiple)</label>
                          <div className="flex flex-wrap gap-3">
                             {["Acne / Pimples", "Pigmentation", "Dark spots", "Wrinkles", "Sun tan"].map(prob => (
                                <label key={prob} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                                   <input type="checkbox" checked={formData.skinProblems.includes(prob)} onChange={()=>handleArrayChange('skinProblems', prob)} className="w-4 h-4 text-primary rounded" /> <span className="text-sm">{prob}</span>
                                </label>
                             ))}
                          </div>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Known Skin Allergies</label><input type="text" name="knownSkinAllergies" value={formData.knownSkinAllergies} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none" placeholder="e.g. Vitamin C, Teatree..." /></div>
                          <div><label className="block text-sm font-semibold text-gray-700 mb-1">Reaction to bleach/facial</label><input type="text" name="reactionHistory" value={formData.reactionHistory} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none" /></div>
                       </div>
                       <div className="flex gap-6">
                           <label className="flex items-center space-x-2"><input type="checkbox" name="usingSkinMedicine" checked={formData.usingSkinMedicine} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Using skin medicine</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="dermatologist" checked={formData.dermatologist} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Under Dermatologist treatment</span></label>
                       </div>
                    </div>
                 )}

                 {modalTab === "Hair Profile" && (
                    <div className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          <div><label className="block text-sm font-semibold text-gray-700 mb-2">Hair Type</label><select name="hairType" value={formData.hairType} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"><option>Straight</option><option>Wavy</option><option>Curly</option><option>Frizzy</option></select></div>
                          <div><label className="block text-sm font-semibold text-gray-700 mb-2">Hair Condition</label><select name="hairCondition" value={formData.hairCondition} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"><option>Normal</option><option>Dry</option><option>Oily</option><option>Damaged</option><option>Colored</option><option>Chemically treated</option></select></div>
                          <div><label className="block text-sm font-semibold text-gray-700 mb-2">Scalp Condition</label><select name="scalpCondition" value={formData.scalpCondition} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"><option>Normal</option><option>Dandruff</option><option>Hair fall</option><option>Sensitive scalp</option><option>Itchy scalp</option></select></div>
                       </div>
                       <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Previous Treatments</label>
                          <div className="flex flex-wrap gap-3">
                             {["Color", "Rebonding", "Keratin", "Smoothening", "Henna", "Perm"].map(trt => (
                                <label key={trt} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                                   <input type="checkbox" checked={formData.previousTreatments.includes(trt)} onChange={()=>handleArrayChange('previousTreatments', trt)} className="w-4 h-4 text-primary rounded" /> <span className="text-sm">{trt}</span>
                                </label>
                             ))}
                          </div>
                       </div>
                       <div>
                           <label className="flex items-center space-x-2 mt-2"><input type="checkbox" name="allergicToDye" checked={formData.allergicToDye} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm font-bold text-red-600">Allergic to hair dye?</span></label>
                       </div>
                    </div>
                 )}

                 {modalTab === "Nails" && (
                    <div className="space-y-6">
                       <div><label className="block text-sm font-semibold text-gray-700 mb-2">Nail Condition</label><select name="nailCondition" value={formData.nailCondition} onChange={handleInputChange} className="w-full md:w-1/2 border border-gray-300 rounded-lg p-2.5 text-sm"><option>Normal</option><option>Weak</option><option>Broken</option><option>Fungal infection</option></select></div>
                       <div className="flex flex-col gap-4">
                           <label className="flex items-center space-x-2"><input type="checkbox" name="nailSensitive" checked={formData.nailSensitive} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Sensitive to gel / polish</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="skinCracks" checked={formData.skinCracks} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm">Skin cracks / Heel cracks</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="nailDiabetes" checked={formData.nailDiabetes} onChange={handleInputChange} className="w-4 h-4 text-primary rounded border-gray-300" /> <span className="text-sm font-bold text-red-600">Diabetes (Important for Pedicure)</span></label>
                       </div>
                    </div>
                 )}

                 {modalTab === "Health & Safety" && (
                    <div className="space-y-6">
                       <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Known General Allergies (cream/color/wax/medicine)</label>
                          <input type="text" name="knownGeneralAllergies" value={formData.knownGeneralAllergies} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none" placeholder="List all general allergies..." />
                       </div>
                       <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-3 text-red-600">Health Conditions (Please check all that apply)</label>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {[
                                 { id: 'asthma', label: 'Asthma' }, { id: 'diabetes', label: 'Diabetes' }, { id: 'highBP', label: 'High Blood Pressure' },
                                 { id: 'pregnancy', label: 'Pregnancy' }, { id: 'skinDisease', label: 'Skin Disease' }, { id: 'takingMedicine', label: 'Taking Medicine' },
                                 { id: 'recentSurgery', label: 'Recent Surgery' }, { id: 'sensitiveToPain', label: 'Sensitive to Pain/Heat/Wax' }
                              ].map(h => (
                                 <label key={h.id} className="flex items-center space-x-2 bg-white p-3 rounded-lg border border-red-100 hover:bg-red-50 cursor-pointer transition-colors">
                                    <input type="checkbox" name={h.id} checked={formData[h.id]} onChange={handleInputChange} className="w-4 h-4 text-red-600 rounded border-red-300" /> <span className="text-sm">{h.label}</span>
                                 </label>
                              ))}
                           </div>
                       </div>
                    </div>
                 )}

                 {modalTab === "Preferences" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div className="col-span-1 md:col-span-2"><label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Services</label><input type="text" name="preferredServices" value={formData.preferredServices} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" placeholder="e.g. Gel Nails, Layer Cut" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Staff</label><input type="text" name="preferredStaff" value={formData.preferredStaff} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Products</label><input type="text" name="preferredProducts" value={formData.preferredProducts} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" placeholder="e.g. Loreal, OPI" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Budget Range</label><input type="text" name="budgetRange" value={formData.budgetRange} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" placeholder="e.g. Rs 5000 - 15000" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Time of Day</label><input type="text" name="preferredTime" value={formData.preferredTime} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" placeholder="e.g. Morning, Weekends" /></div>
                       <div className="col-span-1 md:col-span-2 flex gap-6 mt-2">
                           <label className="flex items-center space-x-2"><input type="checkbox" name="bridalClient" checked={formData.bridalClient} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-bold text-pink-700">Bridal Client</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="regularClient" checked={formData.regularClient} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-bold text-green-700">Regular Client</span></label>
                       </div>
                    </div>
                 )}

                 {modalTab === "Optional" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Wedding Date</label><input type="date" name="weddingDate" value={formData.weddingDate} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" /></div>
                       <div><label className="block text-sm font-semibold text-gray-700 mb-1">Event Date</label><input type="date" name="eventDate" value={formData.eventDate} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm" /></div>
                       <div className="col-span-1 md:col-span-2 flex flex-col gap-4 bg-white p-4 rounded-lg border border-gray-200 mt-2">
                           <label className="flex items-center space-x-2"><input type="checkbox" name="kidsClients" checked={formData.kidsClients} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-semibold">Kids / Family Clients</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="packageMember" checked={formData.packageMember} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-semibold text-purple-700">Package Member</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="vipClient" checked={formData.vipClient} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-semibold text-yellow-700">VIP Client</span></label>
                           <label className="flex items-center space-x-2"><input type="checkbox" name="discountEligible" checked={formData.discountEligible} onChange={handleInputChange} className="w-4 h-4 text-primary rounded" /> <span className="text-sm font-semibold">Discount Eligible</span></label>
                       </div>
                    </div>
                 )}
              </form>

              <div className="p-5 border-t border-gray-200 bg-slate-50 shrink-0 flex justify-end gap-3">
                 <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 hover:bg-gray-200 transition-colors">Cancel</button>
                 <button type="submit" form="addClientForm" className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold hover:bg-primary-hover shadow-sm transition-colors">Save Client</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
