"use client";
import { useAppContext } from "../context/AppContext";
import { useState } from "react";
import Link from 'next/link';

export function AuthWrapper({ children }) {
  const { currentUser, login, isLoaded, salonName, logout, appointments } = useAppContext();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!currentUser) {
     const handleLogin = (e) => {
        e.preventDefault();
        if (login(username, password)) {
           setError("");
        } else {
           setError("Invalid username or password");
        }
     };

     return (
        <div className="min-h-screen w-full flex items-center justify-center p-6 bg-slate-50">
           <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
              <h2 className="text-2xl font-bold text-center mb-6">Login to {salonName}</h2>
              {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
              <form onSubmit={handleLogin} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input type="text" value={username} onChange={e => setUsername(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none" />
                 </div>
                 <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-hover transition-colors">Login</button>
              </form>
           </div>
        </div>
     );
  }
  
  // Search Logic
  const searchResult = search.length > 3 ? appointments.find(a => a.id.toLowerCase() === search.toLowerCase()) : null;

  return (
      <div className="min-h-screen bg-slate-50 flex w-full">
        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`w-60 bg-white border-r border-gray-200 h-screen fixed top-0 left-0 z-50 flex flex-col transition-transform transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold text-xl overflow-hidden whitespace-nowrap overflow-ellipsis flex justify-between items-center">
            {salonName}
            <button className="md:hidden text-gray-500 hover:text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto w-full" onClick={() => setIsMobileMenuOpen(false)}>
            <Link href="/" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Dashboard</Link>
            <Link href="/appointments" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Appointments</Link>
            <Link href="/clients" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Clients</Link>
            <Link href="/services" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Services</Link>
            <Link href="/billing" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Billing</Link>
            <Link href="/cash-bank" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Cash/Bank</Link>
            <Link href="/expenses" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Expenses</Link>
            <Link href="/inventory" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Inventory</Link>
            <Link href="/purchases" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Purchases</Link>
            <Link href="/bridal" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Bridal Bookings</Link>
            <Link href="/reports" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Reports</Link>
            <Link href="/settings" className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">Settings</Link>
            {currentUser?.role === 'superadmin' && (
               <Link href="/superadmin" className="block px-4 py-2 mt-4 rounded-lg bg-yellow-50 text-yellow-700 font-bold border border-yellow-200">Super Admin</Link>
            )}
          </nav>
          <div className="p-4 border-t border-gray-200">
             <button onClick={logout} className="w-full text-left px-4 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg">Logout</button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 md:ml-60 flex flex-col min-h-screen w-full relative">
          <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10">
            <div className="flex items-center">
              <button onClick={() => setIsMobileMenuOpen(true)} className="mr-3 md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <h2 className="font-semibold text-gray-900 hidden sm:block w-32">Dashboard</h2>
            </div>
            
            <div className="flex-1 max-w-md mx-4 relative">
               <input 
                 type="text" 
                 value={search}
                 onChange={e => setSearch(e.target.value)}
                 placeholder="Search Service No (e.g. SRV-10...)" 
                 className="w-full bg-slate-50 border border-gray-200 rounded-lg px-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary text-sm shadow-inner"
               />
               {search.length > 3 && (
                 <div className="absolute top-10 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50">
                    {searchResult ? (
                       <div>
                         <p className="font-bold text-gray-900 text-sm">Found: {searchResult.client} ({searchResult.service})</p>
                         <p className="text-xs text-gray-500 mt-1">{searchResult.date} at {searchResult.time}</p>
                       </div>
                    ) : (
                       <p className="text-sm text-gray-500">No appointment found for {search}</p>
                    )}
                 </div>
               )}
            </div>

            <div className="flex items-center space-x-3 w-32 justify-end">
               <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-gray-900 leading-tight">{currentUser.username}</p>
                  <p className="text-xs text-gray-500 capitalize">{currentUser.role}</p>
               </div>
               <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold uppercase flex-shrink-0">
                 {currentUser.username[0]}
               </div>
            </div>
          </header>

          <main className="p-6 flex-1 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </div>
      </div>
  );
}
