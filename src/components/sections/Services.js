import React, { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveServiceId } from '../../store/slices/uiSlice';
import SectionTitle from '../ui/SectionTitle';
import { servicesList } from '../../data/services';

const Services = () => {
    const dispatch = useDispatch();
    const { activeServiceId } = useSelector((state) => state.ui);
    const servicesTabsRef = useRef(null);

    const scrollServices = (direction) => {
        if (servicesTabsRef.current) {
            const scrollAmount = 200;
            servicesTabsRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const currentService = servicesList[activeServiceId];

    return (
        <section className="services-section" id="services">
            <div className="container">
                <SectionTitle title="NOS SERVICES" />

                <div className="services-content-wrapper reveal reveal-up reveal-delay-1">
                    <div className="services-tabs-container">
                        <div className="services-tabs" ref={servicesTabsRef}>
                            {servicesList.map((service, index) => (
                                <button
                                    key={service.id}
                                    className={`service-tab-btn ${activeServiceId === index ? 'active' : ''}`}
                                    onClick={() => dispatch(setActiveServiceId(index))}
                                >
                                    {service.title}
                                </button>
                            ))}
                        </div>
                        <div className="services-scroll-controls">
                            <button className="scroll-ctrl-btn" onClick={() => scrollServices('left')}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                            </button>
                            <button className="scroll-ctrl-btn" onClick={() => scrollServices('right')}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                            </button>
                        </div>
                    </div>

                    <div className="services-display-area">
                        <div className="service-detail fade-in-key" key={activeServiceId}>
                            <h3 className="service-detail-title">
                                Ingénierie & Montage <span className="highlight-blue">@ {currentService.title}</span>
                            </h3>
                            <div className="service-image-container">
                                <img src={currentService.image} alt={currentService.title} className="service-img" />
                            </div>
                            <p className="service-detail-description">
                                {currentService.description}
                            </p>
                            <ul className="service-tasks-list">
                                {currentService.tasks.map((task, i) => (
                                    <li key={i} className="service-task-item">
                                        <span className="task-bullet">▹</span>
                                        {task}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
