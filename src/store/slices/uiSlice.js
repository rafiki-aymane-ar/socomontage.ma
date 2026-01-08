import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isMobileMenuOpen: false,
    isAboutExpanded: false,
    activeSection: 'home',
    scrolled: false,
    isModalOpen: false,
    activeServiceId: 0,
    showAllProjects: false,
    nearFooter: false,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleMobileMenu: (state) => {
            state.isMobileMenuOpen = !state.isMobileMenuOpen;
            if (state.isMobileMenuOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'visible';
                state.isAboutExpanded = false;
            }
        },
        closeMobileMenu: (state) => {
            state.isMobileMenuOpen = false;
            state.isAboutExpanded = false;
            document.body.style.overflow = 'visible';
        },
        toggleAboutExpanded: (state) => {
            state.isAboutExpanded = !state.isAboutExpanded;
        },
        setActiveSection: (state, action) => {
            state.activeSection = action.payload;
        },
        setScrolled: (state, action) => {
            state.scrolled = action.payload;
        },
        setModalOpen: (state, action) => {
            state.isModalOpen = action.payload;
        },
        setNearFooter: (state, action) => {
            state.nearFooter = action.payload;
        },
        setActiveServiceId: (state, action) => {
            state.activeServiceId = action.payload;
        },
        setShowAllProjects: (state, action) => {
            state.showAllProjects = action.payload;
        },
    },
});

export const {
    toggleMobileMenu,
    closeMobileMenu,
    toggleAboutExpanded,
    setActiveSection,
    setScrolled,
    setModalOpen,
    setNearFooter,
    setActiveServiceId,
    setShowAllProjects
} = uiSlice.actions;

export default uiSlice.reducer;
