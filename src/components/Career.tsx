import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My <span>Education</span>
          <br />
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Computer Science & Engineering</h4>
                <h5>Pursuing</h5>
              </div>
              <h3>Ongoing</h3>
            </div>
            <p>
              Currently pursuing Bachelor's degree in Computer Science & Engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in Information Technology</h4>
                <h5>Government Polytechnic , Dehradun</h5>
              </div>
              <h3>2021 - 2024</h3>
            </div>
            <p>
              Completed Diploma in Information Technology from Government Polytechnic , Dehradun.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
