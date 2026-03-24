"use client";
import { useAppContext } from "../context/AppContext";
import Link from 'next/link';

export default function Dashboard() {
  const { clients, appointments, salonName } = useAppContext();

  // Simple Birthday Logic matches
  const currentMonth = new Date().getMonth() + 1; // 1-12
  const currentDay = new Date().getDate();

  const birthdayClients = clients.filter(c => {
     if (!c.birthday) return false;
     const [, month, day] = c.birthday.split('-');
     // In a real app we might want to remind a day early, but exact match for now plus a buffer if desired
     // We will just show any birthday this month that hasn't passed OR specifically today
     return parseInt(month) === currentMonth;
  }).sort((a,b) => parseInt(a.birthday.split('-')[2]) - parseInt(b.birthday.split('-')[2])); // sort by day

  const getBirthdayWhatsAppLink = (client) => {
     const msg = `Happy Birthday ${client.name}! 🎉 Wishing you a fabulous day filled with joy and beauty! We'd love to treat you to a 10% discount on your next visit at ${salonName}. 💖 Let us pamper you!`;
     return `https://wa.me/${client.phone}?text=${encodeURIComponent(msg)}`;
  };

  const followups = clients.filter(c => c.lastVisit.includes('Feb') || c.lastVisit.includes('Jan'));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
         <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome to {salonName}</h1>
            <p className="text-gray-500 mt-1">Here&apos;s your overview for today, {new Date().toLocaleDateString('en-GB')}</p>
         </div>
      </div>

      {/* Stats row can be hardcoded for UI purposes or dynamic */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <StatCard title="Today Income" value="Rs 12,500" trend="+15%" positive />
         <StatCard title="Today Expense" value="Rs 2,300" trend="-5%" />
         <StatCard title="Cash Balance" value="Rs 5,000" />
         <StatCard title="Bank Balance" value="Rs 85,000" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
         {/* Appointments */}
         <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50">
               <h3 className="font-bold text-gray-900 text-lg">Today Appointments</h3>
               <Link href="/appointments" className="text-primary hover:text-primary-hover text-sm font-semibold">View All</Link>
            </div>
            <div className="p-5">
               <div className="space-y-4">
                  {appointments.slice(0, 4).map((app, i) => (
                     <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center space-x-4">
                           <div className={`w-2 h-10 rounded-full bg-${app.color}-500`}></div>
                           <div>
                              <p className="font-bold text-gray-900">{app.time}</p>
                              <p className="text-xs text-gray-500">{app.service}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="font-semibold text-gray-900">{app.client}</p>
                           <p className="text-xs text-gray-500">{app.id}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Reminders & Followups Widget */}
         <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-pink-200 overflow-hidden relative">
               <div className="absolute top-0 left-0 w-full h-1 bg-pink-500"></div>
               <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-pink-50/50">
                  <h3 className="font-bold text-gray-900 flex items-center">
                     <svg className="w-5 h-5 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V4a1 1 0 00-1-1H6a1 1 0 00-1 1v2a1 1 0 001 1h3zm5 0a1 1 0 001-1V4a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1h2zM3 12a1 1 0 011-1h2v4H4a1 1 0 01-1-1v-2zm12-1a1 1 0 011 1v2a1 1 0 01-1 1h-2v-4h2z" clipRule="evenodd" /></svg>
                     Upcoming Birthdays
                  </h3>
               </div>
               <div className="p-4 space-y-4 max-h-60 overflow-y-auto">
                  {birthdayClients.length > 0 ? birthdayClients.map((client, i) => (
                     <div key={i} className="flex justify-between items-center bg-white p-3 border border-pink-100 rounded-lg shadow-sm">
                        <div>
                           <p className="font-bold text-gray-900 text-sm">{client.name}</p>
                           <p className="text-xs text-pink-600 font-semibold">{client.birthday}</p>
                        </div>
                        <a href={getBirthdayWhatsAppLink(client)} target="_blank" rel="noopener noreferrer" className="bg-pink-100 text-pink-700 hover:bg-pink-200 p-2 rounded-lg transition-colors" title="Send WhatsApp Wish">
                           <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        </a>
                     </div>
                  )) : (
                     <div className="text-sm text-gray-500 text-center py-4">No birthdays this month</div>
                  )}
               </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-primary-100 overflow-hidden">
               <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-primary-50">
                  <h3 className="font-bold text-gray-900 flex items-center text-sm">
                     <svg className="w-4 h-4 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                     Client Follow-ups
                  </h3>
               </div>
               <div className="p-4">
                  <div className="space-y-3">
                     {followups.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                           <div>
                              <p className="font-semibold text-gray-900">{f.name}</p>
                              <p className="text-xs text-gray-500">Last: {f.lastVisit}</p>
                           </div>
                           <button className="text-primary font-bold text-xs hover:underline">Message</button>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, positive }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
       <h3 className="text-gray-500 font-medium text-sm">{title}</h3>
       <div className="mt-2 flex items-baseline gap-4">
          <h2 className="text-3xl font-bold text-gray-900">{value}</h2>
          {trend && (
             <span className={`text-sm font-bold ${positive ? 'text-green-600' : 'text-red-500'}`}>
                {trend}
             </span>
          )}
       </div>
    </div>
  );
}
