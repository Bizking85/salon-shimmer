"use client";
import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";

export default function SuperAdmin() {
  const { 
     salonName, setSalonName, 
     theme, setTheme, 
     whatsapp, setWhatsapp, 
     users, addUser,
     currentUser 
  } = useAppContext();

  // Form states
  const [newAdminUser, setNewAdminUser] = useState("");
  const [newAdminPass, setNewAdminPass] = useState("");
  const [success, setSuccess] = useState("");

  if (currentUser?.role !== "superadmin") {
     return <div className="p-8 text-center text-red-500 font-bold">Access Denied: Super Admin Only</div>;
  }

  const handleSaveSettings = (e) => {
     e.preventDefault();
     setSuccess("Global settings saved successfully!");
     setTimeout(() => setSuccess(""), 3000);
  };

  const handleAddAdmin = (e) => {
     e.preventDefault();
     if (!newAdminUser || !newAdminPass) return;
     addUser({ username: newAdminUser, password: newAdminPass, role: "admin" });
     setNewAdminUser("");
     setNewAdminPass("");
     setSuccess(`Admin '${newAdminUser}' added successfully!`);
     setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="mb-8">
         <h1 className="text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>
         <p className="text-sm text-gray-500 mt-1">Global application settings and administrative access.</p>
      </div>

      {success && (
         <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 font-medium shadow-sm">
            {success}
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Global Settings */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Branding & Features</h2>
            
            <form onSubmit={handleSaveSettings} className="space-y-5">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Salon Name</label>
                  <input 
                    type="text" 
                    value={salonName}
                    onChange={(e) => setSalonName(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" 
                  />
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Color Theme Preset</label>
                  <div className="flex space-x-3">
                     <button type="button" onClick={() => setTheme('purple')} className={`w-12 h-12 rounded-full bg-purple-600 border-4 focus:outline-none ${theme === 'purple' ? 'border-gray-900 shadow-lg' : 'border-transparent'}`}></button>
                     <button type="button" onClick={() => setTheme('pink')} className={`w-12 h-12 rounded-full bg-pink-600 border-4 focus:outline-none ${theme === 'pink' ? 'border-gray-900 shadow-lg' : 'border-transparent'}`}></button>
                     <button type="button" onClick={() => setTheme('blue')} className={`w-12 h-12 rounded-full bg-blue-600 border-4 focus:outline-none ${theme === 'blue' ? 'border-gray-900 shadow-lg' : 'border-transparent'}`}></button>
                     <button type="button" onClick={() => setTheme('green')} className={`w-12 h-12 rounded-full bg-emerald-600 border-4 focus:outline-none ${theme === 'green' ? 'border-gray-900 shadow-lg' : 'border-transparent'}`}></button>
                  </div>
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Notification Number</label>
                  <p className="text-xs text-gray-500 mb-2">Used for sending automated messages (e.g., 94771234567)</p>
                  <input 
                    type="text" 
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="e.g. 94771234567"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" 
                  />
               </div>

               <div className="pt-4">
                  <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors">
                     Save Settings
                  </button>
               </div>
            </form>
         </div>

         {/* Access Management */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Admin Access Management</h2>
            
            <form onSubmit={handleAddAdmin} className="space-y-4 mb-6 bg-slate-50 p-4 rounded-xl border border-gray-200">
               <h3 className="font-semibold text-gray-800 text-sm">Assign New Admin</h3>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <input 
                       type="text" 
                       placeholder="Username" 
                       value={newAdminUser}
                       onChange={e => setNewAdminUser(e.target.value)}
                       required
                       className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" 
                     />
                  </div>
                  <div>
                     <input 
                       type="password" 
                       placeholder="Password" 
                       value={newAdminPass}
                       onChange={e => setNewAdminPass(e.target.value)}
                       required
                       className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" 
                     />
                  </div>
               </div>
               <button type="submit" className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-black transition-colors text-sm">
                  Create Admin
               </button>
            </form>

            <div className="flex-1 overflow-y-auto">
               <h3 className="font-semibold text-gray-800 text-sm mb-3">Existing Users</h3>
               <div className="space-y-2">
                  {users.map((u, i) => (
                     <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg bg-white">
                        <div>
                           <p className="font-bold text-gray-900 text-sm">{u.username}</p>
                           <p className="text-xs text-gray-500 capitalize">{u.role}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-bold rounded ${u.role === 'superadmin' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                           Active
                        </span>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
