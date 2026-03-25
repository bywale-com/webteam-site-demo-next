'use client';

import { useEffect } from 'react';

/**
 * Legacy `agent.js` from webteam_site_demo (vanilla) — loaded once after mount.
 * Full React port can replace this later; keeps behavior identical for migration.
 */
export default function Agent() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.__wt6AgentScriptLoaded) return;
    window.__wt6AgentScriptLoaded = true;
    const s = document.createElement('script');
    s.src = '/agent.js';
    s.async = false;
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <div
        id="agent-bubble"
        className="agent-bubble"
        role="button"
        tabIndex={0}
        aria-label="Open conversation"
      >
        <div className="agent-bubble-teaser" id="agent-bubble-teaser" aria-hidden="true">
          <span className="agent-bubble-teaser-inner">
            <span
              className="agent-type-text agent-bubble-teaser-text"
              id="agent-bubble-teaser-text"
            />
            <span
              className="agent-type-cursor agent-bubble-teaser-cursor"
              id="agent-bubble-teaser-cursor"
              aria-hidden="true"
            />
          </span>
        </div>
        <div className="agent-bubble-orbit">
          <div className="agent-bubble-surface">
            <video
              className="agent-bubble-video"
              src="/grok-video-dba8a818-4ac7-4bcb-9f8c-23092930dd3b.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
            <div className="agent-bubble-pulse" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div
        id="agent-panel"
        className="agent-panel"
        role="dialog"
        aria-modal="true"
        aria-label="WebTeam conversation"
      >
        <video
          className="agent-panel-video"
          src="/grok-video-dba8a818-4ac7-4bcb-9f8c-23092930dd3b.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="agent-panel-scrim" aria-hidden="true" />
        <button type="button" id="agent-close" className="agent-close" aria-label="Close">
          ×
        </button>
        <div className="agent-panel-body">
          <div id="agent-feed" className="agent-feed" hidden aria-hidden="true" />

          <div className="agent-notegraph-zone" id="agent-notegraph-zone">
            <div id="notegraph-container" className="notegraph-container is--hidden">
              <iframe
                id="notegraph-frame"
                src="/notegraph.html"
                className="notegraph-frame"
                title="Notegraph canvas"
                sandbox="allow-scripts allow-same-origin"
              />
              <button type="button" id="notegraph-close" className="notegraph-close">
                ↓ hide
              </button>
            </div>
          </div>

          <div className="agent-conversation-zone">
            <div className="agent-col">
              <div className="agent-caption-block" id="agent-caption-block" />
            </div>
            <div className="user-col" id="agent-user-col" />
          </div>

          <div className="agent-voice-bar">
            <div className="agent-input-row">
              <input
                id="agent-input"
                type="text"
                placeholder="Say something…"
                autoComplete="off"
              />
              <button type="button" id="agent-send" className="agent-send-btn" aria-label="Send">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
            </div>
          </div>

          <div className="agent-panel-spacer" aria-hidden="true" />
        </div>
      </div>

      <aside id="agent-notepad" className="agent-notepad" aria-label="Agent notes" hidden>
        <div className="agent-notepad-rail" />
        <div className="agent-notepad-inner">
          <p className="agent-notepad-title">Session notes</p>
          <ul id="agent-notepad-list" className="agent-notepad-list">
            <li>Enhanced experience active</li>
            <li>Mic / voice lane toggled on</li>
            <li>Visitor engaged with demo script</li>
          </ul>
        </div>
      </aside>
    </>
  );
}
