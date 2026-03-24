"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const defaultServices = [
  { id: "S-HAIR-1", name: "Hair Cut", price: "Rs 1,500", duration: "30m", category: "Hair", color: "purple" },
  { id: "S-HAIR-2", name: "Hair Trim", price: "Rs 1,000", duration: "20m", category: "Hair", color: "purple" },
  { id: "S-HAIR-3", name: "Step Cut", price: "Rs 1,800", duration: "40m", category: "Hair", color: "purple" },
  { id: "S-HAIR-4", name: "Layer Cut", price: "Rs 2,000", duration: "45m", category: "Hair", color: "purple" },
  { id: "S-HAIR-5", name: "U Cut / V Cut", price: "Rs 1,500", duration: "30m", category: "Hair", color: "purple" },
  { id: "S-HAIR-6", name: "Blow Dry", price: "Rs 800", duration: "20m", category: "Hair", color: "purple" },
  { id: "S-HAIR-7", name: "Hair Setting", price: "Rs 1,200", duration: "30m", category: "Hair", color: "purple" },
  { id: "S-HAIR-8", name: "Ironing", price: "Rs 1,500", duration: "40m", category: "Hair", color: "purple" },
  { id: "S-HAIR-9", name: "Curling", price: "Rs 2,000", duration: "45m", category: "Hair", color: "purple" },
  { id: "S-HAIR-10", name: "Oil Massage", price: "Rs 1,000", duration: "30m", category: "Hair", color: "purple" },
  { id: "S-HAIR-11", name: "Hair Spa", price: "Rs 3,000", duration: "1h", category: "Hair", color: "purple" },
  { id: "S-HAIR-12", name: "Deep Conditioning", price: "Rs 2,500", duration: "45m", category: "Hair", color: "purple" },
  { id: "S-HAIR-13", name: "Keratin Treatment", price: "Rs 10,000", duration: "2h", category: "Hair", color: "purple" },
  { id: "S-HAIR-14", name: "Smoothening", price: "Rs 8,000", duration: "2h", category: "Hair", color: "purple" },
  { id: "S-HAIR-15", name: "Rebonding", price: "Rs 12,000", duration: "3h", category: "Hair", color: "purple" },
  { id: "S-HAIR-16", name: "Hair Coloring", price: "Rs 5,000", duration: "2h", category: "Hair", color: "purple" },
  { id: "S-HAIR-17", name: "Root Touch Up", price: "Rs 2,000", duration: "1h", category: "Hair", color: "purple" },
  { id: "S-HAIR-18", name: "Highlights", price: "Rs 6,000", duration: "2h", category: "Hair", color: "purple" },
  
  { id: "S-NAILS-1", name: "Manicure", price: "Rs 1,500", duration: "45m", category: "Nails", color: "pink" },
  { id: "S-NAILS-2", name: "Pedicure", price: "Rs 2,000", duration: "1h", category: "Nails", color: "pink" },
  { id: "S-NAILS-3", name: "Spa Pedicure", price: "Rs 3,000", duration: "1.5h", category: "Nails", color: "pink" },
  { id: "S-NAILS-4", name: "Nail Art", price: "Rs 1,500", duration: "30m", category: "Nails", color: "pink" },
  { id: "S-NAILS-5", name: "Gel Polish", price: "Rs 2,500", duration: "45m", category: "Nails", color: "pink" },
  { id: "S-NAILS-6", name: "Nail Extension", price: "Rs 5,000", duration: "2h", category: "Nails", color: "pink" },

  { id: "S-FACE-1", name: "Clean Up", price: "Rs 1,500", duration: "30m", category: "Face", color: "yellow" },
  { id: "S-FACE-2", name: "Normal Facial", price: "Rs 2,500", duration: "1h", category: "Face", color: "yellow" },
  { id: "S-FACE-3", name: "Gold Facial", price: "Rs 4,000", duration: "1.5h", category: "Face", color: "yellow" },
  { id: "S-FACE-4", name: "Acne Facial", price: "Rs 3,500", duration: "1h", category: "Face", color: "yellow" },
  { id: "S-FACE-5", name: "Bleach", price: "Rs 1,000", duration: "20m", category: "Face", color: "yellow" },

  { id: "S-WAX-1", name: "Eyebrow Threading", price: "Rs 200", duration: "10m", category: "Threading/Waxing", color: "pink" },
  { id: "S-WAX-2", name: "Upper Lip Threading", price: "Rs 150", duration: "5m", category: "Threading/Waxing", color: "pink" },
  { id: "S-WAX-3", name: "Full Face Threading", price: "Rs 800", duration: "20m", category: "Threading/Waxing", color: "pink" },
  { id: "S-WAX-4", name: "Full Arms Waxing", price: "Rs 1,200", duration: "30m", category: "Threading/Waxing", color: "pink" },
  { id: "S-WAX-5", name: "Full Legs Waxing", price: "Rs 2,000", duration: "45m", category: "Threading/Waxing", color: "pink" },

  { id: "S-MAKEUP-1", name: "Party Makeup", price: "Rs 3,500", duration: "1h", category: "Makeup", color: "yellow" },
  { id: "S-MAKEUP-2", name: "HD Makeup", price: "Rs 8,000", duration: "1.5h", category: "Makeup", color: "yellow" },
  { id: "S-MAKEUP-3", name: "Saree Draping", price: "Rs 1,500", duration: "30m", category: "Makeup", color: "yellow" },

  { id: "S-BRIDAL-1", name: "Bridal Dressing", price: "Rs 15,000", duration: "3h", category: "Bridal", color: "yellow" },
  { id: "S-BRIDAL-2", name: "Full Bridal Package", price: "Rs 45,000", duration: "5h", category: "Bridal", color: "yellow" },
  { id: "S-BRIDAL-3", name: "Trial Bridal", price: "Rs 5,000", duration: "2h", category: "Bridal", color: "yellow" },
  
  { id: "S-BODY-1", name: "Body Massage", price: "Rs 4,000", duration: "1h", category: "Body", color: "purple" },
  { id: "S-BODY-2", name: "Body Scrub", price: "Rs 3,000", duration: "45m", category: "Body", color: "purple" },

  { id: "S-EXTRA-1", name: "Eyelash Extension", price: "Rs 6,000", duration: "2h", category: "Extra", color: "pink" },
  { id: "S-EXTRA-2", name: "Eyebrow Shape", price: "Rs 500", duration: "15m", category: "Extra", color: "pink" },

  { id: "S-OTHER-1", name: "Home Visit Bridal", price: "Rs 50,000", duration: "5h", category: "Other", color: "purple" },
  { id: "S-OTHER-2", name: "Package Deals", price: "Rs 10,000", duration: "3h", category: "Other", color: "purple" }
];

