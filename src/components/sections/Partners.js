import React, { useRef, useEffect } from 'react';
import SectionTitle from '../ui/SectionTitle';
import { partners } from '../../data/partners';

const Partners = () => {
    const partnersTrackRef = useRef(null);
    const partnersAnimationRef = useRef(null);
    const partnersStateRef = useRef({
        currentPos: 0,
        isDragging: false,
        startX: 0,
        startPos: 0,
        velocity: -1,
        lastPageX: 0,
        lastTime: 0
    });

    useEffect(() => {
        const cardWidth = 180;
        const gap = 80;
        const itemWidth = cardWidth + gap;
        const totalSetWidth = partners.length * itemWidth;
        let lastFrameTime = performance.now();

        const animate = () => {
            const now = performance.now();
            const dt = (now - lastFrameTime) / 16.67;
            lastFrameTime = now;

            const state = partnersStateRef.current;

            if (!state.isDragging) {
                state.currentPos += state.velocity * dt;
                const targetVelocity = -1;
                state.velocity += (targetVelocity - state.velocity) * 0.05 * dt;
            } else {
                if (now - state.lastTime > 100) {
                    state.velocity = 0;
                }
            }

            while (state.currentPos <= -totalSetWidth) {
                state.currentPos += totalSetWidth;
                if (state.isDragging) state.startPos += totalSetWidth;
            }
            while (state.currentPos > 0) {
                state.currentPos -= totalSetWidth;
                if (state.isDragging) state.startPos -= totalSetWidth;
            }

            if (partnersTrackRef.current) {
                partnersTrackRef.current.style.transform = `translate3d(${state.currentPos}px, 0, 0)`;
            }

            partnersAnimationRef.current = requestAnimationFrame(animate);
        };

        partnersAnimationRef.current = requestAnimationFrame(animate);

        return () => {
            if (partnersAnimationRef.current) {
                cancelAnimationFrame(partnersAnimationRef.current);
            }
        };
    }, []);

    const handleDragStart = (e) => {
        const pageX = e.pageX || (e.touches && e.touches[0].pageX);
        const state = partnersStateRef.current;
        state.isDragging = true;
        state.startX = pageX;
        state.startPos = state.currentPos;
        state.lastPageX = pageX;
        state.lastTime = performance.now();
        state.velocity = 0;

        if (partnersTrackRef.current) {
            partnersTrackRef.current.style.cursor = 'grabbing';
            partnersTrackRef.current.style.transition = 'none';
        }
    };

    const handleDragMove = (e) => {
        const state = partnersStateRef.current;
        if (!state.isDragging) return;

        const pageX = e.pageX || (e.touches && e.touches[0].pageX);
        const now = performance.now();
        const diff = pageX - state.startX;
        const dx = pageX - state.lastPageX;
        const dt = now - state.lastTime;

        if (dt > 0) {
            state.velocity = state.velocity * 0.4 + dx * 0.6;
        }

        state.lastPageX = pageX;
        state.lastTime = now;
        state.currentPos = state.startPos + diff;
    };

    const handleDragEnd = () => {
        partnersStateRef.current.isDragging = false;
        if (partnersTrackRef.current) {
            partnersTrackRef.current.style.cursor = 'grab';
        }
    };

    return (
        <section className="partners-section" id="partners">
            <div className="container">
                <SectionTitle title="NOS PARTENAIRES" centered={true} />

                <div className="partners-slider-container reveal reveal-up reveal-delay-1">
                    <div
                        className="partners-track"
                        ref={partnersTrackRef}
                        onMouseDown={handleDragStart}
                        onTouchStart={handleDragStart}
                        onMouseMove={handleDragMove}
                        onTouchMove={handleDragMove}
                        onMouseUp={handleDragEnd}
                        onMouseLeave={handleDragEnd}
                        onTouchEnd={handleDragEnd}
                    >
                        {partners.map((partner, index) => (
                            <div className={`partner-logo-box logo-${partner.type} logo-${partner.name.toLowerCase()}`} key={`p1-${index}`}>
                                <img src={`/assets/partenaires/${partner.logo}`} alt={partner.name} title={partner.name} draggable={false} />
                            </div>
                        ))}
                        {partners.map((partner, index) => (
                            <div className={`partner-logo-box logo-${partner.type} logo-${partner.name.toLowerCase()}`} key={`p2-${index}`}>
                                <img src={`/assets/partenaires/${partner.logo}`} alt={partner.name} title={partner.name} draggable={false} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
