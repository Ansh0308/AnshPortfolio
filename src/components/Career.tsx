import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech — ICT</h4>
                <h5>Marwadi University, Rajkot</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Pursuing B.Tech in Information and Communication Technology with
              a focus on Data Structures, Algorithms, full-stack web development,
              IoT systems, and machine learning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>General Secretary</h4>
                <h5>Competitive Programming Club, Marwadi University</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Organized workshops and coding contests. Mentored 50+ students in
              DSA and competitive programming. Conducted a workshop on creating
              custom C libraries and header files for junior students.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Top 15 Finalist — Tic-Tech-Toe 2025</h4>
                <h5>DAIICT Hackathon (150+ teams)</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built PackPal — a collaborative group logistics organizer — and
              reached the final 15 out of 150+ teams. Also qualified the first
              round of Hackentine and won the internal round of Smart India
              Hackathon 2024.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
