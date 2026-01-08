import React from 'react';
import SectionTitle from '../ui/SectionTitle';

const QHSE = () => {
    return (
        <section className="qhse-section" id="qhse">
            <div className="container">
                <div className="qhse-grid">
                    <div className="qhse-left reveal reveal-left">
                        <img src="https://socomontage.ma/wp-content/uploads/2024/03/QHSE.jpg" alt="QHSE Policy" className="qhse-img" />
                    </div>
                    <div className="qhse-right reveal reveal-right">
                        <SectionTitle title="POLITIQUE QHSE" />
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
