import React, { useState, useEffect } from 'react';
import { getAllEnquiries } from '../services/enquiryDb';
import PingMetaLogo from './PingMetaLogo';
import './PingFloatingButton.css';

export default function PingFloatingButton({ onOpenEnquiry, onOpenAdmin }) {
  const [unreadCount, setUnreadCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Sync enquiry count to show badge if admin has new enquiries
  useEffect(() => {
    async function loadCount() {
      try {
        const list = await getAllEnquiries();
        const unread = list.filter((item) => item.status === 'New').length;
        setUnreadCount(unread);
      } catch (e) {
        // quiet ignore
      }
    }
    loadCount();

    const handleUpdate = () => loadCount();
    window.addEventListener('enquiry-database-updated', handleUpdate);
    return () => window.removeEventListener('enquiry-database-updated', handleUpdate);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    if (onOpenEnquiry) {
      onOpenEnquiry();
    } else {
      window.dispatchEvent(new CustomEvent('open-enquiry-modal'));
    }
  };

  const handleAdminClick = (e) => {
    e.stopPropagation();
    if (onOpenAdmin) {
      onOpenAdmin();
    } else {
      window.dispatchEvent(new CustomEvent('open-enquiry-admin'));
    }
  };

  return (
    <div
      className="ping-floating-container"
      onMouseEnter={() => {
        setIsHovered(true);
        setShowTooltip(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowTooltip(false);
      }}
    >
      {/* Tooltip Popup */}
      <div className={`ping-floating-tooltip ${showTooltip ? 'visible' : ''}`}>
        <div className="ping-tooltip-header">
          <span className="ping-dot-live"></span>
          <strong>Instant Project Enquiry</strong>
        </div>
        <p className="ping-tooltip-body">
          Ping Santhosh S. for custom quote, architecture &amp; delivery timeline.
        </p>
        {onOpenAdmin && (
          <button
            type="button"
            className="ping-tooltip-admin-link"
            onClick={handleAdminClick}
            title="Open Admin Enquiry Database"
          >
            📊 View Enquiry Database ({unreadCount} new)
          </button>
        )}
      </div>

      {/* Dynamic Pulse Wave Ring */}
      <div className="ping-radar-ring ring-1"></div>
      <div className="ping-radar-ring ring-2"></div>

      {/* Main "Ping" Pill Button (Exact Match to User Screenshot) */}
      <button
        type="button"
        id="ping-action-btn"
        className="ping-pill-button"
        onClick={handleClick}
        aria-label="Ping: Instant project enquiry form"
        title="Ping: Open Client Enquiry Form"
      >
        {/* Custom 3D Meta Infinity Ribbon Logo */}
        <span className="ping-icon-svg-wrapper">
          <PingMetaLogo
            width={26}
            height={17.5}
            className="ping-icon-svg ping-meta-loop-icon"
            idPrefix="ping-float-loop"
          />
        </span>

        {/* Bold Green "Ping" Label */}
        <span className="ping-text-label">Ping</span>

        {/* Optional Live New Enquiry Badge for Site Owner */}
        {unreadCount > 0 && (
          <span
            className="ping-badge-counter"
            title={`${unreadCount} new enquiries in database`}
            onClick={handleAdminClick}
          >
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
