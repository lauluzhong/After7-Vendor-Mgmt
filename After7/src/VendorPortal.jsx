import React, { useState, useMemo } from 'react';
import { 
  Users, Calendar, BarChart3, MessageCircle, Plus, 
  Search, Filter, MapPin, ChevronRight, CheckCircle, 
  Clock, DollarSign, Phone, FileText, X, LayoutGrid,
  Sparkles, Loader2, Send, Instagram, Truck, Zap,
  Table as TableIcon, Armchair, List, AlignJustify,
  RefreshCw, UserPlus, ArrowRightCircle
} from 'lucide-react';

// --- GEMINI CONFIGURATION ---
const apiKey = ""; // API Key will be injected by the environment

// --- MOCK DATA ---
const INITIAL_VENDORS = [
  { 
    id: 1, 
    name: "Burger Bros", 
    pic: "Alex Tan", 
    phone: "60123456789", 
    instagram: "burger.bros.my",
    category: "Food", 
    subCategory: "Mains", 
    type: "Food Truck", 
    orgType: "Profit",
    status: "Active", 
    religion: "Christian", 
    openness: "High", 
    carPlate: "WVP 1234",
    defaultLogistics: { tables: 0, chairs: 0, plugs: 1 }, 
    notes: "Great guys, strictly halal meat.", 
    history: [2, 4] 
  },
  { 
    id: 2, 
    name: "Vintage Vibes", 
    pic: "Sarah Lee", 
    phone: "60198765432", 
    instagram: "vintage.vibes_kl",
    category: "Retail", 
    subCategory: "Goods", 
    type: "Indoor Vendor",
    orgType: "Profit",
    status: "Active", 
    religion: "Buddhist", 
    openness: "Neutral", 
    carPlate: "VBA 9988",
    defaultLogistics: { tables: 2, chairs: 2, plugs: 0 },
    notes: "Needs 2 tables usually.", 
    history: [1, 2, 3] 
  },
  { 
    id: 3, 
    name: "Kopi Kaki", 
    pic: "Rahim", 
    phone: "60112233445", 
    instagram: "kopikaki",
    category: "Beverage", 
    subCategory: "Coffee", 
    type: "Indoor Vendor",
    orgType: "Profit",
    status: "Active", 
    religion: "Muslim", 
    openness: "Low", 
    carPlate: "BGA 1122",
    defaultLogistics: { tables: 1, chairs: 2, plugs: 2 },
    notes: "Needs 2 plugs for grinder and machine.", 
    history: [4] 
  },
  { 
    id: 4, 
    name: "Crafty Hands", 
    pic: "Mei Ling", 
    phone: "60166677788", 
    instagram: "crafty.hands",
    category: "Retail", 
    subCategory: "Goods", 
    type: "Indoor Vendor",
    orgType: "NGO",
    status: "Lead", 
    leadStatus: "New", // New, Contacted, No Reply, Dead
    religion: "Free Thinker", 
    openness: "Medium", 
    carPlate: "",
    defaultLogistics: { tables: 1, chairs: 1, plugs: 0 },
    notes: "Scraped from Instagram.", 
    history: [] 
  },
  { 
    id: 5, 
    name: "Satay King", 
    pic: "Aziz", 
    phone: "60177788899", 
    instagram: "satayking.real",
    category: "Food", 
    subCategory: "Mains", 
    type: "Outdoor Vendor",
    orgType: "Profit",
    status: "Active", 
    religion: "Muslim", 
    openness: "Neutral", 
    carPlate: "WA 8899",
    defaultLogistics: { tables: 1, chairs: 2, plugs: 1 },
    notes: "Smoke heavy, keep near edge.", 
    history: [1, 3] 
  },
  { 
    id: 6, 
    name: "Scoop Dreams", 
    pic: "Jenny", 
    phone: "60133344455", 
    instagram: "scoop.dreams",
    category: "Food", 
    subCategory: "Desserts", 
    type: "Indoor Vendor",
    orgType: "Ministry",
    status: "Active", 
    religion: "Christian", 
    openness: "High", 
    carPlate: "JKA 5544",
    defaultLogistics: { tables: 1, chairs: 1, plugs: 1 },
    notes: "Need freezer power.", 
    history: [] 
  },
  { 
    id: 7, 
    name: "Leather Works", 
    pic: "David", 
    phone: "60199988877", 
    instagram: "leather.works.co",
    category: "Retail", 
    subCategory: "Goods", 
    type: "Indoor Vendor",
    orgType: "Profit",
    status: "Active", 
    religion: "Free Thinker", 
    openness: "Low", 
    carPlate: "PPA 1234",
    defaultLogistics: { tables: 1, chairs: 1, plugs: 0 },
    notes: "Quiet guy.", 
    history: [] 
  },
  { 
    id: 8, 
    name: "Neon lights Co", 
    pic: "Sarah", 
    phone: "60111112222", 
    instagram: "neon.lights.my",
    category: "Retail", 
    subCategory: "Goods", 
    type: "Indoor Vendor", 
    orgType: "Profit",
    status: "Lead", 
    leadStatus: "Contacted", 
    religion: "N/A", 
    openness: "Neutral", 
    history: [] 
  }
];

