import React, { useMemo, useState } from 'react';

interface QueueItem {
  id: string;
  number: string;
  name: string;
  status: 'Waiting' | 'With Doctor' | 'Completed';
  priority: 'Normal' | 'Urgent';
  arrival: string;
  eta: string;
}

interface DoctorItem {
  id: string;
  name: string;
  specialization: string;
  status: 'Available' | 'Busy' | 'Off Duty';
  nextAvailable: string;
}

interface AppointmentItem {
  id: string;
  patient: string;
  date: string; // ISO
}

const statusBadgeClasses: Record<DoctorItem['status'], string> = {
  Available: 'bg-green-600/20 text-green-400 ring-1 ring-green-600/30',
  Busy: 'bg-yellow-600/20 text-yellow-300 ring-1 ring-yellow-600/30',
  'Off Duty': 'bg-red-600/20 text-red-400 ring-1 ring-red-600/30',
};

const Dashboard: React.FC = () => {
  const [queueFilter, setQueueFilter] = useState<'All' | QueueItem['status']>('All');
  const [queueSearch, setQueueSearch] = useState('');
  const [apptFilter, setApptFilter] = useState<'All' | 'Today' | 'This Week'>('All');
  const [apptSearch, setApptSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().slice(0, 10));

  const queueData = useMemo<QueueItem[]>(
    () => [
      { id: '1', number: 'A101', name: 'John Carter', status: 'Waiting', priority: 'Normal', arrival: '09:10 AM', eta: '15 min' },
      { id: '2', number: 'A102', name: 'Priya Nair', status: 'With Doctor', priority: 'Urgent', arrival: '09:20 AM', eta: '—' },
      { id: '3', number: 'A103', name: 'Diego Ramos', status: 'Waiting', priority: 'Normal', arrival: '09:25 AM', eta: '20 min' },
      { id: '4', number: 'A104', name: 'Sara Kim', status: 'Completed', priority: 'Normal', arrival: '08:55 AM', eta: '—' },
    ],
    []
  );

  const doctorData = useMemo<DoctorItem[]>(
    () => [
      { id: 'd1', name: 'Dr. Amelia Parker', specialization: 'Cardiologist', status: 'Available', nextAvailable: 'Now' },
      { id: 'd2', name: 'Dr. Kevin Shah', specialization: 'Dermatologist', status: 'Busy', nextAvailable: '10:45 AM' },
      { id: 'd3', name: 'Dr. Linh Nguyen', specialization: 'Pediatrician', status: 'Off Duty', nextAvailable: 'Tomorrow 9:00 AM' },
    ],
    []
  );

  const apptData = useMemo<AppointmentItem[]>(
    () => [
      { id: 'ap1', patient: 'Maya Singh', date: new Date().toISOString() },
      { id: 'ap2', patient: 'Chris Lee', date: new Date(Date.now() + 86400000).toISOString() },
      { id: 'ap3', patient: 'Alex Chen', date: new Date(Date.now() + 2 * 86400000).toISOString() },
    ],
    []
  );

  const filteredQueue = queueData.filter(q =>
    (queueFilter === 'All' || q.status === queueFilter) &&
    (q.name.toLowerCase().includes(queueSearch.toLowerCase()) || q.number.toLowerCase().includes(queueSearch.toLowerCase()))
  );

  const filteredAppts = apptData.filter(a => {
    const d = new Date(a.date);
    const today = new Date();
    const weekAhead = new Date();
    weekAhead.setDate(today.getDate() + 7);

    if (apptFilter === 'Today') {
      return d.toDateString() === today.toDateString();
    }
    if (apptFilter === 'This Week') {
      return d >= today && d <= weekAhead;
    }
    return true;
  }).filter(a => a.patient.toLowerCase().includes(apptSearch.toLowerCase()));

  return (
    <div className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 space-y-8">
        {/* Queue Management */}
        <section className="bg-card/90 backdrop-blur rounded-xl border border-gray-800 shadow-soft">
          <div className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-semibold">Queue Management</h2>
              <div className="flex w-full sm:w-auto items-center gap-3">
                <select
                  className="bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
                  value={queueFilter}
                  onChange={(e) => setQueueFilter(e.target.value as any)}
                >
                  <option>All</option>
                  <option>Waiting</option>
                  <option>With Doctor</option>
                  <option>Completed</option>
                </select>
                <input
                  className="ml-auto sm:ml-0 flex-1 sm:w-64 bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm placeholder-gray-400"
                  placeholder="Search patients or number"
                  value={queueSearch}
                  onChange={(e) => setQueueSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-4 divide-y divide-gray-800">
              {filteredQueue.map(item => (
                <div key={item.id} className="flex flex-col lg:grid lg:grid-cols-12 items-start gap-3 py-4">
                  <div className="lg:col-span-1 font-semibold">{item.number}</div>
                  <div className="lg:col-span-3">{item.name}</div>
                  <div className="lg:col-span-2 flex items-center gap-2">
                    <span className={
                      item.status === 'Waiting' ? 'inline-flex items-center gap-1 text-yellow-300' :
                      item.status === 'With Doctor' ? 'inline-flex items-center gap-1 text-blue-300' :
                      'inline-flex items-center gap-1 text-gray-400'
                    }>
                      <span className="w-2 h-2 rounded-full bg-current inline-block" />
                      {item.status}
                    </span>
                  </div>
                  <div className="lg:col-span-2 text-sm text-gray-300">
                    Arrived {item.arrival} • ETA {item.eta}
                  </div>
                  <div className="lg:col-span-2 flex items-center gap-2 w-full">
                    <select
                      className="bg-black border border-gray-700 rounded-lg px-2 py-1 text-sm w-full"
                      value={item.status}
                      onChange={() => {}}
                    >
                      <option>Waiting</option>
                      <option>With Doctor</option>
                      <option>Completed</option>
                    </select>
                    <select
                      className="bg-black border border-gray-700 rounded-lg px-2 py-1 text-sm w-full"
                      value={item.priority}
                      onChange={() => {}}
                    >
                      <option>Normal</option>
                      <option>Urgent</option>
                    </select>
                  </div>
                  <div className="lg:col-span-2 flex lg:justify-end w-full">
                    <button className="text-red-400 hover:text-red-300 inline-flex items-center gap-2 text-sm">
                      <span className="inline-block w-5 h-5 rounded-full border border-red-500 text-red-400 grid place-items-center">×</span>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-lg border border-gray-700">
                Add New Patient to Queue
              </button>
            </div>
          </div>
        </section>

        {/* Available Doctors */}
        <section className="bg-card/90 backdrop-blur rounded-xl border border-gray-800 shadow-soft">
          <div className="p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold">Available Doctors</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {doctorData.map(doc => (
                <div key={doc.id} className="bg-black/40 border border-gray-800 rounded-xl p-4 shadow-soft">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-800 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="font-medium">{doc.name}</div>
                          <div className="text-sm text-gray-300">{doc.specialization}</div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${statusBadgeClasses[doc.status]}`}>
                          {doc.status}
                        </span>
                      </div>
                      <div className="mt-2 text-sm text-gray-300">Next available: {doc.nextAvailable}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button className="text-sm bg-white/10 hover:bg-white/15 border border-gray-700 rounded-lg px-3 py-1.5">
                      View Schedule
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Appointment Management */}
        <section className="bg-card/90 backdrop-blur rounded-xl border border-gray-800 shadow-soft">
          <div className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-semibold">Appointment Management</h2>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <select
                  className="bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm"
                  value={apptFilter}
                  onChange={(e) => setApptFilter(e.target.value as any)}
                >
                  <option>All</option>
                  <option>Today</option>
                  <option>This Week</option>
                </select>
                <input
                  className="ml-auto sm:ml-0 flex-1 sm:w-64 bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm placeholder-gray-400"
                  placeholder="Search appointments"
                  value={apptSearch}
                  onChange={(e) => setApptSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-stretch">
              <div className="mx-auto w-full sm:w-auto bg-black/40 border border-gray-800 rounded-xl p-4">
                <label className="block text-sm text-gray-300 mb-2">Select date</label>
                <input
                  type="date"
                  className="bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAppts.map(ap => (
                  <div key={ap.id} className="bg-black/40 border border-gray-800 rounded-xl p-4">
                    <div className="font-medium">{ap.patient}</div>
                    <div className="text-sm text-gray-300">
                      {new Date(ap.date).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;

