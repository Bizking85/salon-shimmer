"use client";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function Settings() {
  const { salonName, setSalonName, users, currentUser } = useAppContext();
  const [activeTab, setActiveTab] = useState("salon");
  const [success, setSuccess] = useState("");

  const handleSave = (e) => {
     e.preventDefault();
     setSuccess("Settings saved successfully!");
     setTimeout(() => setSuccess(""), 3000);
  };

  const handleDownloadBackup = () => {
     const data = localStorage.getItem("salonData");
     if (!data) return alert("No data to backup!");
     const blob = new Blob([data], { type: "application/json" });
     const url = URL.createObjectURL(blob);
     const a = document.createElement("a");
     a.href = url;
     a.download = `salon_backup_${new Date().toISOString().split('T')[0]}.json`;
     document.body.appendChild(a);
     a.click();
     document.body.removeChild(a);
     URL.revokeObjectURL(url);
  };

  const handleReset = () => {
     if (currentUser?.role !== 'superadmin') {
        alert("Action Denied: Only Super Admin can factory reset the application data.");
        return;
     }
     if (window.confirm("WARNING: This will permanently delete all local data, appointments, and clients (User accounts will be preserved)! Are you absolutely sure?")) {
        const stored = localStorage.getItem("salonData");
        let preservedUsers = users;
        let preservedCurrent = currentUser;
        
        if (stored) {
           try {
              const parsed = JSON.parse(stored);
              if (parsed.users) preservedUsers = parsed.users;
              if (parsed.currentUser) preservedCurrent = parsed.currentUser;
           } catch (e) {}
        }
        
        localStorage.removeItem("salonData");
        localStorage.setItem("salonData", JSON.stringify({ users: preservedUsers, currentUser: preservedCurrent }));
        window.location.reload();
     }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8">
         <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
         <p className="text-sm text-gray-500 mt-1">Configure your salon application preferences.</p>
      </div>

      {success && (
         <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 font-medium shadow-sm mb-4">
            {success}
         </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="grid grid-cols-1 md:grid-cols-4 min-h-[500px]">
            {/* Setting Tabs */}
            <div className="bg-slate-50 border-r border-gray-200 p-6 flex flex-col space-y-2">
               <button onClick={() => setActiveTab("salon")} className={`text-left px-4 py-2.5 font-medium rounded-lg transition-colors ${activeTab === 'salon' ? 'bg-primary-100 text-primary-hover font-bold' : 'text-gray-600 hover:bg-gray-100'}`}>Salon Details</button>
               <button onClick={() => setActiveTab("preferences")} className={`text-left px-4 py-2.5 font-medium rounded-lg transition-colors ${activeTab === 'preferences' ? 'bg-primary-100 text-primary-hover font-bold' : 'text-gray-600 hover:bg-gray-100'}`}>Preferences</button>
               <button onClick={() => setActiveTab("staff")} className={`text-left px-4 py-2.5 font-medium rounded-lg transition-colors ${activeTab === 'staff' ? 'bg-primary-100 text-primary-hover font-bold' : 'text-gray-600 hover:bg-gray-100'}`}>Staff & Roles</button>
               <button onClick={() => setActiveTab("backup")} className={`text-left px-4 py-2.5 font-medium rounded-lg transition-colors ${activeTab === 'backup' ? 'bg-primary-100 text-primary-hover font-bold' : 'text-gray-600 hover:bg-gray-100'}`}>Backup / Restore</button>
            </div>

            {/* Application Form */}
            <div className="col-span-3 p-8">
               
               {/* 1. Salon Details */}
               {activeTab === 'salon' && (
                 <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Salon Details</h2>
                    <form onSubmit={handleSave} className="space-y-6 max-w-lg">
                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Salon Name</label>
                          <input 
                            type="text" 
                            value={salonName} 
                            onChange={e => setSalonName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary" 
                          />
                       </div>

                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Owner Name</label>
                          <input 
                            type="text" 
                            defaultValue="Nishadi Chiranga" 
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary" 
                          />
                       </div>

                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                             <input 
                               type="text" 
                               defaultValue="07XXXXXXXX" 
                               className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                             <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                                <option>LKR (Rs)</option>
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                             </select>
                          </div>
                       </div>
                       
                       <div className="pt-6">
                          <button type="submit" className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-sm w-full">
                             Save Changes
                          </button>
                       </div>
                    </form>
                 </div>
               )}

               {/* 2. Preferences */}
               {activeTab === 'preferences' && (
                 <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">System Preferences</h2>
                    <form onSubmit={handleSave} className="space-y-6 max-w-lg">
                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                          <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                             <option>English</option>
                             <option>Sinhala</option>
                          </select>
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                          <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                             <option>Asia/Colombo (IST)</option>
                             <option>UTC</option>
                          </select>
                       </div>
                       <div className="flex items-center mt-6">
                          <input type="checkbox" id="noti1" defaultChecked className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2" />
                          <label htmlFor="noti1" className="ml-2 text-sm font-medium text-gray-900">Enable Email Notifications</label>
                       </div>
                       <div className="flex items-center mt-2">
                          <input type="checkbox" id="noti2" defaultChecked className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2" />
                          <label htmlFor="noti2" className="ml-2 text-sm font-medium text-gray-900">Enable Desktop Notifications</label>
                       </div>

                       <div className="pt-6">
                          <button type="submit" className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-sm w-full">
                             Save Preferences
                          </button>
                       </div>
                    </form>
                 </div>
               )}

               {/* 3. Staff & Roles */}
               {activeTab === 'staff' && (
                 <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Staff & Roles</h2>
                    <p className="text-sm text-gray-500 mb-6">Manage system administrators and staff access. (New admins can be created in the Super Admin panel)</p>
                    
                    <div className="space-y-3">
                       {users.filter(u => currentUser?.role === 'superadmin' || u.role !== 'superadmin').map((u, i) => (
                          <div key={i} className="flex justify-between items-center bg-slate-50 border border-gray-200 p-4 rounded-lg">
                             <div>
                                <p className="font-bold text-gray-900">{u.username}</p>
                                <p className="text-xs text-gray-500 mt-1 capitalize">{u.role} Role</p>
                                {currentUser?.role === 'superadmin' && (
                                   <p className="text-xs font-mono text-red-600 mt-1 bg-red-50 inline-block px-2 py-0.5 rounded border border-red-100">Pwd: {u.password}</p>
                                )}
                             </div>
                             <span className="bg-green-100 text-green-800 px-3 py-1 text-xs font-bold rounded-full">Active</span>
                          </div>
                       ))}
                    </div>
                 </div>
               )}

               {/* 4. Backup & Restore */}
               {activeTab === 'backup' && (
                 <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Data Management</h2>
                     <div className="space-y-6">
                       <div className="bg-gray-50 p-6 border border-gray-200 rounded-lg">
                          <h3 className="text-base font-bold text-gray-900 mb-2">Export Data Backup</h3>
                          <p className="text-sm text-gray-600 mb-4">Download all your clients, services, and transactions as a JSON backup file to keep your data safe offline.</p>
                          <button onClick={handleDownloadBackup} className="text-sm font-bold text-white bg-gray-900 px-6 py-2.5 rounded-lg shadow-sm hover:bg-black transition-colors">Download Backup</button>
                       </div>
                       
                       <div className="bg-red-50 p-6 border border-red-200 rounded-lg">
                          <h3 className="text-base font-bold text-red-900 mb-2">Factory Reset</h3>
                          <p className="text-sm text-red-700 mb-4">Warning: This will permanently delete all local data, appointments, and clients from the browser state.</p>
                          <button onClick={handleReset} className="text-sm font-bold text-red-700 border border-red-300 bg-white px-6 py-2.5 rounded-lg shadow-sm hover:bg-red-50 transition-colors">Reset Application</button>
                       </div>
                    </div>
                 </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
}