const INITIAL_EVENTS = [
  { id: 1, name: "After7 - Jan 2024", date: "2024-01-26", status: "Completed", vendorIds: [2, 5] },
  { id: 2, name: "After7 - Feb 2024", date: "2024-02-23", status: "Completed", vendorIds: [1, 2] },
  { id: 3, name: "After7 - Mar 2024", date: "2024-03-29", status: "Completed", vendorIds: [2, 5] },
  { id: 4, name: "After7 - Apr 2024", date: "2024-04-26", status: "Planning", 
    assignments: [
      { 
        vendorId: 1, 
        location: "CarPark", 
        status: "Confirmed", 
        items: "Special Beef Burger", 
        appliances: "Grill, Generator",
        arrivalTime: "4:30 PM",
        depositAmount: 100,
        logistics: { tables: 0, chairs: 2, plugs: 0 } 
      },
      { 
        vendorId: 3, 
        location: "Concourse 1", 
        status: "Requested", 
        items: "Iced Latte, Cold Brew",
        appliances: "Espresso Machine, Grinder",
        arrivalTime: "5:00 PM",
        depositAmount: 0,
        logistics: { tables: 1, chairs: 2, plugs: 2 }
      },
      { 
        vendorId: 2, 
        location: "Concourse 2", 
        status: "Deposit Paid", 
        items: "Vintage Shirts, Jeans",
        appliances: "None",
        arrivalTime: "5:30 PM",
        depositAmount: 100,
        logistics: { tables: 2, chairs: 2, plugs: 0 }
      }
    ] 
  },
];

const LOCATIONS = ["Concourse 1", "Concourse 2", "CarPark", "Entrance"];

