function App() {
    return (
        <div className="site-shell" id="top">
            <header className="site-header">
                <a className="brand" href="#top" aria-label="Northstar home">
                    <span className="brand-mark" aria-hidden="true">N</span>
                    <span>northstar<span className="brand-period">.</span></span>
                </a>
                <nav aria-label="Main navigation">
                    <a href="#contact">Contact</a>
                    <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
                </nav>
            </header>

            <main>
                <section className="hero" aria-labelledby="page-title">
                    <div className="hero-copy">
                        <p className="eyebrow"><span className="status-dot" /> CONTACT OUR TEAM</p>
                        <h1 id="page-title">Let’s start a<br /><span>conversation.</span></h1>
                        <p className="hero-description">
                            Tell us how we can help. Share a few details below and our team
                            will get back to you as soon as possible.
                        </p>
                    </div>
                    <div className="hero-note" aria-label="Response time">
                        <span className="note-icon" aria-hidden="true">24h</span>
                        <span><strong>Prompt, personal support</strong><br />We aim to respond within one business day</span>
                    </div>
                    <span className="hero-orb hero-orb-one" aria-hidden="true" />
                    <span className="hero-orb hero-orb-two" aria-hidden="true" />
                </section>

                <section className="contact-layout" id="contact" aria-label="Contact information and form">
                    <aside className="contact-sidebar">
                        <div>
                            <p className="section-kicker">CONTACT DETAILS</p>
                            <h2>We’re here<br />to help.</h2>
                            <p className="sidebar-copy">
                                Contact us directly or send a message using the form.
                            </p>
                        </div>

                        <div className="contact-methods">
                            <a className="contact-method" href="mailto:hello@example.com">
                                <span className="method-icon" aria-hidden="true">✉</span>
                                <span><small>EMAIL US</small><strong>hello@example.com</strong></span>
                                <span className="method-arrow" aria-hidden="true">↗</span>
                            </a>
                            <a className="contact-method" href="tel:+15550000000">
                                <span className="method-icon" aria-hidden="true">☎</span>
                                <span><small>CALL US</small><strong>+1 (555) 000-0000</strong></span>
                                <span className="method-arrow" aria-hidden="true">↗</span>
                            </a>
                        </div>

                        <div className="availability">
                            <span className="availability-dot" />
                            <span><strong>Available Monday–Friday</strong><br />9:00 am – 5:00 pm</span>
                        </div>
                        <span className="sidebar-decoration" aria-hidden="true">✳</span>
                    </aside>

                    <div className="form-panel">
                        <div className="form-heading">
                            <div>
                                <p className="section-kicker">SEND AN ENQUIRY</p>
                                <h2>How can we help?</h2>
                            </div>
                        </div>

                        <form className="contact-form">
                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="name">Your name <span>*</span></label>
                                    <input autoComplete="name" id="name" name="name" placeholder="Jane Smith" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="email">Email address <span>*</span></label>
                                    <input autoComplete="email" id="email" name="email" placeholder="jane@company.com" required type="email" />
                                </div>
                            </div>

                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="phone">Phone number</label>
                                    <input autoComplete="tel" id="phone" name="phone" placeholder="+1 (555) 000-0000" type="tel" />
                                </div>
                                <fieldset className="rating-field">
                                    <legend>Rate your experience <span>*</span></legend>
                                    <div className="rating-options">
                                        <label className="rating-option">
                                            <input name="rating" required type="radio" value="1" />
                                            <span>1</span>
                                        </label>
                                        <label className="rating-option">
                                            <input name="rating" type="radio" value="2" />
                                            <span>2</span>
                                        </label>
                                        <label className="rating-option">
                                            <input name="rating" type="radio" value="3" />
                                            <span>3</span>
                                        </label>
                                        <label className="rating-option">
                                            <input name="rating" type="radio" value="4" />
                                            <span>4</span>
                                        </label>
                                        <label className="rating-option">
                                            <input name="rating" type="radio" value="5" />
                                            <span>5</span>
                                        </label>
                                    </div>
                                </fieldset>
                            </div>

                            <div className="field">
                                <label htmlFor="comment">Your message <span>*</span></label>
                                <textarea id="comment" name="comment" placeholder="Please provide a few details..." required rows="4" />
                            </div>

                            <div className="form-footer">
                                <p><span aria-hidden="true">↳</span> Your contact details will only be used to respond to your enquiry.</p>
                                <div className="form-actions">
                                    <button className="button button-primary" type="submit">
                                        Send enquiry <span aria-hidden="true">↗</span>
                                    </button>
                                    <button className="button button-secondary" type="reset">Clear form</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <a className="brand footer-brand" href="#top">
                    <span className="brand-mark" aria-hidden="true">N</span>
                    <span>northstar<span className="brand-period">.</span></span>
                </a>
                <p>We look forward to hearing from you.</p>
                <a href="#top">Back to top ↑</a>
            </footer>
        </div>
    );
}

export default App;
