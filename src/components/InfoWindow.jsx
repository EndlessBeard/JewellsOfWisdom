import React from 'react'

export default function InfoWindow({ type, data, onClose, style, show = false, noBg = true }){
  // Render inline (no portal) so positioning via inline `top/left` is relative
  // to the App layout/container. This keeps the window neatly below the
  // CardArc when App computes viewport coordinates.
  function renderBody(){
    if (type === 'aboutUs') return (
      <div>
        <div className="about-section"><strong>My background/credentials</strong><br/><span className="about-placeholder">[Add background/credentials here]</span></div>
        <div className="about-section"><strong>Mission</strong><br/><span className="about-placeholder">[Add mission here]</span></div>
        <div className="about-section"><strong>Vision</strong><br/><span className="about-placeholder">[Add vision here]</span></div>
        <div className="about-section"><strong>Values</strong><br/><span className="about-placeholder">[Add values here]</span></div>
      </div>
    );
    if (type === 'author') return (
      <div>
        <div className="author-section"><strong>Fiction</strong><div className="subsection">• Children</div><div className="subsection">• Adults</div></div>
        <div className="author-section"><strong>Nonfiction</strong><br/><span className="author-placeholder">[Nonfiction works]</span></div>
        <div className="author-section"><strong>Blog</strong><br/><span className="author-placeholder">[Blog information]</span></div>
        <div className="author-section"><strong>Subscription</strong><br/><span className="author-placeholder">$10/mo?</span></div>
      </div>
    );
    if (type === 'services') return (
      <div>
        <div className="services-section"><strong>Astrology</strong><br/><span className="services-placeholder">[Astrology services]</span></div>
        <div className="services-section"><strong>Tarot</strong><br/><span className="services-placeholder">[Tarot readings]</span></div>
        <div className="services-section"><strong>Past Life Regression</strong><br/><span className="services-placeholder">[Past life regression services]</span></div>
        <div className="services-section"><strong>Workshops</strong><br/><span className="services-placeholder">[Workshop offerings]</span></div>
        <div className="services-section"><strong>Retreat</strong><br/><span className="services-placeholder">[Retreat information]</span></div>
        <div className="services-section"><strong>Parties/Events</strong><br/><span className="services-placeholder">[Party and event services]</span></div>
        <div className="services-section"><strong>Coaching</strong><br/><span className="services-placeholder">[Coaching services]</span></div>
        <div className="services-section"><strong>Officiant</strong><br/><span className="services-placeholder">[Officiant services]</span></div>
      </div>
    );
    if (type === 'subscriptions') return (
      <div>
        <div className="menu-note">🌟 All subscribers receive a free 3 card pull in their birth month for the year ahead 🌟</div>
        {/* ...existing menu items omitted for brevity - reuse existing HTML in legacy file if desired */}
        <div className="menu-section"> <em>Subscription options (see legacy file for full list)</em> </div>
      </div>
    );
    if (type === 'shop') return (
      <div>
        <div style={{padding:10}}><strong>Mystical Shop</strong></div>
        <div><em>Use the Shop component (not yet implemented) to browse items.</em></div>
      </div>
    );
    if (typeof type === 'number'){
      // tarot card numeric
      const cardInfo = data || {};
      return (
        <div>
          <h3>{cardInfo.title}</h3>
          <p><strong>Meaning:</strong> {cardInfo.meaning}</p>
          <p><strong>Guidance:</strong> {cardInfo.guidance}</p>
        </div>
      )
    }
    return null;
  }

  const devDebugClass = (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'production') ? ' debug-forced' : ''
  // Center only when inline style sets left: '50%'. Remove diagnostic forced-centering.
  const centeredClass = (style && style.left === '50%') ? ' centered' : ''
  const noBgClass = noBg ? ' no-bg' : ''
  // when About Us, disable inner scrolling and allow it to sit under cards
  const aboutClass = (type === 'aboutUs') ? ' no-scroll about-under' : ''
  const windowNode = (
    <div className={`info-window${noBgClass}${aboutClass}${show ? ' show' : ''}${centeredClass}${devDebugClass}`} style={style} role="dialog" aria-hidden={!show} aria-label="Information window">
      <div className="info-content">
        <div className="info-header">
          <h2>{(typeof type === 'number') ? (data && data.title) || `Card ${type}` : (type && type.toString())}</h2>
        </div>
        <div className="info-body">{renderBody()}</div>
      </div>
    </div>
  )

  return windowNode
}
