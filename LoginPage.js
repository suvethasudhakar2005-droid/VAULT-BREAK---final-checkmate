import React, { useEffect, useState } from 'react';

export default function Timer({ remaining, isStarted, isEnded }) {
  const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
  const secs = (remaining % 60).toString().padStart(2, '0');
  const isLow = remaining <= 60 && remaining > 0;
  const isDead = remaining <= 0 || isEnded;

  const color = isDead ? '#ff4444' : isLow ? '#ff8c00' : '#f0c040';

  return (
    <div style={{
      textAlign: 'center',
      padding: '20px',
      background: '#0d0d0d',
      borderRadius: '12px',
      border: `2px solid ${color}44`,
      boxShadow: `0 0 20px ${color}22`,
    }}>
      <div style={{ fontSize: '11px', color: '#888', letterSpacing: '2px', marginBottom: '6px', fontWeight: 600 }}>
        {isEnded ? '⏱ EVENT ENDED' : !isStarted ? '⏱ WAITING FOR START' : isLow ? '⚠️ TIME RUNNING OUT' : '⏱ TIME REMAINING'}
      </div>
      <div style={{
        fontFamily: 'Cinzel, serif',
        fontSize: '52px',
        fontWeight: 900,
        color,
        letterSpacing: '4px',
        animation: isLow && !isDead ? 'pulse-red 1s infinite' : 'none',
        lineHeight: 1,
      }}>
        {!isStarted ? '--:--' : `${mins}:${secs}`}
      </div>
    </div>
  );
}
