import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setActiveSection, setScrolled, setNearFooter } from '../store/slices/uiSlice';

export const useScrollReveal = (showAllProjects) => {
    const dispatch = useDispatch();

    useEffect(() => {
        // Nav Observer
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        dispatch(setActiveSection(entry.target.id));
                    }
                });
            },
            { threshold: 0.2, rootMargin: '-100px 0px -40% 0px' }
        );

        // Reveal Observer
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-active', 'is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const sections = document.querySelectorAll('section');
        sections.forEach(section => navObserver.observe(section));

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => revealObserver.observe(el));

        const handleScroll = () => {
            dispatch(setScrolled(window.scrollY > 20));

            const footer = document.querySelector('.footer');
            if (footer) {
                const footerTop = footer.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                dispatch(setNearFooter(footerTop <= windowHeight));
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            sections.forEach(section => navObserver.unobserve(section));
            revealElements.forEach(el => revealObserver.unobserve(el));
            window.removeEventListener('scroll', handleScroll);
        };
    }, [dispatch, showAllProjects]);
};
