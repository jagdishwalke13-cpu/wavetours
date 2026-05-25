import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, DollarSign, Briefcase, Activity, CheckCircle, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export function AdminDashboard() {
  const chartData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 7000 },
    { name: 'Jun', revenue: 8500 },
  ];

  const recentBookings = [
    { id: '#1023', name: 'Alia Bhatt', package: 'Manali Magic', amount: '₹8,799', method: 'UPI', status: 'Confirmed' },
    { id: '#1024', name: 'Ranbir Kapoor', package: 'God\'s Own Kerala', amount: '₹14,500', method: 'Credit Card', status: 'Pending' },
    { id: '#1025', name: 'Deepika P.', package: 'Paradise Kashmir', amount: '₹18,999', method: 'Debit Card', status: 'Confirmed' },
  ];

  const leads = [
    { name: 'Rahul Sharma', phone: '+91 98765 43210', destination: 'Manali Magic', date: 'Today, 10:30 AM' },
    { name: 'Neha Singh', phone: '+91 87654 32109', destination: 'Kerala', date: 'Today, 09:15 AM' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 lg:p-12 relative overflow-hidden">
       {/* Background accents */}
       <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-400/5 rounded-full blur-3xl -ml-40 -mt-40 pointer-events-none"></div>

       <div className="max-w-7xl mx-auto relative z-10">
          <header className="mb-12 flex justify-between items-end">
             <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Admin Overview</h1>
                <p className="text-gray-500">Welcome back, Super Admin.</p>
             </div>
             <div className="hidden sm:flex items-center gap-3">
                <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium border border-gray-200 shadow-sm text-gray-700">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div> System Live
                </span>
             </div>
          </header>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
             <MetricCard title="Total Revenue" value="₹1,24,500" icon={<DollarSign className="text-primary" />} trend="+12.5%" />
             <MetricCard title="Active Bookings" value="48" icon={<Briefcase className="text-blue-500" />} trend="+4.2%" />
             <MetricCard title="New Leads" value="12" icon={<Activity className="text-amber-500" />} trend="Today" neutral />
             <MetricCard title="Total Visitors" value="8,402" icon={<Users className="text-emerald-500" />} trend="+18.1%" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
             {/* Chart */}
             <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue Overview</h2>
                <div className="h-[300px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={chartData}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} dy={10} />
                       <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} dx={-10} />
                       <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                       <Bar dataKey="revenue" fill="#DC143C" radius={[6, 6, 0, 0]} barSize={40} />
                     </BarChart>
                   </ResponsiveContainer>
                </div>
             </div>

             {/* Notifications & Mockup */}
             <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                   <Smartphone className="text-primary" size={20} /> Automated Alerts
                </h2>
                <p className="text-sm text-gray-500 mb-6">Live preview of customer notifications triggered upon booking.</p>
                
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 flex flex-col justify-end border border-gray-100/50">
                   {/* WhatsApp Mockup */}
                   <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="bg-[#E7FFDB] text-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm text-sm relative self-start max-w-[90%]"
                   >
                     <p className="font-semibold text-gray-900 mb-1">Wave Tours Bot</p>
                     Hi <span className="font-medium text-primary">John</span>, your booking for 🏔️ <strong>Manali Magic</strong> is confirmed! 🎉<br/><br/>
                     Your itinerary & invoice are attached below. Need help? Just reply to this chat.
                     <span className="block text-[10px] text-gray-500 text-right mt-2">10:32 AM ✓✓</span>
                   </motion.div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Recent Bookings */}
             <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100">
                   <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                      <thead>
                         <tr className="bg-gray-50/50">
                            <th className="py-4 px-6 text-sm font-semibold text-gray-500">Customer</th>
                            <th className="py-4 px-6 text-sm font-semibold text-gray-500">Amount</th>
                            <th className="py-4 px-6 text-sm font-semibold text-gray-500">Status</th>
                         </tr>
                      </thead>
                      <tbody>
                         {recentBookings.map((b, i) => (
                           <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                              <td className="py-4 px-6">
                                 <p className="font-medium text-gray-900">{b.name}</p>
                                 <p className="text-xs text-gray-500">{b.package}</p>
                              </td>
                              <td className="py-4 px-6 font-medium">{b.amount}</td>
                              <td className="py-4 px-6">
                                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    b.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                 }`}>
                                    {b.status}
                                 </span>
                              </td>
                           </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>

             {/* Hot Leads */}
             <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center">
                   <h2 className="text-xl font-bold text-gray-900">Pre-Booking Leads</h2>
                   <span className="bg-red-100 text-primary px-3 py-1 rounded-full text-xs font-bold">HOT</span>
                </div>
                <div className="p-0 flex-1">
                   {leads.map((lead, i) => (
                      <div key={i} className="p-6 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                         <div>
                            <p className="font-bold text-gray-900">{lead.name}</p>
                            <p className="text-sm text-gray-500">{lead.phone}</p>
                            <p className="text-xs text-primary font-medium mt-1">{lead.destination}</p>
                         </div>
                         <button className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition-colors">
                            <CheckCircle size={18} />
                         </button>
                      </div>
                   ))}
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend, neutral }: { title: string, value: string, icon: React.ReactNode, trend: string, neutral?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity group-hover:scale-110 transform duration-500 origin-center">
        {icon}
      </div>
      <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900 mb-4">{value}</h3>
      <div className="flex items-center gap-2 text-sm font-medium">
         <span className={`px-2 py-0.5 rounded-md ${neutral ? 'bg-gray-100 text-gray-600' : 'bg-green-50 text-green-600'}`}>
           {trend}
         </span>
         <span className="text-gray-400 font-normal">vs last month</span>
      </div>
    </motion.div>
  );
}
