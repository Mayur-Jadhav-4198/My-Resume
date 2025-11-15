import ProfilePic from '../assets/profile.jpeg'
import '../Components/Css/Card.css'

function Card(){
    return (
        <div>
        <img className='Card' src = {ProfilePic}></img>
            <h1 className='Card-Title'>Mayur Gorakhnath Jadhav</h1>
            <p1 className = 'Card-text'>
                Skilled .NET Core Developer with expertise in building and maintaining scalable 
                web applications using .NET Core, C#, and MSSQL. Proficient in backend 
                development with .NET Core, ASP.NET MVC Core, and Entity Framework 
                Core, ensuring high-performance solutions. Strong understanding of front-end 
                technologies, including Angular, for creating dynamic and responsive user 
                interfaces. Experienced in database design, optimization, and management with 
                MSSQL, ensuring efficient data handling and performance. Adept at the full 
                software development lifecycle (SDLC), including requirement gathering, 
                design, development, testing, and deployment. Strong problem-solving skills, 
                attention to detail, and a commitment to delivering clean, efficient, and 
                maintainable code. A collaborative team player with a focus on continuous 
                learning and staying updated on the latest industry trends and technologies. </p1>
        </div>
    );
}

export default Card