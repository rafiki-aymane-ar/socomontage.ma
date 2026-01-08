import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setActiveSection, setScrolled, setNearFooter } from '../store/slices/uiSlice';

export const useScrollReveal = (showAllProjects) => {
    const dispatch = useDispatch();

    useEffect(() => {
        // Nav Observer - Also handles section visibility for CSS rules
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        dispatch(setActiveSection(entry.target.id));
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '-10% 0px -40% 0px' }
        );

        // Reveal Observer for individual elements
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-active');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05 }
        );

        const observeElements = () => {
            const sections = document.querySelectorAll('section');
            sections.forEach(section => {
                navObserver.observe(section);
                // Hero section should be visible immediately
                if (section.id === 'home') {
                    section.classList.add('is-visible');
                }
            });

            const revealElements = document.querySelectorAll('.reveal');
            revealElements.forEach(el => {
                revealObserver.observe(el);

                // Immediate check for elements already in view
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.classList.add('reveal-active');
                    revealObserver.unobserve(el);
                }
            });
        };

        observeElements();

        // Re-check after a short delay for late-mounting components
        const timeoutId = setTimeout(observeElements, 500);

        const handleScroll = () => {
            dispatch(setScrolled(window.scrollY > 20));
            const footer = document.querySelector('.footer');
            if (footer) {
                const footerTop = footer.getBoundingClientRect().top;
                dispatch(setNearFooter(footerTop <= window.innerHeight));
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            navObserver.disconnect();
            revealObserver.disconnect();
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(timeoutId);
        };
    }, [dispatch, showAllProjects]);
};