// --- COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    yellow: "bg-amber-100 text-amber-700",
    purple: "bg-purple-100 text-purple-700",
    gray: "bg-slate-100 text-slate-700",
    red: "bg-red-100 text-red-700",
    pink: "bg-pink-100 text-pink-700",
    orange: "bg-orange-100 text-orange-700"
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[color] || colors.gray}`}>
      {children}
    </span>
  );
};

export default function VendorPortal() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [selectedEventId, setSelectedEventId] = useState(null);
  
  // Selection State
  const [selectedVendorId, setSelectedVendorId] = useState(null); 
  const [selectedAssignment, setSelectedAssignment] = useState(null); 

  const [viewLayout, setViewLayout] = useState("board");
  const [vendorViewMode, setVendorViewMode] = useState("active"); // 'active' or 'lead'
  
  // AI / Drafter State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  
  // Existing Vendor AI Draft - UPDATED STATE STRUCTURE
  const [messageDraft, setMessageDraft] = useState({ 
    isOpen: false, 
    step: 'input', // 'input' | 'generating' | 'result'
    userPrompt: "",
    generatedText: "",
    vendor: null, 
    evtDate: null
  });
  
  // New Lead Invite Draft
  const [inviteDraft, setInviteDraft] = useState({ isOpen: false, vendor: null, date: "" });
  
  // Add To Event Modal
  const [addToEventModal, setAddToEventModal] = useState({ isOpen: false, vendor: null });

  // -- HELPER FUNCTIONS --
  const getVendor = (id) => vendors.find(v => v.id === id);
  const getEvent = (id) => events.find(e => e.id === id);

  const activeVendorsCount = vendors.filter(v => v.status === "Active").length;
  const leadVendorsCount = vendors.filter(v => v.status === "Lead").length;
  const sortedByFreq = [...vendors].sort((a,b) => b.history.length - a.history.length).slice(0, 5);

  const updateLeadStatus = (id, newStatus) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, leadStatus: newStatus } : v));
  };

  const handleAddToEvent = (vendorId, eventId, location) => {
    const event = events.find(e => e.id === parseInt(eventId));
    if (!event) return;

    const newAssignment = {
      vendorId: vendorId,
      location: location || "Unassigned",
      status: "Requested",
      items: "TBD",
      appliances: "None",
      arrivalTime: "TBD",
      depositAmount: 0,
      logistics: { tables: 1, chairs: 2, plugs: 0 }
    };

    const updatedEvent = {
      ...event,
      assignments: [...(event.assignments || []), newAssignment]
    };

    setEvents(events.map(e => e.id === parseInt(eventId) ? updatedEvent : e));
    setAddToEventModal({ isOpen: false, vendor: null });
    alert(`Successfully added to ${event.name}!`);
  };

  const callGemini = async (prompt) => {
    setIsAiLoading(true);
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error connecting to AI service.";
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerateSuggestions = async (evt) => {
    const currentAssignments = evt.assignments || [];
    const assignedIds = currentAssignments.map(a => a.vendorId);
    
    const assignedDetails = currentAssignments.map(a => {
      const v = getVendor(a.vendorId);
      return `${v.name} (${v.category})`;
    }).join(", ");

    const availableVendors = vendors
      .filter(v => v.status === 'Active' && !assignedIds.includes(v.id))
      .map(v => `${v.id}: ${v.name} (${v.category} - ${v.subCategory})`)
      .join("\n");

    const prompt = `
      I am organizing an event called "After7". 
      Current lineup: [${assignedDetails}].
      
      Goal: Create a balanced mix of Food, Beverage, and Retail.
      
      Available Active Vendors:
      ${availableVendors}
      
      Task: Suggest 2 best vendors from the Available list to add to this event to balance the mix.
      Explain why in 1 short sentence for each.
      
      Format the response as JSON:
      [
        { "id": 123, "reason": "..." },
        { "id": 456, "reason": "..." }
      ]
      Do not include markdown formatting or backticks. Just raw JSON.
    `;

    const result = await callGemini(prompt);
    try {
      const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
      setAiSuggestions(JSON.parse(cleanJson));
    } catch (e) {
      console.error("Failed to parse AI JSON", e);
      alert("AI suggestion failed. Try again.");
    }
  };

  // UPDATED: Open Modal first, don't generate immediately
  const openAiDraftModal = (vendor, evtDate, contextOrStatus) => {
    let initialPrompt = "";
    
    // Pre-fill prompt based on status if available
    if (contextOrStatus === 'Requested') initialPrompt = "Invite them to join the event.";
    else if (contextOrStatus === 'Confirmed') initialPrompt = "Remind them gently to pay the deposit.";
    else if (contextOrStatus === 'Deposit Paid') initialPrompt = "Confirm their slot receipt.";

    setMessageDraft({ 
      isOpen: true, 
      step: 'input',
      userPrompt: initialPrompt,
      generatedText: "",
      vendor: vendor, 
      evtDate: evtDate
    });
  };

  // UPDATED: Actually call Gemini based on user input
  const handleGenerateDraft = async () => {
    if (!messageDraft.userPrompt.trim()) return;

    setMessageDraft(prev => ({ ...prev, step: 'generating' }));
    
    const { vendor, evtDate, userPrompt } = messageDraft;

    const prompt = `
      Write a WhatsApp message to a vendor named ${vendor.pic} (Vendor: ${vendor.name}).
      Event: After7 ${evtDate ? `on ${evtDate}` : ''}.
      Goal/Context: ${userPrompt}
      Tone: Friendly, casual, energetic. Use emojis.
      Length: Short (under 50 words).
      Start with "Hi ${vendor.pic.split(' ')[0]}!"
    `;

    const text = await callGemini(prompt);
    setMessageDraft(prev => ({ 
      ...prev, 
      step: 'result', 
      generatedText: text 
    }));
  };

  const generateInviteTemplate = (vendor, date) => {
    return `Hello! I'm reaching out from an event called After7. I was looking through your Instagram profile, and thought it would be a great addition to have ${vendor.name} as one of our vendors.

