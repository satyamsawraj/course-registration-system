import React, { useState } from 'react';
import { ShoppingCart, Search, Clock, Users, BookOpen, Calendar, X, Check } from 'lucide-react';

function App() {
  const [courses] = useState([
    {
      id: 1,
      code: 'CS101',
      name: 'Introduction to Computer Science',
      instructor: 'Dr. Sarah Johnson',
      credits: 3,
      schedule: 'MWF 9:00-10:00 AM',
      seats: 30,
      enrolled: 22,
      department: 'Computer Science',
      description: 'Fundamental concepts of programming and problem-solving.'
    },
    {
      id: 2,
      code: 'MATH201',
      name: 'Calculus II',
      instructor: 'Prof. Michael Chen',
      credits: 4,
      schedule: 'TTh 11:00-12:30 PM',
      seats: 40,
      enrolled: 35,
      department: 'Mathematics',
      description: 'Integration techniques, sequences, and series.'
    },
    {
      id: 3,
      code: 'ENG105',
      name: 'English Composition',
      instructor: 'Dr. Emily Brown',
      credits: 3,
      schedule: 'MWF 2:00-3:00 PM',
      seats: 25,
      enrolled: 18,
      department: 'English',
      description: 'Academic writing and critical thinking skills.'
    },
    {
      id: 4,
      code: 'PHYS201',
      name: 'Physics I',
      instructor: 'Dr. Robert Lee',
      credits: 4,
      schedule: 'TTh 9:00-10:30 AM',
      seats: 35,
      enrolled: 30,
      department: 'Physics',
      description: 'Mechanics, thermodynamics, and wave phenomena.'
    },
    {
      id: 5,
      code: 'HIST150',
      name: 'World History',
      instructor: 'Prof. Amanda White',
      credits: 3,
      schedule: 'MWF 1:00-2:00 PM',
      seats: 45,
      enrolled: 28,
      department: 'History',
      description: 'Survey of major world civilizations and events.'
    },
    {
      id: 6,
      code: 'CS202',
      name: 'Data Structures',
      instructor: 'Dr. James Wilson',
      credits: 3,
      schedule: 'TTh 2:00-3:30 PM',
      seats: 30,
      enrolled: 29,
      department: 'Computer Science',
      description: 'Advanced data structures and algorithm analysis.'
    }
  ]);

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [registered, setRegistered] = useState(false);

  const departments = ['All', ...new Set(courses.map(c => c.department))];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDepartment === 'All' || course.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  const addToCart = (course) => {
    if (!cart.find(c => c.id === course.id)) {
      setCart([...cart, course]);
    }
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter(c => c.id !== courseId));
  };

  const totalCredits = cart.reduce((sum, course) => sum + course.credits, 0);

  const handleRegister = () => {
    if (cart.length > 0) {
      setRegistered(true);
      setTimeout(() => {
        setRegistered(false);
        setCart([]);
        setShowCart(false);
      }, 3000);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#2563eb', color: 'white', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '1.5rem 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', margin: 0 }}>Course Registration</h1>
              <p style={{ color: '#bfdbfe', marginTop: '0.25rem' }}>Spring 2025 Semester</p>
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              style={{
                position: 'relative',
                backgroundColor: '#1d4ed8',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <ShoppingCart size={20} />
              <span>Cart ({cart.length})</span>
              {cart.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-0.5rem',
                  right: '-0.5rem',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  width: '1.5rem',
                  height: '1.5rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem'
                }}>
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
        {/* Search and Filter */}
        <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '0.75rem', top: '0.75rem', color: '#9ca3af' }} size={20} />
              <input
                type="text"
                placeholder="Search courses, code, or instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  paddingLeft: '2.5rem',
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  fontSize: '1rem'
                }}
              />
            </div>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Course List */}
        <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
          {filteredCourses.map(course => {
            const isInCart = cart.find(c => c.id === course.id);
            const seatsAvailable = course.seats - course.enrolled;
            const isFull = seatsAvailable === 0;

            return (
              <div key={course.id} style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                padding: '1.5rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{
                        backgroundColor: '#dbeafe',
                        color: '#1e40af',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}>
                        {course.code}
                      </span>
                      <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>{course.department}</span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
                      {course.name}
                    </h3>
                    <p style={{ color: '#4b5563', marginBottom: '1rem' }}>{course.description}</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.875rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                        <Users size={16} style={{ color: '#2563eb' }} />
                        <span>{course.instructor}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                        <Clock size={16} style={{ color: '#2563eb' }} />
                        <span>{course.schedule}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                        <BookOpen size={16} style={{ color: '#2563eb' }} />
                        <span>{course.credits} Credits</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={16} style={{ color: isFull ? '#dc2626' : '#16a34a' }} />
                        <span style={{ color: isFull ? '#dc2626' : '#16a34a', fontWeight: isFull ? '600' : 'normal' }}>
                          {seatsAvailable} seats available
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => isInCart ? removeFromCart(course.id) : addToCart(course)}
                    disabled={isFull && !isInCart}
                    style={{
                      marginLeft: '1rem',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '0.5rem',
                      fontWeight: '600',
                      border: 'none',
                      cursor: isFull && !isInCart ? 'not-allowed' : 'pointer',
                      backgroundColor: isInCart ? '#ef4444' : isFull ? '#d1d5db' : '#2563eb',
                      color: isInCart ? 'white' : isFull ? '#6b7280' : 'white'
                    }}
                  >
                    {isInCart ? 'Remove' : isFull ? 'Full' : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 50
        }} onClick={() => setShowCart(false)}>
          <div 
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              height: '100%',
              width: '100%',
              maxWidth: '28rem',
              backgroundColor: 'white',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ backgroundColor: '#2563eb', color: 'white', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>Registration Cart</h2>
                  <button onClick={() => setShowCart(false)} style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '0.25rem'
                  }}>
                    <X size={24} />
                  </button>
                </div>
                <p style={{ color: '#bfdbfe', marginTop: '0.5rem' }}>Total Credits: {totalCredits}</p>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#6b7280', marginTop: '3rem' }}>
                    <ShoppingCart size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                    <p>Your cart is empty</p>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Add courses to get started</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cart.map(course => (
                      <div key={course.id} style={{
                        backgroundColor: '#f9fafb',
                        borderRadius: '0.5rem',
                        padding: '1rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                          <div>
                            <span style={{
                              backgroundColor: '#dbeafe',
                              color: '#1e40af',
                              padding: '0.125rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: '600'
                            }}>
                              {course.code}
                            </span>
                            <h4 style={{ fontWeight: 'bold', marginTop: '0.5rem', marginBottom: 0 }}>{course.name}</h4>
                          </div>
                          <button
                            onClick={() => removeFromCart(course.id)}
                            style={{
                              backgroundColor: 'transparent',
                              border: 'none',
                              color: '#ef4444',
                              cursor: 'pointer'
                            }}
                          >
                            <X size={20} />
                          </button>
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#4b5563' }}>
                          <p style={{ margin: '0.25rem 0' }}>{course.instructor}</p>
                          <p style={{ margin: '0.25rem 0' }}>{course.schedule}</p>
                          <p style={{ margin: '0.25rem 0', fontWeight: '600' }}>{course.credits} Credits</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div style={{ borderTop: '1px solid #e5e7eb', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                      <span>Total Courses:</span>
                      <span>{cart.length}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', fontWeight: '600' }}>
                      <span>Total Credits:</span>
                      <span>{totalCredits}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleRegister}
                    style={{
                      width: '100%',
                      backgroundColor: '#16a34a',
                      color: 'white',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      fontWeight: 'bold',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem'
                    }}
                  >
                    Complete Registration
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {registered && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            padding: '2rem',
            maxWidth: '28rem',
            margin: '0 1rem',
            textAlign: 'center'
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              backgroundColor: '#dcfce7',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <Check size={32} style={{ color: '#16a34a' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
              Registration Successful!
            </h3>
            <p style={{ color: '#4b5563', marginBottom: '1rem' }}>
              You have successfully registered for {cart.length} course{cart.length > 1 ? 's' : ''}.
            </p>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              Total Credits: {totalCredits}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;