const defaultExpenses = [
  { id: "E-1", date: "10 Mar 2026", category: "Product", amount: "Rs 1,500", note: "Loreal Shampoo 2L" },
  { id: "E-2", date: "11 Mar 2026", category: "Rent", amount: "Rs 10,000", note: "March Shop Rent" },
  { id: "E-3", date: "12 Mar 2026", category: "Electricity", amount: "Rs 3,000", note: "CEB Bill Feb" },
  { id: "E-4", date: "12 Mar 2026", category: "Tools", amount: "Rs 2,500", note: "New hair dryer" },
];

const defaultTransactions = [
  { id: "T-1", date: "10 Mar", type: "Income", amount: "Rs 5,000", note: "Makeup - Samanthi", method: "Cash", color: "green" },
  { id: "T-2", date: "10 Mar", type: "Expense", amount: "Rs 1,000", note: "Shampoo Refill", method: "Cash", color: "red" },
  { id: "T-3", date: "11 Mar", type: "Income", amount: "Rs 15,000", note: "Bridal Advance", method: "Bank", color: "green" },
  { id: "T-4", date: "12 Mar", type: "Transfer", amount: "Rs 5,000", note: "Deposit to Bank", method: "Bank", color: "blue" },
];

const defaultInventory = [
  { id: "I-1", name: "Loreal Shampoo", category: "Wash", qty: 5, min: 2, status: "Good" },
  { id: "I-2", name: "Hair Color (Brown)", category: "Color", qty: 3, min: 2, status: "Low" },
  { id: "I-3", name: "Nail Polish (Red)", category: "Nails", qty: 2, min: 1, status: "Low" },
  { id: "I-4", name: "Face Mask Kit", category: "Face", qty: 0, min: 2, status: "Out" },
  { id: "I-5", name: "Hair Gel", category: "Styling", qty: 12, min: 4, status: "Good" },
];

const defaultPurchases = [
  { id: "P-1", date: "12 Mar 2026", product: "Hair Color (Brown)", qty: 5, cost: "Rs 3,500", total: "Rs 17,500" },
  { id: "P-2", date: "15 Mar 2026", product: "Nail Polish Kit", qty: 2, cost: "Rs 2,000", total: "Rs 4,000" },
];