Would you be interested to join us on ${date}? It's on a Saturday evening, held at Dream Centre, PJ (no rental fee required) 😊`;
  };

  // --- REUSABLE SUB-COMPONENTS ---

  const VendorDetailModal = ({ vendorId, assignment, onClose, evtDate }) => {
    const vendor = getVendor(vendorId);
    if (!vendor) return null;

    const data = assignment ? { ...vendor, ...assignment } : vendor;
    const isEventContext = !!assignment;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {isEventContext && <Badge color="blue">{data.location}</Badge>}
                <Badge color={data.status === 'Active' ? 'green' : data.status === 'Lead' ? 'yellow' : 'blue'}>{data.status}</Badge>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{data.name}</h2>
              <div className="flex gap-3 text-sm text-slate-500 mt-1">
                 <span>{data.category} ({data.subCategory})</span>
                 <span>•</span>
                 <span>{data.type}</span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-slate-400" />
            </button>
          </div>
          
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {isEventContext && (
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> This Event Details
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-blue-700/70">Menu Item</span>
                      <span className="font-medium text-blue-900 text-right">{data.items}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700/70">Arrival Time</span>
                      <span className="font-medium text-blue-900">{data.arrivalTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700/70">Appliances</span>
                      <span className="font-medium text-blue-900 text-right">{data.appliances || 'None'}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-blue-200">
                      <span className="text-blue-700/70">Deposit Status</span>
                      <div className="text-right">
                         <div className="font-bold text-blue-900">RM {data.depositAmount}</div>
                         <div className="text-xs text-blue-600">{data.status}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Contact & Profile</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">PIC Name</span>
                    <span className="font-medium">{data.pic}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Phone</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{data.phone}</span>
                      <a href={`https://wa.me/${data.phone}`} target="_blank" rel="noreferrer" className="text-green-600 hover:text-green-700">
                        <MessageCircle size={16} />
                      </a>
                    </div>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Instagram</span>
                    <a href={`https://instagram.com/${data.instagram}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-medium text-pink-600 hover:underline">
                      <Instagram size={14} /> @{data.instagram}
                    </a>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Car Plate</span>
                    <span className="font-medium font-mono bg-slate-100 px-1 rounded">{data.carPlate || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
               <div>
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Logistics Required</h3>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-center">
                       <div className="text-xs text-slate-500 mb-1">Tables</div>
                       <div className="font-bold text-lg text-slate-700">{isEventContext ? data.logistics?.tables : data.defaultLogistics?.tables}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-center">
                       <div className="text-xs text-slate-500 mb-1">Chairs</div>
                       <div className="font-bold text-lg text-slate-700">{isEventContext ? data.logistics?.chairs : data.defaultLogistics?.chairs}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-center">
                       <div className="text-xs text-slate-500 mb-1">Points</div>
                       <div className="font-bold text-lg text-slate-700">{isEventContext ? data.logistics?.plugs : data.defaultLogistics?.plugs}</div>
                    </div>
                  </div>
               </div>

               <div>
                 <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Additional Info</h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-slate-500">Religion</span>
                      <span className="font-medium">{data.religion}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-slate-500">Openness</span>
                      <Badge color={data.openness === 'High' ? 'green' : data.openness === 'Low' ? 'red' : 'yellow'}>{data.openness}</Badge>
                    </div>
                    <div className="bg-amber-50 p-3 rounded-lg text-amber-800 text-xs leading-relaxed">
                      <span className="font-bold block mb-1">Notes:</span>
                      {data.notes}
                    </div>
                 </div>
               </div>
            </div>
          </div>
          
          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end gap-3">
             {isEventContext && (
               <>
                 <button 
                    onClick={() => openAiDraftModal(vendor, evtDate, data.status)}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-700"
                  >
                    <Sparkles size={16} className="text-purple-600" />
                    Draft Message
                 </button>
                 <button className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 text-white">
                    Edit Assignment
                 </button>
               </>
             )}
             {!isEventContext && (
               <button className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 text-white">
                  Edit Profile
               </button>
             )}
          </div>
        </div>
      </div>
    );
  };

  // -- MAIN COMPONENT SUB-VIEWS --

  const DashboardView = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-slate-500 text-sm font-medium">Total Vendors</div>
          <div className="text-2xl font-bold text-slate-900">{vendors.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-slate-500 text-sm font-medium">Active Pool</div>
          <div className="text-2xl font-bold text-blue-600">{activeVendorsCount}</div>
        </Card>
        <Card className="p-4">
          <div className="text-slate-500 text-sm font-medium">New Leads</div>
          <div className="text-2xl font-bold text-amber-600">{leadVendorsCount}</div>
        </Card>
        <Card className="p-4">
          <div className="text-slate-500 text-sm font-medium">Next Event</div>
          <div className="text-xl font-bold text-green-600">{events[3].date}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-slate-400" />
            Top Vendors (Frequency)
          </h3>
          <div className="space-y-3">
            {sortedByFreq.map((v, i) => (
              <div key={v.id} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 flex items-center justify-center bg-slate-200 rounded-full text-xs font-bold text-slate-600">{i + 1}</div>
                  <div>
                    <div className="font-medium text-slate-900">{v.name}</div>
                    <div className="text-xs text-slate-500">{v.category}</div>
                  </div>
                </div>
                <div className="font-semibold text-slate-700">{v.history.length} events</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const VendorDirectory = () => {
    const displayedVendors = vendors.filter(v => 
      vendorViewMode === 'active' ? v.status === 'Active' : v.status === 'Lead'
    );

    return (
      <div className="space-y-6">
        {/* Sub-Navigation for Vendors */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
          <div className="flex gap-4">
            <button 
              onClick={() => setVendorViewMode('active')}
              className={`pb-1 px-1 text-sm font-medium border-b-2 transition-colors ${vendorViewMode === 'active' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              Active Pool ({activeVendorsCount})
            </button>
            <button 
              onClick={() => setVendorViewMode('lead')}
              className={`pb-1 px-1 text-sm font-medium border-b-2 transition-colors ${vendorViewMode === 'lead' ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              New Leads ({leadVendorsCount})
            </button>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
             {vendorViewMode === 'lead' && (
               <button className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-200 transition-colors text-sm">
                 <RefreshCw size={16} /> Sync Sheets
               </button>
             )}
             <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm ml-auto">
               <Plus size={16} /> Add Manually
             </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder={`Search ${vendorViewMode === 'active' ? 'active vendors' : 'leads'}...`} 
            className="pl-10 w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Vendor List */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="p-4">Vendor</th>
                <th className="p-4 hidden md:table-cell">Contact</th>
                <th className="p-4">Tags</th>
                {vendorViewMode === 'lead' ? (
                   <th className="p-4">Lead Status</th>
                ) : (
                   <th className="p-4 hidden md:table-cell">History</th>
                )}
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedVendors.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 cursor-pointer" onClick={() => setSelectedVendorId(v.id)}>
                    <div className="font-medium text-slate-900">{v.name}</div>
                    <div className="text-slate-500 text-xs flex items-center gap-1">
                      <Instagram size={10} /> {v.instagram || 'N/A'}
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell cursor-pointer" onClick={() => setSelectedVendorId(v.id)}>
                    <div className="text-slate-900">{v.pic}</div>
                    <div className="text-slate-500 text-xs">{v.phone}</div>
                  </td>
                  <td className="p-4 cursor-pointer" onClick={() => setSelectedVendorId(v.id)}>
                    <div className="flex flex-wrap gap-1">
                      <Badge color={v.category === "Food" ? "green" : "purple"}>{v.category}</Badge>
                      {v.orgType === 'NGO' && <Badge color="yellow">NGO</Badge>}
                    </div>
                  </td>
                  
                  {vendorViewMode === 'lead' ? (
                    <td className="p-4">
                      <select 
                        value={v.leadStatus || "New"}
                        onChange={(e) => updateLeadStatus(v.id, e.target.value)}
                        className={`text-xs font-medium px-2 py-1 rounded-full border-none outline-none cursor-pointer
                          ${v.leadStatus === 'New' ? 'bg-blue-100 text-blue-800' : 
                            v.leadStatus === 'Contacted' ? 'bg-orange-100 text-orange-800' :
                            v.leadStatus === 'Dead' ? 'bg-slate-100 text-slate-500' : 'bg-red-100 text-red-800'}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="No Reply">No Reply</option>
                        <option value="Dead">Dead</option>
                      </select>
                    </td>
                  ) : (
                    <td className="p-4 hidden md:table-cell cursor-pointer" onClick={() => setSelectedVendorId(v.id)}>
                      <span className="font-medium text-slate-700">{v.history.length} events</span>
                    </td>
                  )}

                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                       {/* Universal: Add To Event */}
                       <button 
                         title="Add to Event"
                         onClick={() => setAddToEventModal({ isOpen: true, vendor: v })}
                         className="p-1.5 text-slate-500 hover:bg-slate-100 hover:text-green-600 rounded-lg transition-colors"
                       >
                         <UserPlus size={18} />
                       </button>

                       {/* Context Specific Actions */}
                       {vendorViewMode === 'active' ? (
                         <>
                           <button 
                             title="AI Message Draft"
                             onClick={() => openAiDraftModal(v, null, "")}
                             className="p-1.5 text-slate-500 hover:bg-slate-100 hover:text-purple-600 rounded-lg transition-colors"
                           >
                             <Sparkles size={18} />
                           </button>
                           <a href={`https://wa.me/${v.phone}`} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors">
                              <MessageCircle size={18} />
                           </a>
                         </>
                       ) : (
                         <>
                           <button 
                             title="Draft Invite"
                             onClick={() => setInviteDraft({ isOpen: true, vendor: v, date: "" })}
                             className="p-1.5 text-slate-500 hover:bg-slate-100 hover:text-purple-600 rounded-lg transition-colors"
                           >
                             <Sparkles size={18} />
                           </button>
                           <a href={`https://wa.me/${v.phone}`} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors">
                              <MessageCircle size={18} />
                           </a>
                           <a href={`https://instagram.com/${v.instagram}`} target="_blank" rel="noreferrer" className="p-1.5 text-slate-500 hover:bg-pink-50 hover:text-pink-600 rounded-lg transition-colors">
                              <Instagram size={18} />
                           </a>
                         </>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const EventManager = () => {
    if (selectedEventId) {
      const evt = getEvent(selectedEventId);
      const assigned = evt.assignments || [];
      
      const logistics = assigned.reduce((acc, curr) => {
        return {
          tables: acc.tables + (curr.logistics?.tables || 0),
          chairs: acc.chairs + (curr.logistics?.chairs || 0),
          plugs: acc.plugs + (curr.logistics?.plugs || 0),
          depositTotal: acc.depositTotal + (curr.depositAmount || 0)
        }
      }, { tables: 0, chairs: 0, plugs: 0, depositTotal: 0 });

      return (
        <div className="space-y-6 animate-in slide-in-from-right duration-300">
          {/* Event Header */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <button onClick={() => { setSelectedEventId(null); setAiSuggestions(null); }} className="flex items-center text-slate-500 hover:text-slate-900">
                <ChevronRight className="rotate-180 w-5 h-5 mr-1" />
                Back to Events
              </button>
              <div className="flex gap-2">
                 <div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium">
                   <button 
                     onClick={() => setViewLayout('board')}
                     className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-all ${viewLayout === 'board' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <LayoutGrid size={16} /> Board
                   </button>
                   <button 
                     onClick={() => setViewLayout('table')}
                     className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-all ${viewLayout === 'table' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <List size={16} /> Table
                   </button>
                 </div>
                 <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm">
                   <FileText size={16} /> Export
                 </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
               <div className="flex-1">
                  <h1 className="text-3xl font-bold text-slate-900">{evt.name}</h1>
                  <p className="text-slate-500 flex items-center gap-2 mt-1">
                    <Calendar size={16} /> {evt.date}
                  </p>
               </div>
               
               {/* Quick Logistics Stats */}
               <div className="flex gap-3">
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-center shadow-sm">
                     <div className="text-xs text-slate-500 font-bold uppercase flex items-center justify-center gap-1"><TableIcon size={12}/> Tables</div>
                     <div className="text-xl font-bold text-slate-800">{logistics.tables}</div>
                  </div>
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-center shadow-sm">
                     <div className="text-xs text-slate-500 font-bold uppercase flex items-center justify-center gap-1"><Armchair size={12}/> Chairs</div>
                     <div className="text-xl font-bold text-slate-800">{logistics.chairs}</div>
                  </div>
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-center shadow-sm">
                     <div className="text-xs text-slate-500 font-bold uppercase flex items-center justify-center gap-1"><Zap size={12}/> Power</div>
                     <div className="text-xl font-bold text-slate-800">{logistics.plugs}</div>
                  </div>
                  <div className="bg-green-50 border border-green-100 px-4 py-2 rounded-lg text-center shadow-sm">
                     <div className="text-xs text-green-600 font-bold uppercase flex items-center justify-center gap-1"><DollarSign size={12}/> Deposit</div>
                     <div className="text-xl font-bold text-green-800">{logistics.depositTotal}</div>
                  </div>
               </div>
            </div>
          </div>

          {/* RESTORED AI SUGGESTIONS SECTION */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
            <div className="flex items-center justify-between mb-2">
               <h3 className="font-semibold text-indigo-900 flex items-center gap-2">
                 <Sparkles className="w-4 h-4 text-indigo-600" />
                 AI Coordinator
               </h3>
               {!aiSuggestions && (
                 <button 
                    onClick={() => handleGenerateSuggestions(evt)}
                    disabled={isAiLoading}
                    className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
                  >
                    {isAiLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    Analyze & Suggest
                 </button>
               )}
            </div>
            {isAiLoading && <div className="text-sm text-indigo-600 animate-pulse">Analyzing event composition...</div>}
            {aiSuggestions && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2">
                {aiSuggestions.map((s, idx) => {
                  const v = getVendor(s.id);
                  if(!v) return null;
                  return (
                    <div key={idx} className="bg-white p-3 rounded-lg border border-indigo-100 flex justify-between items-center shadow-sm">
                      <div>
                        <div className="font-medium text-slate-900">{v.name}</div>
                        <div className="text-xs text-slate-500">{v.category} • {s.reason}</div>
                      </div>
                      <button className="text-indigo-600 hover:bg-indigo-50 p-1.5 rounded-lg">
                        <Plus size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* VIEW SWITCHER LOGIC */}
          {viewLayout === 'board' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
              {LOCATIONS.map(loc => {
                const vendorsInLoc = assigned.filter(a => a.location === loc);
                return (
                  <div key={loc} className="bg-slate-50 rounded-xl p-4 border border-slate-200 h-full">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-slate-700">{loc}</h3>
                      <span className="text-xs font-medium text-slate-400">{vendorsInLoc.length} Slots</span>
                    </div>
                    
                    <div className="space-y-3 min-h-[100px]">
                      {vendorsInLoc.map((assignment, idx) => {
                        const v = getVendor(assignment.vendorId);
                        return (
                          <div 
                            key={idx} 
                            onClick={() => setSelectedAssignment({ ...assignment, vendorId: v.id })}
                            className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 group cursor-pointer hover:border-blue-300 transition-colors"
                          >
                             <div className="flex justify-between items-start mb-2">
                                <span className="font-medium text-sm">{v.name}</span>
                                <Badge color={assignment.status === 'Confirmed' ? 'green' : assignment.status === 'Deposit Paid' ? 'blue' : 'yellow'}>
                                  {assignment.status}
                                </Badge>
                             </div>
                             <div className="text-xs text-slate-500 mb-1">
                                <span className="font-semibold text-slate-700">Selling:</span> {assignment.items}
                             </div>

                             {/* RESTORED ACTIONS */}
                             <div className="flex gap-2 mt-3 pt-3 border-t border-slate-50" onClick={(e) => e.stopPropagation()}>
                               <button
                                 onClick={() => openAiDraftModal(v, evt.date, assignment.status)}
                                 className="flex-1 flex items-center justify-center gap-1 bg-purple-50 text-purple-700 hover:bg-purple-100 py-1.5 rounded text-xs font-medium transition-colors"
                               >
                                 <Sparkles size={12} /> Draft
                               </button>
                               <a 
                                 href={`https://wa.me/${v.phone}`} 
                                 target="_blank"
                                 rel="noreferrer"
                                 className="px-2 flex items-center justify-center bg-green-50 text-green-700 hover:bg-green-100 py-1.5 rounded text-xs font-medium transition-colors"
                               >
                                 <MessageCircle size={14} />
                               </a>
                             </div>
                          </div>
                        )
                      })}
                      <button className="w-full py-2 border border-dashed border-slate-300 text-slate-500 rounded-lg hover:bg-slate-100 hover:text-slate-700 text-sm font-medium transition-colors">
                        + Add Vendor to {loc}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            /* --- TABLE VIEW --- */
            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-sm animate-in fade-in duration-300">
               <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200 whitespace-nowrap">
                    <tr>
                      <th className="p-4">Location</th>
                      <th className="p-4">Vendor</th>
                      <th className="p-4">Items</th>
                      <th className="p-4">Arrival</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assigned.map((a, idx) => {
                       const v = getVendor(a.vendorId);
                       return (
                         <tr key={idx} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelectedAssignment({ ...a, vendorId: v.id })}>
                           <td className="p-4 font-medium text-slate-700">{a.location}</td>
                           <td className="p-4"><div className="font-bold text-slate-900">{v.name}</div></td>
                           <td className="p-4 max-w-xs truncate">{a.items}</td>
                           <td className="p-4">{a.arrivalTime}</td>
                           <td className="p-4"><Badge color="blue">{a.status}</Badge></td>
                         </tr>
                       );
                    })}
                  </tbody>
               </table>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Events</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus size={18} /> New Event
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(evt => {
            const isCompleted = evt.status === "Completed";
            return (
              <div 
                key={evt.id} 
                onClick={() => !isCompleted && setSelectedEventId(evt.id)}
                className={`group bg-white rounded-xl border p-5 transition-all hover:shadow-md ${isCompleted ? 'border-slate-100 opacity-70' : 'border-slate-200 cursor-pointer hover:border-blue-300'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-blue-50 text-blue-700 p-2 rounded-lg">
                    <Calendar size={24} />
                  </div>
                  <Badge color={isCompleted ? "gray" : "green"}>{evt.status}</Badge>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{evt.name}</h3>
                <p className="text-slate-500 text-sm mb-4">{evt.date}</p>
                <div className="flex items-center gap-4 text-sm text-slate-600 border-t pt-4">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{evt.vendorIds ? evt.vendorIds.length : evt.assignments?.length || 0} Vendors</span>
                  </div>
                  {!isCompleted && (
                    <span className="text-blue-600 font-medium group-hover:translate-x-1 transition-transform ml-auto flex items-center">
                      Manage <ChevronRight size={16} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --- MAIN LAYOUT ---

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="text-2xl font-bold tracking-tight text-white">After7 Portal</div>
          <div className="text-xs text-slate-400 mt-1">Vendor Management System</div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-6">
          {[
            { id: "dashboard", icon: LayoutGrid, label: "Dashboard" },
            { id: "events", icon: Calendar, label: "Events" },
            { id: "vendors", icon: Users, label: "Vendors" },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSelectedEventId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">A7</div>
            <div>
              <div className="text-sm font-medium">Admin User</div>
              <div className="text-xs text-slate-400">Event Organizer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
           <span className="font-bold">After7 Portal</span>
           <button className="p-2"><Users /></button>
        </div>

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'vendors' && <VendorDirectory />}
            {activeTab === 'events' && <EventManager />}
          </div>
        </main>
      </div>

      {/* --- MODALS --- */}
      
      {/* 1. Generic Profile Modal (Directory) */}
      {selectedVendorId && !selectedAssignment && (
        <VendorDetailModal 
          vendorId={selectedVendorId} 
          onClose={() => setSelectedVendorId(null)} 
        />
      )}

      {/* 2. Event Assignment Modal (Event View) */}
      {selectedAssignment && (
        <VendorDetailModal 
          vendorId={selectedAssignment.vendorId} 
          assignment={selectedAssignment}
          evtDate={getEvent(selectedEventId)?.date}
          onClose={() => setSelectedAssignment(null)} 
        />
      )}

      {/* 3. Existing Vendor AI Message Drafter (UPDATED) */}
      {messageDraft.isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
             <div className="flex justify-between items-start mb-4">
               <h3 className="text-lg font-bold flex items-center gap-2">
                 <Sparkles className="w-5 h-5 text-purple-600" />
                 AI Assistant
               </h3>
               <button onClick={() => setMessageDraft({ ...messageDraft, isOpen: false })} className="text-slate-400 hover:text-slate-600">
                 <X size={20} />
               </button>
             </div>
             
             <div className="space-y-4">
               {/* STEP 1: INPUT */}
               {messageDraft.step === 'input' && (
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">
                     What would you like to communicate to {messageDraft.vendor?.name}?
                   </label>
                   <textarea 
                      placeholder="e.g. Ask them if they need more power sockets..."
                      className="w-full h-32 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-slate-700 text-sm mb-3"
                      value={messageDraft.userPrompt}
                      onChange={(e) => setMessageDraft({ ...messageDraft, userPrompt: e.target.value })}
                   />
                   <button 
                     onClick={handleGenerateDraft}
                     disabled={!messageDraft.userPrompt.trim()}
                     className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                   >
                     <Sparkles size={18} /> Generate Draft
                   </button>
                 </div>
               )}

               {/* STEP 2: GENERATING */}
               {messageDraft.step === 'generating' && (
                 <div className="py-8 flex flex-col items-center text-center text-slate-500">
                   <Loader2 className="w-8 h-8 animate-spin mb-2 text-purple-600" />
                   <p>Drafting the perfect message...</p>
                 </div>
               )}

               {/* STEP 3: RESULT */}
               {messageDraft.step === 'result' && (
                 <>
                    <textarea 
                      className="w-full h-32 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-slate-700"
                      value={messageDraft.generatedText}
                      onChange={(e) => setMessageDraft({ ...messageDraft, generatedText: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setMessageDraft({ ...messageDraft, step: 'input' })} // Go back to edit prompt
                        className="flex-1 bg-slate-100 text-slate-600 text-center py-3 rounded-lg font-medium hover:bg-slate-200 transition-colors"
                      >
                        Refine
                      </button>
                      <a 
                        href={messageDraft.vendor ? `https://wa.me/${messageDraft.vendor.phone}?text=${encodeURIComponent(messageDraft.generatedText)}` : '#'}
                        target="_blank" 
                        rel="noreferrer"
                        onClick={() => setMessageDraft({ ...messageDraft, isOpen: false })}
                        className="flex-1 bg-green-600 text-white text-center py-3 rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={20} />
                        Open in WhatsApp
                      </a>
                    </div>
                 </>
               )}
             </div>
          </div>
        </div>
      )}

      {/* 4. New Lead Invite Drafter (Template) */}
      {inviteDraft.isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
           <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-start mb-4">
                 <h3 className="text-lg font-bold">Draft Invite</h3>
                 <button onClick={() => setInviteDraft({ ...inviteDraft, isOpen: false })} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
              </div>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Event Date</label>
                    <input 
                      type="date" 
                      className="w-full p-2 border border-slate-300 rounded-lg"
                      value={inviteDraft.date}
                      onChange={(e) => setInviteDraft({ ...inviteDraft, date: e.target.value })}
                    />
                 </div>
                 {inviteDraft.date && (
                   <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-600 whitespace-pre-wrap">
                      {generateInviteTemplate(inviteDraft.vendor, inviteDraft.date)}
                   </div>
                 )}
                 <div className="grid grid-cols-2 gap-3 pt-2">
                    <a 
                      href={inviteDraft.vendor && inviteDraft.date ? `https://wa.me/${inviteDraft.vendor.phone}?text=${encodeURIComponent(generateInviteTemplate(inviteDraft.vendor, inviteDraft.date))}` : '#'}
                      target="_blank" 
                      rel="noreferrer"
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-white transition-colors ${inviteDraft.date ? 'bg-green-600 hover:bg-green-700' : 'bg-slate-300 cursor-not-allowed'}`}
                    >
                      <MessageCircle size={18} /> WhatsApp
                    </a>
                    <a 
                      href={inviteDraft.vendor ? `https://instagram.com/${inviteDraft.vendor.instagram}` : '#'}
                      target="_blank" 
                      rel="noreferrer"
                      onClick={() => {
                         alert("Message copied! opening Instagram...");
                         navigator.clipboard.writeText(generateInviteTemplate(inviteDraft.vendor, inviteDraft.date));
                      }}
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-white transition-colors ${inviteDraft.date ? 'bg-pink-600 hover:bg-pink-700' : 'bg-slate-300 cursor-not-allowed'}`}
                    >
                      <Instagram size={18} /> Instagram
                    </a>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* 5. Add To Event Modal */}
      {addToEventModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
           <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-start mb-4">
                 <h3 className="text-lg font-bold">Add to Event</h3>
                 <button onClick={() => setAddToEventModal({ ...addToEventModal, isOpen: false })} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
              </div>
              <p className="text-sm text-slate-500 mb-4">Select an upcoming event to add <strong>{addToEventModal.vendor?.name}</strong>.</p>
              
              <div className="space-y-2">
                 {events.filter(e => e.status !== 'Completed').map(evt => (
                    <button 
                      key={evt.id}
                      onClick={() => handleAddToEvent(addToEventModal.vendor.id, evt.id, "Unassigned")}
                      className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all text-left group"
                    >
                       <span className="font-medium">{evt.name}</span>
                       <ArrowRightCircle size={16} className="text-slate-300 group-hover:text-blue-500" />
                    </button>
                 ))}
                 {events.filter(e => e.status !== 'Completed').length === 0 && (
                   <div className="text-center text-slate-400 py-4">No upcoming events found.</div>
                 )}
              </div>
           </div>
        </div>
      )}

    </div>
  );
}
