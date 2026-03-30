import React from "react";
import "./Slidebar.css";
import Logo from "../Logo";
import { LayoutDashboard,MessageCircle,ScrollText , Wallet,ChartColumnBig,MonitorDot, Settings, HelpingHand, HandHelping, SunMoon} from "lucide-react";
import profile from "../../assets/profile.jpg"
function Slidebar() {
  return (
    <aside className="slidebar">
      <Logo />
      <div className="tabs">
        <div className="tab">
          <a href="a" className="item">
            <LayoutDashboard />
            <h3>Dashboard</h3>
          </a>
        </div>

        <div className="tab">
          <a href="a" className="item">
            <MessageCircle />
            <h3>Messages</h3>
            <div className="count">

            </div>
          </a>
        </div>

         <div className="tab">
          <a href="a" className="item">
            < ScrollText/>
            <h3>Invoces</h3>
            <div className="count">
              
            </div>
          </a>
        </div>

         <div className="tab">
          <a href="a" className="item">
            <Wallet />
            <h3>Messages</h3>
            <div wallet="count">
              
            </div>
          </a>
        </div>

         <div className="tab">
          <a href="a" className="item">
            <ChartColumnBig />
            <h3>Analytics</h3>
            <div className="count">
              
            </div>
          </a>
        </div>

         <div className="tab">
          <a href="a" className="item">
            <MonitorDot />
            <h3>My activity</h3>
            <div className="count">
              
            </div>
          </a>
        </div>

         <div className="tab">
          <a href="a" className="item">
            <Settings />
            <h3>Settings</h3>
            <div className="count">
              
            </div>
          </a>
        </div>

     

      </div>
        <div className="button">
          <div className="items-tabs">
            <div className="item-tab">
              <HandHelping/>
              <h3>Get Help</h3>
            </div>
          </div>

          <div className="items-tabs">
            <div className="item-tab">
              <SunMoon/>
              <h3>Theme</h3>
            </div>
          </div>
          
          <div className="user">
            <div className="profile">
              <img src={profile} alt="" className="" />
            </div>
            <div className="details">
              <h4 className="name">
                
              </h4>
            </div>
          </div>
          
        </div>

      
    </aside>
  );
}

export default Slidebar;
