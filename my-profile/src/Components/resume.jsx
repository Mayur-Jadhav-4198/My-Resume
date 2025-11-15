import React from 'react';
import './Css/Styles.css';
import ProfilePic from '../assets/profile.jpeg';

function Resume() {
    return (
        <div className="container">
            {/* Sidebar */}
            <div className="sidebar">
                <img src={ProfilePic} alt="Profile" />
                <h2>Contact</h2>
                <p>Email: <a href="mailto:mayurjadhav@example.com">mayurjadhav@example.com</a></p>
                <p>Phone: 8652474734</p>
                <p>Location: Pune</p>
                <p>LinkedIn: <a href="https://www.linkedin.com/in/mayur-jadhav04" target="_blank" rel="noopener noreferrer">mayur-jadhav04</a></p>

                <h2>Skills</h2>
                <ul>
                    <li>C#</li>
                    <li>.NET/.NET Core</li>
                    <li>ASP.NET MVC Core</li>
                    <li>Microsoft SQL Server</li>
                    <li>OOPs</li>
                    <li>SOLID Principles</li>
                    <li>HTML5</li>
                    <li>CSS</li>
                    <li>Entity Framework Core</li>
                    <li>Angular</li>
                    <li>ASP.NET Web API</li>
                </ul>

                <h2>Languages</h2>
                <ul>
                    <li>English</li>
                    <li>Hindi</li>
                    <li>Marathi</li>
                </ul>

                <h2>Certifications</h2>
                <p>Details of certifications can go here.</p>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <h1>Mayur Jadhav</h1>
                <h3>Full Stack .NET Developer</h3>

                <h2>Summary</h2>
                <p>
                    Skilled .NET Core Developer with expertise in building and maintaining scalable web applications using .NET Core, C#, and MSSQL. Proficient in backend development with .NET Core, ASP.NET MVC Core, and Entity Framework Core, ensuring high-performance solutions. Strong understanding of front-end technologies, including Angular, for creating dynamic and responsive user interfaces.
                </p>

                <h2>Experience</h2>
                <p>Senior System Engineer<br />Infosys Limited<br />Feb 2022 - Present</p>

                <h2>Education</h2>
                <p>B.E. (8.3 CGPA)<br />Chhatrapati Shivaji Maharaj Institute of Technology, Panvel, Navi Mumbai<br />Jun 2017 - Aug 2021</p>

                <h2>Projects</h2>
                <p>
                    <strong>Analog Devices</strong><br />
                    May 2022 - Present<br />
                    Full Stack .NET Developer<br />
                    Developed and maintained scalable web applications using .NET, ASP.NET MVC Core, MS SQL Server to deliver high-quality, innovative software solutions.
                </p>
            </div>
        </div>
    );
}

export default Resume;