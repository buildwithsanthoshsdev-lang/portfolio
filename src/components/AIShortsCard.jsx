import React, { useState, useRef } from 'react';
import './AIShortsCard.css';

const AIShortsCard = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(154000);
  const [subscribed, setSubscribed] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const handleLikeToggle = () => {
    if (liked) {
      setLiked(false);
      setLikeCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const formatCount = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num;
  };

  return (
    <div className="ai-shorts-container">
      {/* Background HD Video */}
      <video
        ref={videoRef}
        src="/ai.mp4"
        autoPlay
        loop
        muted={muted}
        playsInline
        className="ai-shorts-video"
      />

      {/* Top & Bottom Gradients */}
      <div className="ai-shorts-top-gradient" />
      <div className="ai-shorts-bottom-gradient" />

      {/* Top Bar: Shorts Logo Badge + Sound / Mute Toggle */}
      <div className="ai-shorts-top-bar">
        <div className="ai-shorts-badge">
          <div className="ai-shorts-icon-svg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#FF0000" />
              <path d="M10 8L16 12L10 16V8Z" fill="#FFFFFF" />
            </svg>
          </div>
          <span className="ai-shorts-text">Shorts</span>
          <span className="ai-shorts-hd-tag">AI</span>
        </div>

        <div className="ai-shorts-top-right">
          <button className="ai-shorts-icon-btn" onClick={handleMuteToggle} title="Mute / Unmute">
            <i className={`fa-solid ${muted ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
          </button>
        </div>
      </div>

      {/* Right Vertical Action Buttons */}
      <div className="ai-shorts-right-actions">
        {/* Like */}
        <button
          className={`ai-shorts-action-item ${liked ? 'liked' : ''}`}
          onClick={handleLikeToggle}
        >
          <div className="ai-shorts-action-btn">
            <i className="fa-solid fa-thumbs-up"></i>
          </div>
          <span className="ai-shorts-action-label">{formatCount(likeCount)}</span>
        </button>

        {/* Dislike */}
        <button className="ai-shorts-action-item">
          <div className="ai-shorts-action-btn">
            <i className="fa-solid fa-thumbs-down"></i>
          </div>
          <span className="ai-shorts-action-label">Dislike</span>
        </button>

        {/* Comment */}
        <button className="ai-shorts-action-item">
          <div className="ai-shorts-action-btn">
            <i className="fa-solid fa-comment-dots"></i>
          </div>
          <span className="ai-shorts-action-label">4.8K</span>
        </button>

        {/* Share */}
        <button className="ai-shorts-action-item">
          <div className="ai-shorts-action-btn">
            <i className="fa-solid fa-share"></i>
          </div>
          <span className="ai-shorts-action-label">Share</span>
        </button>

        {/* Rotating Sound Disc */}
        <div className="ai-shorts-disc-wrap">
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80"
            alt="Audio Cover"
            className="ai-shorts-disc-img"
          />
        </div>
      </div>

      {/* Bottom Left Details & Creator Info */}
      <div className="ai-shorts-bottom-details">
        {/* Creator Row */}
        <div className="ai-shorts-creator-row">
          <img
            src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=100&q=80"
            alt="Creator Avatar"
            className="ai-shorts-avatar"
          />
          <span className="ai-shorts-handle">
            @BuiltBywebnovas
            <i className="fa-solid fa-circle-check ai-shorts-check-icon"></i>
          </span>
          <button
            className={`ai-shorts-sub-btn ${subscribed ? 'subscribed' : ''}`}
            onClick={() => setSubscribed(!subscribed)}
          >
            {subscribed ? 'Subscribed' : 'Subscribe'}
          </button>
        </div>

        {/* Video Caption */}
        <p className="ai-shorts-caption">
          The Future of Autonomous AI Systems & Global Web Architecture ⚡{' '}
          <span className="ai-shorts-hashtag">#AI #Shorts #Tech</span>
        </p>

        {/* Audio Track Tag */}
        <div className="ai-shorts-sound-row">
          <i className="fa-solid fa-music"></i>
          <span className="ai-shorts-sound-text">
            ♫ Original Sound - webnovas AI Neural Engine
          </span>
        </div>
      </div>

      {/* Animated Bottom Red Progress Line */}
      <div className="ai-shorts-progress-bar">
        <div className="ai-shorts-progress-fill" />
      </div>
    </div>
  );
};

export default AIShortsCard;
