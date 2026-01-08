import React from 'react';
import { useSelector } from 'react-redux';

const Sidebars = ({ scrollToSection }) => {
    const { nearFooter, activeSection } = useSelector((state) => state.ui);

    const ArrowDownIcon = ({ style }) => (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', ...style }}
        >
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
    );

    const handleScrollClick = () => {
        if (nearFooter) {
            scrollToSection('home');
        } else {
            const flow = ['home', 'about', 'services', 'projects', 'quote', 'jobs'];
            const currentIndex = flow.indexOf(activeSection);
            if (currentIndex !== -1 && currentIndex < flow.length - 1) {
                scrollToSection(flow[currentIndex + 1]);
            } else {
                scrollToSection('about');
            }
        }
    };

    return (
        <div className={`layout-sidebars-sticky ${nearFooter ? 'near-footer' : ''}`}>
            <div className="social-sidebar-sticky">
                <div className="social-icon">
                    <img src="/assets/google-maps.png" alt="Google Maps" />
                </div>
                <div className="social-icon">
                    <img src="/assets/linkedin.png" alt="LinkedIn" />
                </div>
                <div className="sidebar-line-sticky"></div>
            </div>

            <div className="scroll-indicator-sticky" onClick={handleScrollClick}>
                <div className="scroll-indicator-circle">
                    <ArrowDownIcon style={nearFooter ? { transform: 'rotate(180deg)' } : {}} />
                </div>
                <span className="scroll-text">{nearFooter ? 'REMONTER' : 'VOIR PLUS'}</span>
            </div>
        </div>
    );
};

export default Sidebars;
