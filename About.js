import User from "./User"
import UserClass from "./UserClass"
import useOnlineStatus from "./useOnlineStatus"

const About = () =>{
  const online = useOnlineStatus()

  return(
    <div>
    <div className="flex justify-between">
    <h3>About us</h3>
    {online ? "online \uD83D\uDFE2" : 'offline \uD83D\uDD34'}
    </div>
    <User name={"Pratiksha"}/>
     {/* <UserClass name={"pratiksh"}/> */} 
    </div>
  )
};
export default About;
