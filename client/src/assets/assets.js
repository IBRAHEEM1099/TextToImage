import Instagram from "./Instagram.svg";
import Linkedin from "./Linkedin.svg";
import profile_icon from "./profile_icon.svg";
import twitter_icon from "./twitter_icon.svg";
import Navig from "./Navbar.svg";
import sample1 from "./sample1.jpg";
import sample2 from "./sample2.jpg"
import sample3 from "./sample3.jpg";
import sample4 from "./sample4.jpg";
import star from "./star.png";
import step_icon_1 from "./step_icon_1.png";
import step_icon_2 from "./step_icon_2.png";
import step_icon_3 from "./step_icon_3.png";
import profile_icon_1 from "./profile_icon_1.jpeg";
import profile_icon_2 from "./profile_icon_2.jpeg";
import profile_icon_3 from "./profile_icon_3.jpeg";
import lock_icon from "./lock_icon.png";
import cross_icon from "./cross_icon.png";
import email_icon from "./email_icon.png";
import name_icon from "./name_icon.png";

export const assets = {
    Instagram,
    Linkedin,
    profile_icon,
    twitter_icon,
    Navig,
    sample1,
    sample2,
    sample3,
    sample4,
    star,
    lock_icon,
    cross_icon,
    email_icon,
    name_icon
}

export const stepsData = [
    {
        title:"describe your vision",
        description:"Type a phrase, sentence, or paragraph that describes the image you want to create",
        icon:step_icon_1,
    },
    {
        title:"Watch the magic",
        description:"Our AI-powered engine will transform your text into a high quality, unique image in seconds",
        icon:step_icon_2,
    },
    {
        title:"download and share",
        description:"Instantly download your creation or share it with the world directly from our Platform",
        icon:step_icon_3,
    },
];

export const testamonialsData = [
    {
        image:profile_icon_1,
        name:"Donald Designer",
        role:"Graphic designer",
        star:5,
        text:"I'v been using this Platform for 2 years and it has helped me alot, primarily for Instagram, and it has been user-friendly to",
    },
     {
        image:profile_icon_2,
        name:"Nicol Nelson",
        role:"Content Creator",
        star:5,
        text:"I'v been using this Platform for 5 months it is very user friendly and it has helped me alot, primarily for Instagram and tiktok",
    },
    {
        image:profile_icon_3,
        name:"Jackson",
        role:"Designer",
        star:5,
        text:"this Platform very good I have been using it for 3 months it is very user friendly and it has helped me alot, primarily for Instagram and tiktok",
    },
];

export const plans = [
    {
        id:'Basic',
        price:10,
        credits:100,
        desc:"Best for personal use."
    },
     {
        id:'Advanced',
        price:50,
        credits:500,
        desc:"Best for business use."
    },
     {
        id:'Business',
        price:250,
        credits:5000,
        desc:"Best for enterprise use."
    },
];