const defaultBridalBookings = [
  { id: "B-1", name: "Nadee Perera", date: "20 May 2026", time: "05:00 AM", package: "Gold Package", advance: "Rs 10,000", balance: "Rs 40,000", location: "Home" },
  { id: "B-2", name: "Lakshmi Silva", date: "15 Jun 2026", time: "04:30 AM", package: "Silver Package", advance: "Rs 5,000", balance: "Rs 25,000", location: "Hotel" },
];

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [salonName, setSalonName] = useState("Salon Shimmer");
  const [theme, setTheme] = useState("purple");
  const [whatsapp, setWhatsapp] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  
  const [users, setUsers] = useState([
     { username: "user", password: "user", role: "admin" },
     { username: "admin", password: "password", role: "admin" },
     { username: "superadmin85", password: "1234@Com", role: "superadmin" }
  ]);
  
  const [appointments, setAppointments] = useState([
     { id: "SRV-1001", date: "2026-03-21", time: "10:00 AM", service: "Hair Cut", client: "Nimal", color: "purple", phone: "0771234567" },
  ]);

  const [clients, setClients] = useState([
     { 
       id: "C-1",
       name: "Nimal Perera", 
       phone: "0771234567", 
       lastVisit: "10 Feb 2026", 
       spent: "Rs 15,000", 
       notes: "Prefers short sides.", 
       birthday: "2000-03-22",
       // Details
       whatsapp: "0771234567", address: "Colombo", gender: "Male", occupation: "Engineer",
       skinType: "Normal", skinProblems: ["Acne / Pimples"], skinAllergies: "", usingSkinMedicine: false, dermatologist: false,
       hairType: "Straight", hairCondition: "Normal", scalpCondition: "Normal", previousTreatments: [], allergicToDye: false,
       nailCondition: "Normal", nailSensitive: false, skinCracks: false, nailDiabetes: false,
       knownAllergies: "", asthma: false, diabetes: false, highBP: false, pregnancy: false, skinDisease: false, takingMedicine: false, recentSurgery: false, sensitiveToPain: false,
       preferredServices: "Hair Cut", preferredStaff: "Any", preferredProducts: "", budgetRange: "", bridalClient: false, regularClient: true,
       weddingDate: "", eventDate: "", kidsClients: false, packageMember: false, vipClient: false, discountEligible: true
     },
  ]);

  const [services, setServices] = useState(defaultServices);
  const [expenses, setExpenses] = useState(defaultExpenses);
  const [transactions, setTransactions] = useState(defaultTransactions);
  const [inventory, setInventory] = useState(defaultInventory);
  const [purchases, setPurchases] = useState(defaultPurchases);
  const [bridalBookings, setBridalBookings] = useState(defaultBridalBookings);

  useEffect(() => {
     /* eslint-disable */
     const stored = localStorage.getItem("salonData");
     if (stored) {
        try {
           const parsed = JSON.parse(stored);
           if (parsed.salonName) setSalonName(parsed.salonName);
           if (parsed.theme) setTheme(parsed.theme);
           if (parsed.whatsapp) setWhatsapp(parsed.whatsapp);
           if (parsed.currentUser) setCurrentUser(parsed.currentUser);
           if (parsed.users) setUsers(parsed.users);
           if (parsed.appointments) setAppointments(parsed.appointments);
           if (parsed.clients) setClients(parsed.clients);
           if (parsed.expenses) setExpenses(parsed.expenses);
           if (parsed.transactions) setTransactions(parsed.transactions);
           if (parsed.inventory) setInventory(parsed.inventory);
           if (parsed.purchases) setPurchases(parsed.purchases);
           if (parsed.bridalBookings) setBridalBookings(parsed.bridalBookings);
        } catch (e) {}
     }
     setIsLoaded(true);
  }, []);

  useEffect(() => {
     if (!isLoaded) return;
     localStorage.setItem("salonData", JSON.stringify({
        salonName, theme, whatsapp, currentUser, users, appointments, clients, services, expenses, transactions, inventory, purchases, bridalBookings
     }));
     document.documentElement.className = `theme-${theme}`;
  }, [salonName, theme, whatsapp, currentUser, users, appointments, clients, services, expenses, transactions, inventory, purchases, bridalBookings, isLoaded]);

  const login = (username, password) => {
     const user = users.find(u => u.username === username && u.password === password);
     if (user) {
        setCurrentUser(user);
        return true;
     }
     return false;
  };

  const logout = () => {
     setCurrentUser(null);
     window.location.href = "/";
  };
  
  const addAppointment = (app) => {
     setAppointments([...appointments, app]);
  };
  
  const updateAppointment = (id, updatedData) => {
     setAppointments(appointments.map(a => a.id === id ? { ...a, ...updatedData } : a));
  };

  const deleteAppointment = (id) => {
     setAppointments(appointments.filter(a => a.id !== id));
  };
  
  const addUser = (user) => {
     setUsers([...users, user]);
  };

  const addService = (service) => {
     setServices([...services, { ...service, id: `S-${Date.now()}` }]);
  };
  const updateService = (id, updatedData) => {
     setServices(services.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };
  const deleteService = (id) => {
     setServices(services.filter(s => s.id !== id));
  };

  return (
    <AppContext.Provider value={{
       salonName, setSalonName,
       theme, setTheme,
       whatsapp, setWhatsapp,
       currentUser, login, logout,
       users, addUser,
       appointments, addAppointment, updateAppointment, deleteAppointment,
       clients, setClients,
       services, addService, updateService, deleteService,
       expenses, setExpenses,
       transactions, setTransactions,
       inventory, setInventory,
       purchases, setPurchases,
       bridalBookings, setBridalBookings,
       isLoaded
    }}>
       {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
