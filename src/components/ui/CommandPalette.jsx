import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Monitor, LayoutDashboard, Truck, Package, Clock, Users, ArrowRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();
  
  const inputRef = useRef(null);

  const actions = [
    { id: 'dash', label: 'Go to Dashboard', icon: LayoutDashboard, section: 'Navigation', onAction: () => navigate('/dashboard') },
    { id: 'orders', label: 'Go to Orders', icon: Package, section: 'Navigation', onAction: () => navigate('/orders') },
    { id: 'attendance', label: 'Punch In / Attendance', icon: Clock, section: 'Quick Actions', onAction: () => navigate('/attendance') },
    { id: 'fleet', label: 'View Active Fleet', icon: Truck, section: 'Navigation', onAction: () => navigate('/fleet') },
    { id: 'theme', label: `Switch to ${isDark ? 'Light' : 'Dark'} Mode`, icon: Monitor, section: 'System', onAction: () => toggleTheme() },
    { id: 'hr', label: 'Manage Employees', icon: Users, section: 'Navigation', onAction: () => navigate('/hr') },
  ];

  const filteredActions = actions.filter(action => 
    action.label.toLowerCase().includes(query.toLowerCase()) || 
    action.section.toLowerCase().includes(query.toLowerCase())
  );

  // Group by section
  const groupedActions = filteredActions.reduce((acc, action) => {
    if (!acc[action.section]) acc[action.section] = [];
    acc[action.section].push(action);
    return acc;
  }, {});

  // Flatten for keyboard navigation
  const flatActions = Object.values(groupedActions).flat();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatActions.length);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatActions.length) % flatActions.length);
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (flatActions[selectedIndex]) {
        flatActions[selectedIndex].onAction();
        setIsOpen(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="command-overlay" 
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="command-dialog" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="command-header">
          <Search size={20} className="command-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="command-input"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="command-shortcut">ESC</div>
        </div>

        <div className="command-body">
          {Object.keys(groupedActions).length === 0 ? (
            <div className="command-empty">No results found for "{query}"</div>
          ) : (
            Object.entries(groupedActions).map(([section, items]) => (
              <div key={section} className="command-section">
                <div className="command-section-title">{section}</div>
                {items.map((item) => {
                  const index = flatActions.findIndex(a => a.id === item.id);
                  const isActive = index === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      className={`command-item ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => {
                        item.onAction();
                        setIsOpen(false);
                      }}
                    >
                      <item.icon size={16} className="command-item-icon" />
                      <span className="command-item-label">{item.label}</span>
                      {isActive && <ArrowRight size={14} className="command-item-arrow" />}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
