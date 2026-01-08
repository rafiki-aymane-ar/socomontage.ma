import React from 'react';

const SectionTitle = ({ title, showLine = true, centered = false }) => {
    return (
        <div className={`section-title-wrapper reveal reveal-up ${centered ? 'partners-title' : ''}`}>
            {centered && showLine && <div className="title-line"></div>}
            <h2 className="section-title">{title}</h2>
            {showLine && <div className="title-line"></div>}
        </div>
    );
};

export default SectionTitle;
