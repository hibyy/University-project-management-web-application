import React, { useState } from "react";
import "./MultiStepForm.css";
import CustomDropdown from "./CustomDropdown";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    level: "",
    speciality: "",
    docs: null,
    membersCount: 0,
    teamMembers: [],
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "docs") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleMemberChange = (index, e) => {
    const { value } = e.target;
    const updatedMembers = [...formData.teamMembers];
    updatedMembers[index] = { ...updatedMembers[index], email: value };
    setFormData({ ...formData, teamMembers: updatedMembers });
  };

  const handleMemberCountChange = (e) => {
    const count = Math.max(0, Math.min(5, Number(e.target.value)));
    const currentMembers = formData.teamMembers;

    if (count > currentMembers.length) {
      const newMembers = Array(count - currentMembers.length).fill({ email: "" });
      setFormData({ ...formData, membersCount: count, teamMembers: [...currentMembers, ...newMembers] });
    } else if (count < currentMembers.length) {
      const emptyMembers = currentMembers.filter((member) => member.email.trim() === "");
      const filledMembers = currentMembers.filter((member) => member.email.trim() !== "");
      const membersToRemove = currentMembers.length - count;

      if (emptyMembers.length >= membersToRemove) {
        const updatedMembers = [
          ...filledMembers,
          ...emptyMembers.slice(0, emptyMembers.length - membersToRemove),
        ];
        setFormData({ ...formData, membersCount: count, teamMembers: updatedMembers });
      } else {
        alert("Cannot decrease count: Some fields being removed are filled.");
      }
    }
  };

    const nextStep = () => {
      // Check if all required fields are filled
      if (
        !formData.title ||
        !formData.description ||
        !formData.level ||
        (!formData.speciality && !isSpecialityDisabled) ||
        !formData.docs
      ) {
        alert("Please fill out all required fields.");
        return;
      }
    
      // Proceed to the next step
      setStep((prev) => prev + 1);
    };
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", {
      ...formData,
      teamLeader: "teamleader@example.com",
    });
    nextStep();
  };

  const isSpecialityDisabled = formData.level === "2CP" || formData.level === "1CS";

  return (
    <div className="form-wrapper">
      <div className="stepper">
        <div className={`step ${step >= 1 ? "active" : ""}`}>1</div>
        <div className={`line ${step >= 2 ? "active" : ""}`} />
        <div className={`step ${step >= 2 ? "active" : ""}`}>2</div>
      </div>

      {step === 1 && (
        <form className="form-content" onSubmit={(e) => e.preventDefault()}>
          <h2>Project Details</h2>
          <p>Enter your Project details</p>

          <label>Project Title</label>
          <input
            type="text"
            name="title"
            placeholder="Project title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Study Level</label>
          <CustomDropdown
            options={[
              { value: "2CP", label: "2CP" },
              { value: "1CS", label: "1CS" },
              { value: "2CS", label: "2CS" },
              { value: "3CS", label: "3CS" },
            ]}
            selectedValue={formData.level}
            onSelect={(value) => setFormData({ ...formData, level: value })}
            placeholder="Select level"
            required
          />

          <label>Speciality</label>
          <CustomDropdown
            options={[
              { value: "SI", label: "SI" },
              { value: "ISI", label: "ISI" },
              { value: "IL", label: "IL" },
            ]}
            selectedValue={formData.speciality}
            onSelect={(value) => setFormData({ ...formData, speciality: value })}
            placeholder="Select a speciality"
            disabled={isSpecialityDisabled}
            required={!isSpecialityDisabled}
          />

          <label>Project Docs</label>
          <div className="custom-file-input" onClick={() => document.getElementById("file-input").click()}>
            <input
              type="text"
              placeholder="Technical sheet"
              readOnly
              value={formData.docs ? formData.docs.name : ""}
              required
            />
            <span className="attach-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6h-1.5v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6H16.5z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <input
              type="file"
              id="file-input"
              name="docs"
              onChange={handleChange}
              style={{ display: "none" }}
            />
            
          </div>

          <div className="buttons">
            <button type="button" className="btn-primary" onClick={nextStep}>
              Next Step
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="form-content" onSubmit={handleSubmit}>
          <h2>Team Info</h2>
          <p>Project will be supervised by a team?</p>

          <label>Number of Additional Members (0-5)</label>
          <input
            type="number"
            min={0}
            max={5}
            value={formData.membersCount}
            onChange={handleMemberCountChange}
          />

          <div className="team-leader">
            <label>Team Leader Email</label>
            <input
              type="email"
              placeholder="teamleader@example.com"
              value="m.hammadouche@esi-sba.dz" /* njibha mn login psq li ydir depot hwa TL :)*/
              disabled
              className="member-email-input"
            />
          </div>

          <div className="team-arborescence">
            {formData.membersCount > 0 && <div className="top-circle"></div>}

            {formData.teamMembers.map((member, index) => (
              <div key={index} className="member-node">
                <div className="member-line"></div>
                <div className="member-input">
                  <label>Member {index + 1} infos</label>
                  <input
                    type="email"
                    placeholder="Email"
                    value={member.email}
                    onChange={(e) => handleMemberChange(index, e)}
                    required
                    className="member-email-input"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="buttons">
            <button type="button" className="btn-outline" onClick={prevStep}>
              Previous Step
            </button>
            <button type="submit" className="btn-primary">
              Submit
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="form-success">
          <svg width="795" height="197" viewBox="0 0 795 197" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect opacity="0.5" x="309.123" width="70.4803" height="70.4803" rx="10" fill="#FF6600"/>
            <rect opacity="0.5" x="464.941" y="44.9471" width="40.1465" height="40.1465" rx="10" fill="#FF6600"/>
            <rect opacity="0.5" x="289.912" y="102.379" width="43.1186" height="43.1186" rx="8" fill="#FF6600"/>
            <rect opacity="0.5" x="446.19" y="146.069" width="50.0385" height="50.0385" rx="8" fill="#FF6600"/>
            <circle cx="404.059" cy="107.172" r="82.045" fill="#FF6600"/>
            <g filter="url(#filter0_d_109_957)">
              <path d="M372.996 111.609L390.746 129.358L435.12 84.984" fill="#FF6600"/>
              <path d="M372.996 111.609L390.746 129.358L435.12 84.984" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <defs>
              <filter id="filter0_d_109_957" x="338.996" y="54.984" width="130.124" height="112.374" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="15"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.290196 0 0 0 0 0.227451 0 0 0 0 1 0 0 0 0.3 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_109_957"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_109_957" result="shape"/>
              </filter>
            </defs>
          </svg>

          <h2>Form Submitted Successfully</h2>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;