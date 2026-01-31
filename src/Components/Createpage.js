import React from 'react';
import '../Css/Createpage.css'
const CreatePage = () => {
  return (
    <>
    <div className="container py-5">
      <div className="row g-5">
        
        {/* Left Column: Input Form */}
        <div className="col-lg-6">
          <h1 className="fw-bold mb-1">Create with GenNova</h1>
          <p className="text-secondary mb-4">Bring your ideas to life with the power of AI</p>

          <div className="gennova-card p-4">
            {/* Step 1 */}
            <div className="mb-4">
              <label className="fw-bold mb-2">1. Describe Your Vision</label>
              <textarea 
                className="form-control bg-dark text-white border-secondary" 
                rows="5" 
                style={{ borderRadius: '10px' }}
              ></textarea>
            </div>

            {/* Step 2 */}
            <div className="mb-4">
              <label className="fw-bold mb-2">2. Choose a Format</label>
              <div className="d-flex flex-wrap gap-2">
                {['Banner', 'Poster', 'ID Card', 'Certificate', 'Brochure'].map(item => (
                  <button key={item} className="btn btn-outline-custom">{item}</button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="mb-4">
              <label className="fw-bold mb-2">3. Select a Style</label>
              <div className="d-flex flex-wrap gap-2">
                {['Minimal', 'Funky', 'Retro', 'Elegant', 'Corporate'].map(item => (
                  <button key={item} className={`btn btn-outline-custom ${item === 'Retro' ? 'active' : ''}`}>{item}</button>
                ))}
              </div>
            </div>

            <button className="btn btn-generate w-100 py-3 text-white mt-2">
              Generate Design ✨
            </button>
          </div>
        </div>

        {/* Right Column: Preview Card */}
        <div className="col-lg-6">
          <div className="preview-card p-5 d-flex flex-column align-items-center justify-content-between text-center">
            <div>
              <h2 className="fw-bold mb-0">Donate Blood</h2>
              <p className="text-info small">Save a Life</p>
            </div>

            {/* Placeholder for the large location/drop icon */}
            <div className="my-4">
               <div style={{ fontSize: '150px', color: '#ff40ff' }}>📍</div>
            </div>

            <div className="small">
              <hr className="w-25 mx-auto border-info opacity-100 mb-4" />
              <p className="mb-1">Venue: Vivekanand Education Society Institute of Technology</p>
              <p className="text-secondary">Date: 29-10-2025</p>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default CreatePage;