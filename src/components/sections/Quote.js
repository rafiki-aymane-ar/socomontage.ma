import React from 'react';
import SectionTitle from '../ui/SectionTitle';

const Quote = () => {
    return (
        <section className="quote-section" id="quote">
            <div className="container">
                <SectionTitle title="DEMANDE DE DEVIS" centered={true} />

                <div className="quote-container reveal reveal-up reveal-delay-1">
                    <div className="quote-content">
                        <h3 className="quote-subtitle">Vous avez un projet en tête ?</h3>
                        <p className="quote-text">
                            Remplissez le formulaire ci-dessous et notre équipe d'experts vous contactera dans les plus brefs délais pour discuter de vos besoins et vous fournir une estimation personnalisée.
                        </p>
                        <div className="quote-info-items">
                            <div className="quote-info-item">
                                <span className="quote-info-label">Réponse rapide :</span>
                                <span className="quote-info-value">Sous 24h ouvrées</span>
                            </div>
                            <div className="quote-info-item">
                                <span className="quote-info-label">Support :</span>
                                <span className="quote-info-value">Expertise technique dédiée</span>
                            </div>
                        </div>
                    </div>

                    <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <input type="text" placeholder="Nom Complet / Entreprise" className="form-input" required />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <input type="email" placeholder="Email Professionnel" className="form-input" required />
                            </div>
                            <div className="form-group">
                                <input type="tel" placeholder="Téléphone" className="form-input" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <select className="form-input" required defaultValue="">
                                <option value="" disabled>Type de Service</option>
                                <option value="construction">Construction Métallique</option>
                                <option value="chaudronnerie">Chaudronnerie</option>
                                <option value="maintenance">Maintenance Industrielle</option>
                                <option value="montage">Montage</option>
                                <option value="autre">Autre</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Description du projet..." className="form-input form-textarea" rows="4" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-filled btn-quote-submit">Envoyer la demande</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Quote;
