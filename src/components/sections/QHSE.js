import React from 'react';
import SectionTitle from '../ui/SectionTitle';

const QHSE = () => {
    return (
        <section className="qhse-section" id="qhse">
            <div className="container">
                <SectionTitle title="POLITIQUE QHSE" centered={true} />
                <div className="qhse-grid">
                    <div className="qhse-left reveal reveal-left">
                        <img src="/assets/QHSE-FRENCH-480x340.jpg.webp" alt="QHSE Policy" className="qhse-img" />
                    </div>
                    <div className="qhse-right reveal reveal-right">

                        <div className="qhse-content">
                            <p className="qhse-text">
                                La santé et la sécurité au travail, ainsi que la protection de l'environnement, Sont au cœur de nos préoccupations. Notre politique QHSE vise l'excellence Opérationnelle à travers :
                            </p>
                            <ul className="qhse-list">
                                <li><span className="task-bullet">▹</span> Zéro accident sur tous nos chantiers.</li>
                                <li><span className="task-bullet">▹</span> Formation continue de nos collaborateurs aux risques métiers.</li>
                                <li><span className="task-bullet">▹</span> Conformité rigoureuse aux normes environnementales en vigueur.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QHSE;
