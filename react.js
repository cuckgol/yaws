import React, { useState, useEffect } from 'react';
import { DollarSign, CheckSquare, BookOpen, UtensilsCrossed, Home, Plus, Trash2, Edit2, Save, X, User, LogOut, Star, TrendingUp, MapPin, Award, Phone, Mail, Calendar } from 'lucide-react';

export default function StudyAusApp() {
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ name: '', email: '', university: '', city: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [finances, setFinances] = useState([]);
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Collect passport and visa documents', completed: false, category: 'Immigration' },
    { id: 2, text: 'Declare items at customs (food, medicine)', completed: false, category: 'Immigration' },
    { id: 3, text: 'Get Australian SIM card', completed: false, category: 'Essential' },
    { id: 4, text: 'Apply for Tax File Number (TFN)', completed: false, category: 'Essential' },
    { id: 5, text: 'Open Australian bank account', completed: false, category: 'Finance' },
    { id: 6, text: 'Register for Medicare (if eligible)', completed: false, category: 'Health' },
    { id: 7, text: 'Get transport card (Opal/Myki)', completed: false, category: 'Transport' },
    { id: 8, text: 'Attend university orientation', completed: false, category: 'University' },
    { id: 9, text: 'Set up internet/utilities', completed: false, category: 'Accommodation' },
    { id: 10, text: 'Visit Centrelink for student concession', completed: false, category: 'Student Benefits' }
  ]);
  const [newExpense, setNewExpense] = useState({ description: '', amount: '', category: 'food' });
  const [budget, setBudget] = useState({ weekly: 400 });

  useEffect(() => {
    const savedUser = localStorage.getItem('studyausUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      loadUserData(userData.email);
    }
  }, []);

  const loadUserData = (email) => {
    const savedFinances = localStorage.getItem(`finances_${email}`);
    const savedChecklist = localStorage.getItem(`checklist_${email}`);
    const savedBudget = localStorage.getItem(`budget_${email}`);
    
    if (savedFinances) setFinances(JSON.parse(savedFinances));
    if (savedChecklist) setChecklist(JSON.parse(savedChecklist));
    if (savedBudget) setBudget(JSON.parse(savedBudget));
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem(`finances_${user.email}`, JSON.stringify(finances));
      localStorage.setItem(`checklist_${user.email}`, JSON.stringify(checklist));
      localStorage.setItem(`budget_${user.email}`, JSON.stringify(budget));
    }
  }, [finances, checklist, budget, user]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.name && loginForm.email) {
      const userData = { ...loginForm, joinedDate: new Date().toISOString() };
      setUser(userData);
      localStorage.setItem('studyausUser', JSON.stringify(userData));
      loadUserData(loginForm.email);
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('studyausUser');
    setFinances([]);
    setChecklist([
      { id: 1, text: 'Collect passport and visa documents', completed: false, category: 'Immigration' },
      { id: 2, text: 'Declare items at customs (food, medicine)', completed: false, category: 'Immigration' },
      { id: 3, text: 'Get Australian SIM card', completed: false, category: 'Essential' },
      { id: 4, text: 'Apply for Tax File Number (TFN)', completed: false, category: 'Essential' },
      { id: 5, text: 'Open Australian bank account', completed: false, category: 'Finance' },
      { id: 6, text: 'Register for Medicare (if eligible)', completed: false, category: 'Health' },
      { id: 7, text: 'Get transport card (Opal/Myki)', completed: false, category: 'Transport' },
      { id: 8, text: 'Attend university orientation', completed: false, category: 'University' },
      { id: 9, text: 'Set up internet/utilities', completed: false, category: 'Accommodation' },
      { id: 10, text: 'Visit Centrelink for student concession', completed: false, category: 'Student Benefits' }
    ]);
  };

  const sponsors = [
    { 
      name: 'CommBank', 
      type: 'Banking Partner', 
      offer: 'Zero fees for students + $50 welcome bonus',
      description: 'Open your student account in 5 minutes',
      logo: '🏦',
      rating: 4.8,
      category: 'finance',
      featured: true
    },
    { 
      name: 'Optus', 
      type: 'Telecom Partner', 
      offer: '40GB data for $35/month - Student plan',
      description: 'Best network coverage for students',
      logo: '📱',
      rating: 4.6,
      category: 'essential',
      featured: true
    },
    { 
      name: 'Student.com', 
      type: 'Housing Partner', 
      offer: 'Book with zero deposit - Special offer',
      description: 'Purpose-built student accommodation',
      logo: '🏠',
      rating: 4.7,
      category: 'housing',
      featured: true
    },
    { 
      name: 'Uber Eats', 
      type: 'Food Partner', 
      offer: '50% off first 3 orders',
      description: 'Food delivery from local restaurants',
      logo: '🍔',
      rating: 4.5,
      category: 'food',
      featured: false
    },
    { 
      name: 'Menulog', 
      type: 'Food Partner', 
      offer: 'Free delivery for students',
      description: 'Order from thousands of restaurants',
      logo: '🍕',
      rating: 4.4,
      category: 'food',
      featured: false
    },
    { 
      name: 'UniLodge', 
      type: 'Housing Partner', 
      offer: '2 weeks free rent',
      description: 'Premium student housing near campus',
      logo: '🏢',
      rating: 4.6,
      category: 'housing',
      featured: false
    },
    { 
      name: 'Woolworths', 
      type: 'Grocery Partner', 
      offer: '10% student discount Wednesdays',
      description: "Australia's fresh food supermarket",
      logo: '🛒',
      rating: 4.5,
      category: 'food',
      featured: false
    },
    { 
      name: 'Telstra', 
      type: 'Telecom Partner', 
      offer: 'Student plan: 50GB for $40/month',
      description: 'Largest mobile network in Australia',
      logo: '📡',
      rating: 4.3,
      category: 'essential',
      featured: false
    }
  ];

  const foodPlaces = [
    { name: 'Woolworths/Coles', discount: '10% student discount on certain days', location: 'Multiple locations', type: 'Supermarket' },
    { name: 'ALDI', discount: 'Cheapest groceries', location: 'Multiple locations', type: 'Supermarket' },
    { name: 'Asian Grocers', discount: 'Budget-friendly', location: 'CBD, suburbs', type: 'Grocery' },
    { name: 'University Cafeterias', discount: 'Student pricing', location: 'On-campus', type: 'Meals' },
    { name: 'Dominos', discount: 'Student deals from $5', location: 'Multiple locations', type: 'Fast Food' },
    { name: 'Grill\'d', discount: 'Student discount available', location: 'Multiple locations', type: 'Burgers' }
  ];

  const housingResources = [
    { name: 'Facebook Groups', desc: 'Search "[Your City] Student Accommodation"', price: '$150-300/week' },
    { name: 'Flatmates.com.au', desc: 'Popular flatshare website', price: '$180-350/week' },
    { name: 'Student.com', desc: 'Purpose-built student accommodation', price: '$250-450/week' },
    { name: 'UniLodge/Scape', desc: 'Student housing chains', price: '$300-500/week' },
    { name: 'Domain/Realestate.com.au', desc: 'Main rental sites', price: '$200-400/week' }
  ];

  const addExpense = () => {
    if (newExpense.description && newExpense.amount) {
      setFinances([...finances, { 
        ...newExpense, 
        amount: parseFloat(newExpense.amount),
        id: Date.now(),
        date: new Date().toISOString()
      }]);
      setNewExpense({ description: '', amount: '', category: 'food' });
    }
  };

  const deleteExpense = (id) => {
    setFinances(finances.filter(f => f.id !== id));
  };

  const toggleCheck = (id) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const weeklySpent = finances.reduce((sum, f) => sum + f.amount, 0);
  const completedTasks = checklist.filter(item => item.completed).length;
  const progress = (completedTasks / checklist.length) * 100;

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full text-2xl font-bold mb-4">
              StudyAus
            </div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Welcome to Australia</h1>
            <p className="text-gray-600">Your personalized student companion</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={loginForm.name}
                onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="john@student.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
              <select
                required
                value={loginForm.university}
                onChange={(e) => setLoginForm({...loginForm, university: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                <option value="">Select your university</option>
                <option value="University of Melbourne">University of Melbourne</option>
                <option value="University of Sydney">University of Sydney</option>
                <option value="UNSW">UNSW Sydney</option>
                <option value="ANU">Australian National University</option>
                <option value="Monash">Monash University</option>
                <option value="UQ">University of Queensland</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <select
                required
                value={loginForm.city}
                onChange={(e) => setLoginForm({...loginForm, city: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                <option value="">Select your city</option>
                <option value="Melbourne">Melbourne</option>
                <option value="Sydney">Sydney</option>
                <option value="Brisbane">Brisbane</option>
                <option value="Perth">Perth</option>
                <option value="Adelaide">Adelaide</option>
                <option value="Canberra">Canberra</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-rose-600 transition-all"
            >
              Get Started
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Join 50,000+ international students in Australia
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1 rounded-lg text-xl font-bold">
                StudyAus
              </div>
              <div className="hidden md:flex gap-6">
                <button onClick={() => setActiveTab('dashboard')} className={`text-sm font-medium ${activeTab === 'dashboard' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
                  Dashboard
                </button>
                <button onClick={() => setActiveTab('sponsors')} className={`text-sm font-medium ${activeTab === 'sponsors' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
                  Partner Offers
                </button>
                <button onClick={() => setActiveTab('checklist')} className={`text-sm font-medium ${activeTab === 'checklist' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
                  Checklist
                </button>
                <button onClick={() => setActiveTab('finances')} className={`text-sm font-medium ${activeTab === 'finances' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
                  Finances
                </button>
                <button onClick={() => setActiveTab('resources')} className={`text-sm font-medium ${activeTab === 'resources' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>
                  Resources
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-500">{user.city}</div>
              </div>
              <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-gray-600">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-8 text-white">
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
              <p className="text-pink-100">Here's your progress in Australia</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <CheckSquare className="text-blue-600" size={24} />
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{completedTasks}/{checklist.length}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Tasks Completed</h3>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: `${progress}%`}}></div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <DollarSign className="text-green-600" size={24} />
                  </div>
                  <span className="text-2xl font-bold text-gray-900">${(budget.weekly - weeklySpent).toFixed(0)}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Budget Remaining</h3>
                <p className="text-sm text-gray-500">Out of ${budget.weekly} this week</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Award className="text-purple-600" size={24} />
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{sponsors.length}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Partner Offers</h3>
                <p className="text-sm text-gray-500">Exclusive student deals</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Partner Offers</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {sponsors.filter(s => s.featured).map((sponsor, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{sponsor.logo}</div>
                        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                          <Star className="text-yellow-500 fill-yellow-500" size={14} />
                          <span className="text-sm font-medium text-gray-900">{sponsor.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{sponsor.name}</h3>
                      <p className="text-sm text-gray-500 mb-3">{sponsor.type}</p>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                        <p className="text-sm font-semibold text-green-800">{sponsor.offer}</p>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{sponsor.description}</p>
                      <button className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                        View Offer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button onClick={() => setActiveTab('checklist')} className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium text-gray-900">Complete arrival tasks</span>
                    <span className="text-gray-400">→</span>
                  </button>
                  <button onClick={() => setActiveTab('finances')} className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium text-gray-900">Add expense</span>
                    <span className="text-gray-400">→</span>
                  </button>
                  <button onClick={() => setActiveTab('sponsors')} className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium text-gray-900">Browse all offers</span>
                    <span className="text-gray-400">→</span>
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                <p className="text-blue-100 mb-4">Connect with our student support team</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone size={16} />
                    <span>1800 STUDYAUS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    <span>support@studyaus.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sponsors' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Partner Offers</h1>
              <p className="text-gray-600">Exclusive deals from our trusted partners for international students</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {sponsors.map((sponsor, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer">
                  {sponsor.featured && (
                    <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1 text-center">
                      FEATURED PARTNER
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-5xl">{sponsor.logo}</div>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                        <Star className="text-yellow-500 fill-yellow-500" size={14} />
                        <span className="text-sm font-medium text-gray-900">{sponsor.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-bold text-xl text-gray-900 mb-1">{sponsor.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{sponsor.type}</p>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <p className="text-sm font-semibold text-green-800">{sponsor.offer}</p>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{sponsor.description}</p>
                    <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                      Claim Offer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'checklist' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Arrival Checklist</h1>
              <p className="text-gray-600">Complete these essential tasks after landing in Australia</p>
              <div className="mt-4 bg-white rounded-lg p-4 inline-block shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-bold text-gray-900">{Math.round(progress)}%</div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Progress</div>
                    <div className="text-xs text-gray-500">{completedTasks} of {checklist.length} completed</div>
                  </div>
                </div>
              </div>
            </div>

            {['Immigration', 'Essential', 'Finance', 'Health', 'Transport', 'University', 'Accommodation', 'Student Benefits'].map(category => {
              const items = checklist.filter(item => item.category === category);
              if (items.length === 0) return null;
              
              return (
                <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-4">{category}</h3>
                  <div className="space-y-3">
                    {items.map(item => (
                      <div
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          item.completed
                            ? 'bg-green-50 border-green-300'
                            : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            item.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                          }`}>
                            {item.completed && <span className="text-white text-sm font-bold">✓</span>}
                          </div>
                          <span className={`font-medium ${item.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                            {item.text}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'finances' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Finance Tracker</h1>
              <p className="text-gray-600">Manage your expenses and stay within budget</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="text-sm text-gray-600 mb-2">Weekly Budget</div>
                <div className="text-3xl font-bold text-gray-900">${budget.weekly}</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="text-sm text-gray-600 mb-2">Spent This Week</div>
                <div className="text-3xl font-bold text-red-600">${weeklySpent.toFixed(2)}</div>
              </div>
              <div className={`rounded-xl p-6 shadow-sm border ${
                (budget.weekly - weeklySpent) >= 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="text-sm text-gray-600 mb-2">Remaining</div>
                <div className={`text-3xl font-bold ${
                  (budget.weekly - weeklySpent) >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${(budget.weekly - weeklySpent).toFixed(2)}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Add Expense</h3>
              <div className="grid md:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Description"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Amount"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                >
                  <option value="food">Food</option>
                  <option value="transport">Transport</option>
                  <option value="rent">Rent</option>
                  <option value="utilities">Utilities</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="other">Other</option>
                </select>
                <button onClick={addExpense} className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 flex items-center justify-center gap-2 font-medium">
                  <Plus size={18} /> Add
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {finances.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No expenses yet. Add your first expense above.
                  </div>
                ) : (
                  finances.map(expense => (
                    <div key={expense.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <div className="font-medium text-gray-900">{expense.description}</div>
                        <div className="text-sm text-gray-500 capitalize">{expense.category}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg text-gray-900">${expense.amount.toFixed(2)}</span>
                        <button onClick={() => deleteExpense(expense.id)} className="text-red-500 hover:text-red-700">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Resources</h1>
              <p className="text-gray-600">Everything you need to know about living in Australia</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <UtensilsCrossed className="text-orange-600" size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Cheap Eats</h2>
                </div>
                <div className="space-y-3">
                  {foodPlaces.map((place, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{place.name}</h3>
                        <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">{place.type}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium mb-1">💰 {place.discount}</p>
                      <p className="text-xs text-gray-500">📍 {place.location}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Home className="text-blue-600" size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Find Housing</h2>
                </div>
                <div className="space-y-3">
                  {housingResources.map((resource, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{resource.name}</h3>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">{resource.price}</span>
                      </div>
                      <p className="text-sm text-gray-600">{resource.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <BookOpen className="text-purple-600" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Essential Tutorials</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Setting Up Bank Account</h3>
                  <p className="text-sm text-gray-700">Visit CommBank, NAB, or ANZ with your passport, visa, and CoE. Most offer fee-free student accounts.</p>
                </div>
                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Getting Tax File Number</h3>
                  <p className="text-sm text-gray-700">Apply online at ato.gov.au with your passport and Australian address. Takes 10-28 days.</p>
                </div>
                <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Public Transport</h3>
                  <p className="text-sm text-gray-700">NSW: Opal | VIC: Myki | QLD: Go Card. Get concession with student ID. Check TripView app.</p>
                </div>
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Emergency Numbers</h3>
                  <p className="text-sm text-gray-700">Emergency: 000 | Police: 131 444 | Lifeline: 13 11 14</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
