import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setShowAllProjects } from '../../store/slices/uiSlice';
import SectionTitle from '../ui/SectionTitle';
import { projectsList } from '../../data/projects';

const Projects = () => {
    const dispatch = useDispatch();
    const { showAllProjects } = useSelector((state) => state.ui);

    const displayedProjects = showAllProjects ? projectsList : projectsList.slice(0, 4);

    const handleToggleProjects = () => {
        if (showAllProjects) {
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
        dispatch(setShowAllProjects(!showAllProjects));
    };

    return (
        <section className="projects-section" id="projects">
            <div className="container">
                <SectionTitle title="NOS PROJETS" />

                <div className="projects-grid">
                    {displayedProjects.map((project, index) => (
                        <div
                            className={`project-featured reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                            key={project.id}
                            id={`project-${project.id}`}
                        >
                            <div className="project-content">
                                <div>
                                    <p className="project-category">{project.category}</p>
                                    <h3 className="project-title">{project.title}</h3>
                                    <div className="project-description-box">
                                        <p>{project.description}</p>
                                    </div>
                                    <ul className="project-tech-list">
                                        {project.tech.map((t, i) => (
                                            <li key={i}>{t}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="project-image-wrapper">
                                <div className="project-image-src" style={{ backgroundImage: `url(${project.image})` }}></div>
                            </div>
                        </div>
                    ))}
                </div>

                {projectsList.length > 4 && (
                    <div className="show-more-container reveal reveal-up" style={{ textAlign: 'center', marginTop: '40px' }}>
                        <button
                            className="btn btn-filled show-more-btn"
                            onClick={handleToggleProjects}
                        >
                            {showAllProjects ? 'VOIR MOINS' : 'VOIR PLUS DE PROJETS'}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
