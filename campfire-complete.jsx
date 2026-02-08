import React, { useState, useEffect } from 'react';

const CampFireApp = () => {
  // Theme options
  const themes = {
    campfire: {
      name: 'Classic Campfire',
      primary: '#FF6B35',
      secondary: '#D94A2B',
      accent: '#FFB84D',
      background: '#FFF4E6'
    },
    ocean: {
      name: 'Ocean Breeze',
      primary: '#3B82F6',
      secondary: '#1E40AF',
      accent: '#60A5FA',
      background: '#EFF6FF'
    },
    forest: {
      name: 'Forest Green',
      primary: '#10B981',
      secondary: '#059669',
      accent: '#34D399',
      background: '#ECFDF5'
    },
    sunset: {
      name: 'Sunset Purple',
      primary: '#A855F7',
      secondary: '#7C3AED',
      accent: '#C084FC',
      background: '#FAF5FF'
    },
    rose: {
      name: 'Rose Garden',
      primary: '#F43F5E',
      secondary: '#BE123C',
      accent: '#FB7185',
      background: '#FFF1F2'
    }
  };

  // User state
  const [hasAccount, setHasAccount] = useState(false);
  const [username, setUsername] = useState('');
  const [profilePicture, setProfilePicture] = useState('👤');
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [tempUsername, setTempUsername] = useState('');
  const [currentTheme, setCurrentTheme] = useState('campfire');
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [showProfilePicSelector, setShowProfilePicSelector] = useState(false);
  
  // Time state
  const [currentTime, setCurrentTime] = useState('');
  
  // App state
  const [currentScreen, setCurrentScreen] = useState('fire');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [diaryTab, setDiaryTab] = useState('all');
  const [postVisibility, setPostVisibility] = useState('public');
  const [newPostText, setNewPostText] = useState('');
  const [newPostMood, setNewPostMood] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupIcon, setNewGroupIcon] = useState('🔥');
  const [newGroupDescription, setNewGroupDescription] = useState('');
  
  // User stats
  const [userStats, setUserStats] = useState({
    storiesShared: 0,
    sparksReceived: 0,
    sparksGiven: 0,
    supportGiven: 0,
    level: 1
  });

  // Spark limits per user (tracks how many sparks given to each post)
  const [sparkLimits, setSparkLimits] = useState({});
  
  const [stories, setStories] = useState([]);
  const [myGroups, setMyGroups] = useState([]);
  const [availableGroups, setAvailableGroups] = useState([
    { id: 1, name: 'Anxiety Warriors', members: 234, icon: '😌', creator: 'Emma_2024', description: 'A safe space to talk about anxiety', active: 'Active' },
    { id: 2, name: 'Creative Corner', members: 189, icon: '🎨', creator: 'ArtLover99', description: 'Share your creative projects', active: 'Active' },
    { id: 3, name: 'Daily Wins', members: 456, icon: '💪', creator: 'PositiveVibes', description: 'Celebrate your daily victories', active: 'Very Active' },
    { id: 4, name: 'Night Owls', members: 312, icon: '🌙', creator: 'MidnightThinker', description: 'For those who think best at night', active: 'Active' },
    { id: 5, name: 'Music & Feelings', members: 278, icon: '🎵', creator: 'MelodyMind', description: 'Connect through music', active: 'Active' },
    { id: 6, name: 'Book Lovers Unite', members: 201, icon: '📚', creator: 'PageTurner', description: 'Discuss books and stories', active: 'Moderate' }
  ]);

  const [diaryEntries, setDiaryEntries] = useState([]);

  const theme = themes[currentTheme];

  const badges = [
    { emoji: '🌟', name: 'First Spark', requirement: 100, stat: 'sparksReceived' },
    { emoji: '🔥', name: 'Fire Keeper', requirement: 200, stat: 'sparksReceived' },
    { emoji: '💪', name: 'Storyteller', requirement: 300, stat: 'storiesShared' },
    { emoji: '🎨', name: 'Creative Soul', requirement: 400, stat: 'storiesShared' },
    { emoji: '❤️', name: 'Supporter', requirement: 500, stat: 'supportGiven' },
    { emoji: '🌈', name: 'Community Star', requirement: 600, stat: 'sparksGiven' },
    { emoji: '🦋', name: 'Transformation', requirement: 700, stat: 'storiesShared' },
    { emoji: '⭐', name: 'Legend', requirement: 800, stat: 'sparksReceived' }
  ];

  const moodEmojis = ['😊', '😢', '😌', '🤔', '💪', '🎉', '😴', '🔥'];
  const groupIcons = ['🔥', '🌟', '💪', '🎨', '📚', '🎵', '🌙', '☀️', '🌈', '💭', '🎯', '🌸'];
  const profilePictures = ['👤', '😊', '😎', '🤓', '😇', '🥳', '🌟', '🔥', '💪', '🎨', '🎵', '📚', '🌙', '☀️', '🌈', '🦋', '🐱', '🐶', '🦊', '🐼'];

  // Update time every second for Hamilton, Ontario (EST/EDT)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hamiltonTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Toronto' }));
      const hours = hamiltonTime.getHours();
      const minutes = hamiltonTime.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
      setCurrentTime(`${displayHours}:${displayMinutes} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate level based on total points
  useEffect(() => {
    const totalPoints = userStats.sparksReceived + userStats.storiesShared * 10 + userStats.supportGiven * 2;
    const newLevel = Math.floor(totalPoints / 100) + 1;
    setUserStats(prev => ({ ...prev, level: newLevel }));
  }, [userStats.sparksReceived, userStats.storiesShared, userStats.supportGiven]);

  const handleSignUp = (enteredUsername) => {
    if (enteredUsername.trim()) {
      setUsername(enteredUsername);
      setHasAccount(true);
    }
  };

  const handleUpdateUsername = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername);
      setIsEditingUsername(false);
      setTempUsername('');
    }
  };

  const handleSpark = (storyId) => {
    const currentSparks = sparkLimits[storyId] || 0;
    if (currentSparks < 5) {
      setStories(stories.map(story => {
        if (story.id === storyId) {
          // If it's the user's own post, increment sparksReceived
          if (story.username === username) {
            setUserStats(prev => ({ 
              ...prev, 
              sparksReceived: prev.sparksReceived + 1 
            }));
          }
          return { ...story, sparks: story.sparks + 1 };
        }
        return story;
      }));
      setSparkLimits({ ...sparkLimits, [storyId]: currentSparks + 1 });
      setUserStats(prev => ({ ...prev, sparksGiven: prev.sparksGiven + 1 }));
    }
  };

  const handleSupport = (storyId) => {
    const story = stories.find(s => s.id === storyId);
    const wasSupported = story?.supported;
    
    setStories(stories.map(story => 
      story.id === storyId ? { ...story, supported: !story.supported } : story
    ));
    setUserStats(prev => ({ 
      ...prev, 
      supportGiven: prev.supportGiven + (wasSupported ? -1 : 1)
    }));
  };

  const handleBurnEntry = (entryId) => {
    setDiaryEntries(diaryEntries.map(entry =>
      entry.id === entryId ? { ...entry, burning: true } : entry
    ));
    
    setTimeout(() => {
      setDiaryEntries(diaryEntries.filter(entry => entry.id !== entryId));
    }, 1500);
  };

  const handleCreatePost = () => {
    if (newPostText.trim()) {
      const now = new Date();
      const hamiltonTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Toronto' }));
      
      const newStory = {
        id: Date.now(),
        avatar: profilePicture,
        username: username,
        timestamp: 'Just now',
        group: postVisibility === 'public' ? 'Public' : myGroups[0]?.name || 'My Circles',
        text: newPostText,
        mood: newPostMood,
        sparks: 0,
        comments: 0,
        supported: false
      };
      setStories([newStory, ...stories]);
      setUserStats(prev => ({ 
        ...prev, 
        storiesShared: prev.storiesShared + 1 
      }));
      setNewPostText('');
      setNewPostMood('');
      setShowCreatePost(false);
    }
  };

  const handleCreateDiaryEntry = (type) => {
    const entryText = prompt(`Write your ${type === 'happening' ? 'daily update' : type === 'thoughts' ? 'thought' : type === 'burn' ? 'thought to burn' : 'reminder'}:`);
    if (entryText && entryText.trim()) {
      const now = new Date();
      const hamiltonTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Toronto' }));
      const timeString = hamiltonTime.toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true
      });
      
      const newEntry = {
        id: Date.now(),
        date: timeString,
        text: entryText,
        type: type,
        burning: false
      };
      setDiaryEntries([newEntry, ...diaryEntries]);
    }
  };

  const handleJoinGroup = (groupId) => {
    const group = availableGroups.find(g => g.id === groupId);
    if (group) {
      setMyGroups([...myGroups, { ...group, joined: true }]);
      setAvailableGroups(availableGroups.filter(g => g.id !== groupId));
    }
  };

  const handleLeaveGroup = (groupId) => {
    const group = myGroups.find(g => g.id === groupId);
    if (group) {
      setAvailableGroups([...availableGroups, { ...group, joined: false }]);
      setMyGroups(myGroups.filter(g => g.id !== groupId));
    }
  };

  const handleCreateGroup = () => {
    if (newGroupName.trim() && newGroupDescription.trim()) {
      const newGroup = {
        id: Date.now(),
        name: newGroupName,
        members: 1,
        icon: newGroupIcon,
        creator: username,
        description: newGroupDescription,
        active: 'New',
        joined: true
      };
      setMyGroups([...myGroups, newGroup]);
      setNewGroupName('');
      setNewGroupDescription('');
      setNewGroupIcon('🔥');
      setShowCreateGroup(false);
    }
  };

  const filteredDiaryEntries = diaryTab === 'all' 
    ? diaryEntries 
    : diaryEntries.filter(entry => entry.type === diaryTab);

  const getBadgeProgress = (badge) => {
    const currentValue = userStats[badge.stat] || 0;
    return Math.min((currentValue / badge.requirement) * 100, 100);
  };

  const isBadgeUnlocked = (badge) => {
    return (userStats[badge.stat] || 0) >= badge.requirement;
  };

  // Sign Up Screen
  if (!hasAccount) {
    return (
      <div style={{
        width: '100%',
        maxWidth: '430px',
        margin: '0 auto',
        background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
        borderRadius: '40px',
        padding: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        aspectRatio: '9/19.5'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #1A1A2E, #2C2C2C)',
          borderRadius: '30px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🔥</div>
          <h1 style={{ 
            fontFamily: 'cursive', 
            fontSize: '48px', 
            color: '#FFB84D', 
            marginBottom: '10px',
            textShadow: '2px 2px 8px rgba(255, 184, 77, 0.8)'
          }}>
            CampFire
          </h1>
          <p style={{ color: '#F4F1EA', textAlign: 'center', marginBottom: '40px', fontSize: '16px' }}>
            Your safe space to share, grow, and connect
          </p>
          
          <div style={{ width: '100%', maxWidth: '300px' }}>
            <input
              type="text"
              placeholder="Choose your username..."
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '25px',
                border: '2px solid #FFB84D',
                fontSize: '16px',
                marginBottom: '16px',
                outline: 'none',
                textAlign: 'center'
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSignUp(e.target.value);
                }
              }}
            />
            <button
              onClick={(e) => {
                const input = e.target.previousSibling;
                handleSignUp(input.value);
              }}
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #FF6B35, #D94A2B)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                fontSize: '18px',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(255, 107, 53, 0.4)'
              }}
            >
              Join the Fire 🔥
            </button>
          </div>

          <div style={{ 
            marginTop: '40px', 
            padding: '20px', 
            background: 'rgba(255, 184, 77, 0.1)', 
            borderRadius: '16px',
            border: '2px dashed #FFB84D'
          }}>
            <p style={{ color: '#F4F1EA', fontSize: '14px', lineHeight: '1.6', textAlign: 'center' }}>
              <strong>💡 Welcome!</strong><br/>
              CampFire is a supportive community for sharing stories, earning badges, and connecting with others. Be kind, be authentic, be you.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderFeed = () => (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {stories.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px',
            color: '#7A7A7A'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔥</div>
            <h3 style={{ marginBottom: '8px', color: '#2C2C2C' }}>No stories yet!</h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Be the first to share your story with the community. Click the + button below to get started!
            </p>
          </div>
        ) : (
          stories.map(story => {
            const userSparkCount = sparkLimits[story.id] || 0;
            const canSpark = userSparkCount < 5;
            
            return (
              <div key={story.id} style={{
                background: 'white',
                borderRadius: '20px',
                padding: '16px',
                marginBottom: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                border: '2px solid #F4F1EA'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                    marginRight: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    border: `2px solid ${theme.secondary}`
                  }}>
                    {story.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#2C2C2C' }}>
                      {story.username}
                      {story.mood && <span style={{ marginLeft: '8px' }}>{story.mood}</span>}
                    </div>
                    <div style={{ fontSize: '12px', color: '#7A7A7A' }}>{story.timestamp} • {story.group}</div>
                  </div>
                </div>
                <div style={{ fontSize: '14px', color: '#2C2C2C', lineHeight: '1.6', marginBottom: '12px' }}>
                  {story.text}
                </div>
                <div style={{ display: 'flex', gap: '16px', paddingTop: '12px', borderTop: '1px solid #F4F1EA' }}>
                  <button 
                    onClick={() => handleSpark(story.id)}
                    disabled={!canSpark}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: canSpark ? '#7A7A7A' : '#D0D0D0',
                      fontSize: '13px',
                      background: 'none',
                      border: 'none',
                      cursor: canSpark ? 'pointer' : 'not-allowed',
                      transition: 'color 0.2s'
                    }}
                    onMouseOver={(e) => canSpark && (e.currentTarget.style.color = theme.primary)}
                    onMouseOut={(e) => canSpark && (e.currentTarget.style.color = '#7A7A7A')}
                    title={canSpark ? `You can give ${5 - userSparkCount} more sparks` : 'You\'ve given 5 sparks (max)'}
                  >
                    <span>✨</span>
                    <span>{story.sparks}</span>
                    {!canSpark && <span style={{ fontSize: '10px' }}>(max)</span>}
                  </button>
                  <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#7A7A7A',
                    fontSize: '13px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}>
                    <span>💬</span>
                    <span>{story.comments}</span>
                  </button>
                  <button 
                    onClick={() => handleSupport(story.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: story.supported ? theme.primary : '#7A7A7A',
                      fontSize: '13px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: story.supported ? 700 : 400
                    }}
                  >
                    <span>🤝</span>
                    <span>{story.supported ? 'Supported' : 'Support'}</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <div style={{
        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
        color: 'white',
        textAlign: 'center',
        padding: '24px 20px',
        borderRadius: '0 0 30px 30px'
      }}>
        <div 
          onClick={() => setShowProfilePicSelector(true)}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'white',
            margin: '0 auto 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            color: theme.primary,
            fontWeight: 700,
            border: '4px solid rgba(255,255,255,0.5)',
            cursor: 'pointer'
          }}
        >
          {profilePicture}
        </div>
        {isEditingUsername ? (
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
            <input
              type="text"
              value={tempUsername}
              onChange={(e) => setTempUsername(e.target.value)}
              placeholder={username}
              style={{
                padding: '8px 12px',
                borderRadius: '12px',
                border: 'none',
                fontSize: '16px',
                textAlign: 'center',
                color: '#2C2C2C',
                background: 'white'
              }}
              autoFocus
            />
            <button
              onClick={handleUpdateUsername}
              style={{
                padding: '8px 16px',
                background: 'white',
                color: theme.primary,
                border: 'none',
                borderRadius: '12px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ✓
            </button>
            <button
              onClick={() => {
                setIsEditingUsername(false);
                setTempUsername('');
              }}
              style={{
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.3)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 700 }}>{username}</div>
            <button
              onClick={() => setIsEditingUsername(true)}
              style={{
                background: 'rgba(255,255,255,0.3)',
                border: 'none',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              ✏️
            </button>
          </div>
        )}
        <div style={{ fontSize: '14px', opacity: 0.9, marginTop: '4px' }}>🔥 Level {userStats.level} Fire Keeper</div>
        
        <button
          onClick={() => setShowThemeSelector(true)}
          style={{
            marginTop: '12px',
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.3)',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          🎨 Change Theme
        </button>
      </div>
      
      <div style={{ padding: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginBottom: '16px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            🏆 Earned Badges
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            {badges.map((badge, idx) => {
              const unlocked = isBadgeUnlocked(badge);
              const progress = getBadgeProgress(badge);
              
              return (
                <div 
                  key={idx}
                  title={`${badge.name}: ${unlocked ? 'Unlocked!' : `${userStats[badge.stat] || 0}/${badge.requirement}`}`}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    border: '2px solid',
                    background: unlocked ? `linear-gradient(135deg, ${theme.accent}, ${theme.primary})` : '#F4F1EA',
                    borderColor: unlocked ? theme.secondary : '#E0E0E0',
                    opacity: unlocked ? 1 : 0.4,
                    filter: unlocked ? 'none' : 'grayscale(1)',
                    boxShadow: unlocked ? `0 4px 12px ${theme.primary}40` : 'none',
                    position: 'relative',
                    cursor: 'pointer'
                  }}
                >
                  {badge.emoji}
                  {!unlocked && progress > 0 && (
                    <div style={{
                      position: 'absolute',
                      bottom: '2px',
                      left: '2px',
                      right: '2px',
                      height: '4px',
                      background: '#E0E0E0',
                      borderRadius: '2px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: theme.primary,
                        borderRadius: '2px'
                      }}></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginBottom: '16px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            📊 Your Impact
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[
              { value: userStats.sparksReceived, label: 'Sparks Received', color: theme.accent },
              { value: userStats.storiesShared, label: 'Stories Shared', color: theme.secondary },
              { value: myGroups.length, label: 'Circles Joined', color: '#4A7C59' },
              { value: userStats.supportGiven, label: 'Support Given', color: theme.primary }
            ].map((stat, idx) => (
              <div key={idx} style={{ textAlign: 'center', padding: '16px', background: theme.background, borderRadius: '12px' }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: '12px', color: '#7A7A7A' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '16px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            🎯 Next Badge
          </div>
          {(() => {
            const nextBadge = badges.find(b => !isBadgeUnlocked(b));
            if (!nextBadge) {
              return (
                <div style={{ padding: '20px', textAlign: 'center', color: '#7A7A7A' }}>
                  🎉 You've unlocked all badges! You're a legend!
                </div>
              );
            }
            const progress = getBadgeProgress(nextBadge);
            const currentValue = userStats[nextBadge.stat] || 0;
            
            return (
              <div style={{ padding: '12px', background: theme.background, borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>{nextBadge.emoji}</div>
                <div style={{ fontWeight: 600, color: '#2C2C2C', marginBottom: '4px' }}>{nextBadge.name}</div>
                <div style={{ fontSize: '12px', color: '#7A7A7A', marginBottom: '8px' }}>
                  {nextBadge.stat === 'sparksReceived' ? 'Receive' : nextBadge.stat === 'storiesShared' ? 'Share' : nextBadge.stat === 'supportGiven' ? 'Give' : 'Get'} {nextBadge.requirement} {nextBadge.stat.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </div>
                <div style={{ background: '#E0E0E0', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`, height: '100%', width: `${progress}%`, borderRadius: '4px' }}></div>
                </div>
                <div style={{ fontSize: '11px', color: '#7A7A7A', marginTop: '4px' }}>{currentValue}/{nextBadge.requirement}</div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Profile Picture Selector Modal */}
      {showProfilePicSelector && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            maxWidth: '320px',
            width: '90%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, color: '#2C2C2C' }}>Choose Profile Picture</h3>
              <button
                onClick={() => setShowProfilePicSelector(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#7A7A7A'
                }}
              >
                ×
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
              {profilePictures.map(pic => (
                <button
                  key={pic}
                  onClick={() => {
                    setProfilePicture(pic);
                    setShowProfilePicSelector(false);
                  }}
                  style={{
                    padding: '12px',
                    fontSize: '28px',
                    background: profilePicture === pic ? theme.background : 'white',
                    border: '2px solid',
                    borderColor: profilePicture === pic ? theme.primary : '#F4F1EA',
                    borderRadius: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {pic}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Theme Selector Modal */}
      {showThemeSelector && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            maxWidth: '320px',
            width: '90%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, color: '#2C2C2C' }}>Choose Theme</h3>
              <button
                onClick={() => setShowThemeSelector(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#7A7A7A'
                }}
              >
                ×
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {Object.entries(themes).map(([key, themeData]) => (
                <button
                  key={key}
                  onClick={() => {
                    setCurrentTheme(key);
                    setShowThemeSelector(false);
                  }}
                  style={{
                    padding: '16px',
                    background: `linear-gradient(135deg, ${themeData.primary}, ${themeData.secondary})`,
                    color: 'white',
                    border: currentTheme === key ? '3px solid #2C2C2C' : 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '16px',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span>{themeData.name}</span>
                  {currentTheme === key && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderGroups = () => (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px 8px' }}>
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <span style={{ fontSize: '16px' }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search circles..." 
            style={{
              border: 'none',
              flex: 1,
              fontSize: '14px',
              outline: 'none',
              background: 'transparent'
            }}
          />
        </div>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 16px' }}>
        {myGroups.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              My Circles
            </div>
            {myGroups.map(group => (
              <div key={group.id} style={{
                background: 'white',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, #4A7C59, ${theme.primary})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    flexShrink: 0
                  }}>
                    {group.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#2C2C2C' }}>{group.name}</div>
                    <div style={{ fontSize: '12px', color: '#7A7A7A' }}>{group.members} members • {group.active}</div>
                  </div>
                  <button
                    onClick={() => handleLeaveGroup(group.id)}
                    style={{
                      background: '#FFE5E5',
                      color: '#D94A2B',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Leave
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: '#7A7A7A', fontStyle: 'italic' }}>
                  "{group.description}" - by {group.creator}
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Discover Circles
          </div>
          {availableGroups.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#7A7A7A' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎉</div>
              <p>You've joined all available circles! Create your own to get started.</p>
            </div>
          ) : (
            availableGroups.map(group => (
              <div key={group.id} style={{
                background: 'white',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, #4A7C59, ${theme.primary})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    flexShrink: 0
                  }}>
                    {group.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#2C2C2C' }}>{group.name}</div>
                    <div style={{ fontSize: '12px', color: '#7A7A7A' }}>{group.members} members • {group.active}</div>
                  </div>
                  <button
                    onClick={() => handleJoinGroup(group.id)}
                    style={{
                      background: theme.primary,
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Join
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: '#7A7A7A', fontStyle: 'italic' }}>
                  "{group.description}" - by {group.creator}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderDiary = () => (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: 'white', borderRadius: '25px', padding: '6px', display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {['all', 'happening', 'thoughts', 'burn', 'recall'].map(tab => (
            <button
              key={tab}
              onClick={() => setDiaryTab(tab)}
              style={{
                flex: 1,
                padding: '10px',
                textAlign: 'center',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none',
                background: diaryTab === tab ? theme.primary : 'transparent',
                color: diaryTab === tab ? 'white' : '#7A7A7A',
                textTransform: 'capitalize',
                transition: 'all 0.3s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
          <button
            onClick={() => handleCreateDiaryEntry('happening')}
            style={{
              padding: '12px',
              background: theme.primary,
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            📅 Daily Update
          </button>
          <button
            onClick={() => handleCreateDiaryEntry('thoughts')}
            style={{
              padding: '12px',
              background: theme.accent,
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            💭 Thought
          </button>
          <button
            onClick={() => handleCreateDiaryEntry('burn')}
            style={{
              padding: '12px',
              background: theme.secondary,
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            🔥 Burn It
          </button>
          <button
            onClick={() => handleCreateDiaryEntry('recall')}
            style={{
              padding: '12px',
              background: '#4A7C59',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            💡 Reminder
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 16px' }}>
        {filteredDiaryEntries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7A7A7A' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⛺</div>
            <h3 style={{ marginBottom: '8px', color: '#2C2C2C' }}>Your tent is empty</h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Start journaling your thoughts, daily updates, or set reminders. Use the buttons above to create your first entry!
            </p>
          </div>
        ) : (
          filteredDiaryEntries.map(entry => (
            <div 
              key={entry.id} 
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                borderLeft: `4px solid ${
                  entry.type === 'happening' ? theme.primary :
                  entry.type === 'thoughts' ? theme.accent :
                  entry.type === 'burn' ? theme.secondary : '#4A7C59'
                }`,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 1s',
                opacity: entry.burning ? 0 : 1,
                transform: entry.burning ? 'scale(0.9)' : 'scale(1)',
                filter: entry.burning ? 'blur(4px)' : 'none'
              }}
            >
              <div style={{ fontSize: '12px', color: '#7A7A7A', marginBottom: '8px' }}>{entry.date}</div>
              <div style={{ fontSize: '14px', color: '#2C2C2C', lineHeight: '1.6' }}>{entry.text}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  background: entry.type === 'happening' ? `${theme.primary}20` :
                             entry.type === 'thoughts' ? `${theme.accent}20` :
                             entry.type === 'burn' ? `${theme.secondary}20` : 'rgba(74, 124, 89, 0.15)',
                  color: entry.type === 'happening' ? theme.primary :
                         entry.type === 'thoughts' ? theme.accent :
                         entry.type === 'burn' ? theme.secondary : '#4A7C59'
                }}>
                  {entry.type === 'happening' ? '📅 Daily Update' :
                   entry.type === 'thoughts' ? '💭 Thought' :
                   entry.type === 'burn' ? '🔥 Burn' : '💡 Reminder'}
                </span>
                {entry.type === 'burn' && (
                  <button 
                    onClick={() => handleBurnEntry(entry.id)}
                    style={{
                      background: `linear-gradient(135deg, ${theme.secondary}, ${theme.primary})`,
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'transform 0.3s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    🔥 Burn This
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderCreatePost = () => (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'white',
      borderRadius: '30px 30px 0 0',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        borderBottom: '2px dashed #F4F1EA'
      }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: theme.primary, fontFamily: 'cursive' }}>
          Share Your Story
        </div>
        <button 
          onClick={() => setShowCreatePost(false)}
          style={{
            fontSize: '32px',
            color: '#7A7A7A',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            lineHeight: 1
          }}
        >
          ×
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Who can see this?
        </div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            onClick={() => setPostVisibility('public')}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '12px',
              border: '2px solid',
              borderColor: postVisibility === 'public' ? theme.primary : '#F4F1EA',
              background: postVisibility === 'public' ? theme.primary : 'white',
              color: postVisibility === 'public' ? 'white' : '#7A7A7A',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            🌍 Public
          </button>
          <button
            onClick={() => setPostVisibility('circles')}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '12px',
              border: '2px solid',
              borderColor: postVisibility === 'circles' ? theme.primary : '#F4F1EA',
              background: postVisibility === 'circles' ? theme.primary : 'white',
              color: postVisibility === 'circles' ? 'white' : '#7A7A7A',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            🌲 My Circles
          </button>
        </div>

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', marginTop: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Your Story
        </div>
        <textarea
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="What's on your mind? Share your thoughts, feelings, or experiences..."
          style={{
            width: '100%',
            minHeight: '150px',
            border: '2px solid #F4F1EA',
            borderRadius: '16px',
            padding: '16px',
            fontSize: '14px',
            resize: 'vertical',
            marginBottom: '16px',
            fontFamily: 'inherit',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = theme.primary}
          onBlur={(e) => e.target.style.borderColor = '#F4F1EA'}
        />

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Add a Mood (Optional)
        </div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {moodEmojis.map(emoji => (
            <button
              key={emoji}
              onClick={() => setNewPostMood(newPostMood === emoji ? '' : emoji)}
              style={{
                padding: '12px',
                fontSize: '24px',
                background: newPostMood === emoji ? theme.background : 'white',
                border: '2px solid',
                borderColor: newPostMood === emoji ? theme.primary : '#F4F1EA',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {emoji}
            </button>
          ))}
        </div>

        <button 
          onClick={handleCreatePost}
          disabled={!newPostText.trim()}
          style={{
            width: '100%',
            padding: '16px',
            background: newPostText.trim() ? `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` : '#E0E0E0',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            fontWeight: 700,
            fontSize: '16px',
            cursor: newPostText.trim() ? 'pointer' : 'not-allowed',
            boxShadow: newPostText.trim() ? `0 4px 12px ${theme.primary}40` : 'none'
          }}
        >
          🔥 Share to The Fire
        </button>

        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: `${theme.accent}20`,
          borderRadius: '12px',
          border: `2px dashed ${theme.accent}`
        }}>
          <div style={{ fontSize: '13px', color: '#2C2C2C', lineHeight: '1.5' }}>
            <strong>💡 Tip:</strong> Be authentic and supportive. Your story might help someone else feel less alone. Remember, what you share here stays in our safe community.
          </div>
        </div>
      </div>
    </div>
  );

  const renderCreateGroup = () => (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'white',
      borderRadius: '30px 30px 0 0',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        borderBottom: '2px dashed #F4F1EA'
      }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: theme.primary, fontFamily: 'cursive' }}>
          Create a Circle
        </div>
        <button 
          onClick={() => setShowCreateGroup(false)}
          style={{
            fontSize: '32px',
            color: '#7A7A7A',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            lineHeight: 1
          }}
        >
          ×
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Circle Icon
        </div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {groupIcons.map(icon => (
            <button
              key={icon}
              onClick={() => setNewGroupIcon(icon)}
              style={{
                padding: '12px',
                fontSize: '24px',
                background: newGroupIcon === icon ? theme.background : 'white',
                border: '2px solid',
                borderColor: newGroupIcon === icon ? theme.primary : '#F4F1EA',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {icon}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Circle Name
        </div>
        <input
          type="text"
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          placeholder="e.g., Study Buddies, Music Lovers..."
          style={{
            width: '100%',
            border: '2px solid #F4F1EA',
            borderRadius: '12px',
            padding: '12px',
            fontSize: '14px',
            marginBottom: '16px',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = theme.primary}
          onBlur={(e) => e.target.style.borderColor = '#F4F1EA'}
        />

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#7A7A7A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Description
        </div>
        <textarea
          value={newGroupDescription}
          onChange={(e) => setNewGroupDescription(e.target.value)}
          placeholder="What is this circle about? What will members share?"
          style={{
            width: '100%',
            minHeight: '100px',
            border: '2px solid #F4F1EA',
            borderRadius: '16px',
            padding: '16px',
            fontSize: '14px',
            resize: 'vertical',
            marginBottom: '16px',
            fontFamily: 'inherit',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = theme.primary}
          onBlur={(e) => e.target.style.borderColor = '#F4F1EA'}
        />

        <button 
          onClick={handleCreateGroup}
          disabled={!newGroupName.trim() || !newGroupDescription.trim()}
          style={{
            width: '100%',
            padding: '16px',
            background: (newGroupName.trim() && newGroupDescription.trim()) ? `linear-gradient(135deg, #4A7C59, ${theme.primary})` : '#E0E0E0',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            fontWeight: 700,
            fontSize: '16px',
            cursor: (newGroupName.trim() && newGroupDescription.trim()) ? 'pointer' : 'not-allowed',
            boxShadow: (newGroupName.trim() && newGroupDescription.trim()) ? '0 4px 12px rgba(74, 124, 89, 0.3)' : 'none'
          }}
        >
          🌲 Create Circle
        </button>

        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: 'rgba(74, 124, 89, 0.1)',
          borderRadius: '12px',
          border: '2px dashed #4A7C59'
        }}>
          <div style={{ fontSize: '13px', color: '#2C2C2C', lineHeight: '1.5' }}>
            <strong>💡 Tip:</strong> Create a welcoming space where members feel safe to share. Be clear about what topics your circle focuses on!
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      width: '100%',
      maxWidth: '430px',
      margin: '0 auto',
      background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
      borderRadius: '40px',
      padding: '16px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      position: 'relative',
      aspectRatio: '9/19.5'
    }}>
      {/* Notch */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '120px',
        height: '28px',
        background: '#1a1a1a',
        borderRadius: '0 0 20px 20px',
        zIndex: 10
      }}></div>
      
      {/* Screen */}
      <div style={{
        background: theme.background,
        borderRadius: '30px',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Status Bar */}
        <div style={{
          height: '44px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          fontSize: '12px',
          color: '#2C2C2C',
          fontWeight: 500
        }}>
          <span>{currentTime}</span>
          <span>🔋 ●●●●</span>
        </div>

        {/* Screen Title */}
        <div style={{
          fontFamily: 'cursive',
          fontSize: '28px',
          color: theme.primary,
          textAlign: 'center',
          padding: '10px 20px',
          borderBottom: `2px dashed ${theme.accent}`,
          background: `${theme.background}99`
        }}>
          {currentScreen === 'fire' ? 'The Fire' : 
           currentScreen === 'woods' ? 'The Woods' :
           currentScreen === 'tent' ? 'My Tent' : 'Backpack'}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          {currentScreen === 'fire' && renderFeed()}
          {currentScreen === 'backpack' && renderProfile()}
          {currentScreen === 'woods' && renderGroups()}
          {currentScreen === 'tent' && renderDiary()}
          {showCreatePost && renderCreatePost()}
          {showCreateGroup && renderCreateGroup()}
        </div>

        {/* FAB */}
        <button 
          onClick={() => {
            if (currentScreen === 'woods') {
              setShowCreateGroup(true);
            } else {
              setShowCreatePost(true);
            }
          }}
          style={{
            position: 'absolute',
            bottom: '90px',
            right: '20px',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: currentScreen === 'woods' ? `linear-gradient(135deg, #4A7C59, ${theme.primary})` : `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            border: 'none',
            boxShadow: `0 8px 20px ${theme.primary}60`,
            cursor: 'pointer',
            zIndex: 40
          }}
        >
          +
        </button>

        {/* Bottom Navigation */}
        <div style={{
          height: '80px',
          background: 'white',
          borderTop: '1px solid #F4F1EA',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          paddingBottom: '20px',
          paddingTop: '10px'
        }}>
          {[
            { id: 'fire', icon: '🔥', label: 'The Fire' },
            { id: 'woods', icon: '🌲', label: 'The Woods' },
            { id: 'tent', icon: '⛺', label: 'My Tent' },
            { id: 'backpack', icon: '🎒', label: 'Backpack' }
          ].map(nav => (
            <button
              key={nav.id}
              onClick={() => setCurrentScreen(nav.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: currentScreen === nav.id ? theme.primary : '#7A7A7A',
                fontSize: '11px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
            >
              <div style={{ fontSize: '24px' }}>{nav.icon}</div>
              <div>{nav.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CampFireApp;