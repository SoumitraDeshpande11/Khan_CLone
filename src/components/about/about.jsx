import React from "react";

const About = () => {
  return (
    <section
      style={{
        padding: "100px 0",
        backgroundColor: "#ffffff",
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          textAlign: "center",
          padding: "0 40px",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontSize: "56px",
            fontWeight: "700",
            color: "#0d1821",
            marginBottom: "80px",
            lineHeight: "1.2",
          }}
        >
          Why Khan Academy works
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "80px",
            marginTop: "80px",
            justifyItems: "center",
          }}
        >
          <div
            style={{
              textAlign: "center",
              maxWidth: "400px",
              padding: "20px",
            }}
          >
            <div
              style={{
                marginBottom: "40px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src="/src/assets/about-img/1.png"
                alt="Personalized learning"
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "contain",
                }}
              />
            </div>
            <h3
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#0d1821",
                marginBottom: "24px",
                lineHeight: "1.3",
              }}
            >
              Personalized learning
            </h3>
            <p
              style={{
                fontSize: "20px",
                color: "#576575",
                lineHeight: "1.6",
                maxWidth: "380px",
                margin: "0 auto",
              }}
            >
              Students practice at their own pace, first filling in gaps in
              their understanding and then accelerating their learning.
            </p>
          </div>

          <div
            style={{
              textAlign: "center",
              maxWidth: "400px",
              padding: "20px",
            }}
          >
            <div
              style={{
                marginBottom: "40px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src="/src/assets/about-img/2.png"
                alt="Trusted content"
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "contain",
                }}
              />
            </div>
            <h3
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#0d1821",
                marginBottom: "24px",
                lineHeight: "1.3",
              }}
            >
              Trusted content
            </h3>
            <p
              style={{
                fontSize: "20px",
                color: "#576575",
                lineHeight: "1.6",
                maxWidth: "380px",
                margin: "0 auto",
              }}
            >
              Created by experts, Khan Academy's library of trusted,
              standards-aligned practice and lessons covers math K-12 through
              early college, grammar, science, history, SAT®, and more. It's all
              free for learners and teachers.
            </p>
          </div>

          <div
            style={{
              textAlign: "center",
              maxWidth: "400px",
              padding: "20px",
            }}
          >
            <div
              style={{
                marginBottom: "40px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src="/src/assets/about-img/3.png"
                alt="Tools to empower teachers"
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "contain",
                }}
              />
            </div>
            <h3
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#0d1821",
                marginBottom: "24px",
                lineHeight: "1.3",
              }}
            >
              Tools to empower teachers
            </h3>
            <p
              style={{
                fontSize: "20px",
                color: "#576575",
                lineHeight: "1.6",
                maxWidth: "380px",
                margin: "0 auto",
              }}
            >
              With Khan Academy, teachers can identify gaps in their students'
              understanding, tailor instruction, and meet the needs of every
              student.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
