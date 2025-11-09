import './App.css'
import './index.css'
import email from './assets/email.svg'
import upwork from './assets/upwork.svg'
import linkedin from './assets/linkedin.svg'
import github from './assets/github.svg'
import navTheme from './assets/theme.svg'
import item1 from './assets/item1.png'
import item2 from './assets/item2.png'
import item3 from './assets/item3.png'
import item4 from './assets/item4.png'
import item5 from './assets/item5.png'
import item6 from './assets/item6.png'
import item7 from './assets/item7.png'
import item8 from './assets/item8.png'
import item9 from './assets/item9.png'
import menu from './assets/menu.png'
import { useState } from 'react'



function App() {

  // const borderColors = [

  //   {
  //     name: "Send an email",
  //     image: email,
  //     bdColor: "bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)]"
  //   }, {
  //     name: "Linkedin",
  //     image: linkedin,
  //     bdColor: "bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]"
  //   }, {
  //     name: "Upwork",
  //     image: upwork,
  //     bdColor: "bg-[linear-gradient(390deg,#F4426C,#FBF2B1)]"
  //   }, {
  //     name: "Github",
  //     image: github,
  //     bdColor: "bg-[linear-gradient(150deg,#D24074,#6518B4)]"
  //   }
  // ]

  const data = [
    {
      title:"IntenseProxy",
      description:"Proxy provider website including authentication, dashboard and dynamic features",
      technologies:"React - Bootstrap - Styled Components",
      image:item1,
      btn:true,
      git:false
      
    },
    {
      title:"$AAPE Coin",
      description:"Site for a BSC based coin called $AAPE",
      technologies:"Vue - Nuxt - Netlify",
      image:item2,
      btn:true,
      git:false
    },
    {
      title:"Blockchain Explorer; Hive Attention Tokens",
      description:"Sidechain explorer open source project (block explorer) for transactions.",
      technologies:"React - TailwindCSS - Context API",
      image:item3,
      btn:true,
      git:true
      
    },
    {
      title:"GitProfile",
      description:"A nicer look to Github profiles using features such as user search, authentication using Firebase and charts using the GitHub API.",
      technologies:"React - Redux - Firebase - GitHub API",
      image:item4,
      btn:true,
      git:true
    },
    {
      title:"MovieDB",
      description:"TV application, displays different categories of movies/shows (popular, in theaters, trending etc) alongside a search option using TheMovieDB API for the data",
      technologies:"React.js - Redux - TheMovieDB API",
      image:item5,
      btn:true,
      git:true
      
    },
    {
      title:"Soundify",
      description:"Music search application, displays informations about artists such as albums, biography, songs that are available on youtube and much more using TheAudioDB API",
      technologies:"Vue.js - Vuex - TheAudioDB API",
      image:item6,
      btn:true,
      git:true
      
    },
    {
      title:"Mu6icbot",
      description:"Discord music bot using Node.js and Discord's API library to play music through YouTube, added Genius API making the bot capable to pull the lyrics for the current playing song",
      technologies:"Discord Library - Node.js - Genius API - Youtube API",
      image:item7,
      btn:false,
      git:true
    },
    {
      title:"IntenseProxy",
      description:"Proxy provider website including authentication, dashboard and dynamic features",
      technologies:"React - Bootstrap - Styled Components",
      image:item8,
      btn:true,
      git:true
    },
    {
      title:"IntenseProxy",
      description:"Proxy provider website including authentication, dashboard and dynamic features",
      technologies:"React - Bootstrap - Styled Components",
      image:item9,
      btn:true,
      git:true
    },
  ]

  const moreProjects = [
    {
      title:"Vue Weather APP",
      desc:"My first Vue app using OpenWeather API and fetch API with no custom libraries for requests or styling.",
      tech:"Vue.js",
      btn:true,
      git:false
    },{
      title:"Vuewinder",
      desc:"Used all what I was able to find publicly that is similar to Twitter's UI and also added the tweet function",
      tech:"Vue.js - TailwindCSS",
      btn:true,
      git:true
    }
  ]
  const [menubar,setMenubar] = useState(false)
    const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenubar(false); 
    }
  };

  const menuClick = () => {
    setMenubar(!menubar);
  }
  const [list,setList] = useState(false)
  const listClick = () => {
    setMenubar(() => setList(!list))
  }
  const [theme,setTheme] = useState(false)

  return (
    <>
      <div className={`${theme===true ?"bg-white":"bg-[#111111]"} flex-col min-w-screen ${theme===true ?"text-black":"text-white"}`}>

        <nav className='flex justify-between sm:mx-40 py-10 px-4'>
          <div className=''>
            <h2 className='family'>DR.</h2>
          </div>
          <div className=' lg:gap-8 hidden sm:flex gap-2'>
            <h2 className='cursor-pointer' onClick={() => scrollToSection('projects')}>Projects</h2>
            <h2 className='cursor-pointer'> <a href="https://www.canva.com/templates/EAGO7VKtSmo-black-and-white-simple-modern-business-analyst-resume/">Resume</a></h2>
            
            <h2 className='cursor-pointer'><a href="mailto:shivaramnaik100@gmail.com">Contact</a></h2>
            <img src={navTheme} alt="" className={`h-5 mt-0.5 cursor-pointer bg-black`} onClick={() => setTheme(!theme)}/>

          </div>
          <div className='sm:hidden'>
            <img src={menu} alt="" className='bg-white' onClick={menuClick}/>
          </div>
          
        </nav>
        {menubar && 
            <div className='navbar-items flex flex-col justify-center items-center'>
              <h2 className='cursor-pointer' onClick={() => scrollToSection('projects')}>Projects</h2>
              <h2 className='cursor-pointer' ><a href="https://www.canva.com/templates/EAGO7VKtSmo-black-and-white-simple-modern-business-analyst-resume/">Resume</a></h2>
              <h2 className='cursor-pointer' ><a href="mailto:shivaramnaik100@gmail.com">Contact</a></h2>
              <h2 className='cursor-pointer' onClick={() => setTheme(!theme)}>Theme</h2>
            </div>
        }

        <div className='flex   sm:justify-between sm:mx-40 py-30 '>

          <div className='flex flex-col  justify-center items-center sm:items-start'>
            <p>Hey I'am</p>
            <h1 className='title sm:text-6xl px-10 sm:px-0  bg-linear-to-r font-bold my-8 text-transparent bg-clip-text from-[#9845E8] via-[#33D2FF] to-[#DD5789] w-fit'>Darlene Robertson</h1>
            <p className='text-[10px] sm:text-lg px-6 sm:px-0 py-8'>I'm a software engineer based in Toronto, Canada and also a communication and journalism student. I enjoy creating things that live on the internet, whether that be websites, applications, or anything in between. I have been freelancing for a year now while studying at the university and I've manage to gain a decent amount of experience and valuable knowledge from all different kinds of fields throughout my projects/work.</p>
          </div>

        </div>



        {/* <div className='flex  sm:mx-40 py-18 mx-20 sm:gap-2 sm:flex-row flex-col'>

            {borderColors.map((borderInfo,idx)=>(
              <div className={`${borderInfo.bdColor} sm:flex-col flex sm:w-50 w-30`}>
                <div className={`bg-black m-0.5  flex justify-center gap-4 items-center sm:w-49  w-40 px-2 `} key={idx}> //   Tried this way but no responsive
                  <img src={borderInfo.image} className='bg-black' />
                  <button className='bg-black  py-3  text-[18px]'>{borderInfo.name}</button>
                </div>
              </div>
            ))}
        </div> */}
        
        <div className='flex   mx-10  sm:mx-40 py-20 md:flex-row justify-start items-center  flex-col gap-2 text-white'>
            <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)]'>
              <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
                <img src={email} className='bg-black' />
                <button className='bg-black  sm:text-[18px] cursor-pointer'><a href="mailto:shivaramnaik100@gmail.com">Send an email</a></button>
              </div>
            </div>
            <div className='bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]'>
              <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
                <img src={linkedin} className='bg-black' />
                <button className='bg-black  sm:text-[18px] cursor-pointer'><a href="https://www.linkedin.com/in/shivaram-naik">Linkedin</a></button>
              </div>
            </div>
            <div className='bg-[linear-gradient(390deg,#F4426C,#FBF2B1)]'>
              <div className={`bg-black m-0.5  flex justify-center md:gap-4 items-center px-10 py-3 cursor-pointer`} >
                <img src={upwork} className='bg-black' />
                <button className='bg-black  sm:text-[18px] cursor-pointer'><a href="https://www.upwork.com/freelancer/">Upwork</a></button>
              </div>
            </div>
            <div className='bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]'>
              <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
                <img src={github} className='bg-black' />
                <button className='bg-black  sm:text-[18px] cursor-pointer'><a href="https://github.com/programmer553">Github</a></button>
              </div>
            </div>
          </div>

          <div className='${theme===true ?"bg-white":"bg-[#111111]"}  sm:px-40 py-10 '>
            <div className='flex justify-between'>

              <h1 className=''>EXPERIENCE</h1>
              <div>
                  <img src={menu} alt="" className='sm:hidden cursor-pointer bg-white' onClick={listClick}/>
              </div>
            </div>
            <div className='flex sm:flex-row flex-col gap-8'>

              <div className='sm:flex flex-col  py-10 justify-center items-center sm:w-40 text-center  border-l-2 border-[#1F1E1E] hidden'>
                <h1 className={` bg-[#1F1E1E]  text-white w-40 py-3 cursor-pointer`}>Selfbook</h1>
                <h1 className='py-3 cursor-pointer'>Wevoz</h1>
                <h1 className='py-3 cursor-pointer'>FreeBeings</h1>
                <h1 className='py-3 cursor-pointer'>TDF</h1>
                <h1 className='py-3 cursor-pointer'>Upwork</h1>
                <h1 className='py-3 cursor-pointer'>Shoppy</h1>

              
              </div>
              
              {list && 
              <div className='flex flex-col  py-10 justify-center items-center sm:w-40 text-center  border-l-2 border-[#1F1E1E] '>
                <h1 className='bg-[#1F1E1E] w-40 py-3 cursor-pointer'>Selfbook</h1>
                <h1 className='py-3 cursor-pointer'>Wevoz</h1>
                <h1 className='py-3 cursor-pointer'>FreeBeings</h1>
                <h1 className='py-3 cursor-pointer'>TDF</h1>
                <h1 className='py-3 cursor-pointer'>Upwork</h1>
                <h1 className='py-3 cursor-pointer'>Shoppy</h1>

              </div>}

              <div className='flex flex-col  sm:ml-20 sm:w-400'>
                <div className=' flex justify-between items-center  py-12 '>

                  <div className='sm:text-2xl'>Software Developer (Remote)</div>
                  <div>Jun 2021 - Present</div>
                </div>
                <div className='py-1'>
                  <h1>Selfbook / US - New York</h1>
                </div>
                <div className='py-6'>
                  <h1>- Developing screens and UI components for the web application using React and Tailwind.</h1>
                </div>
                <div className='py-1'>
                  <h1>- Fixing UI issues and integrating backend APIs with Redux Saga.</h1>
                </div>
              </div>

              

            </div>
          </div>
          <div className='border-b border-[#C6C6C6]  sm:mx-40  '>

          </div>


          <div id="projects" className={`sm:px-40 py-20`}>
            <h1 className='uppercase'>Featured Project</h1>
            <div className='grid md:grid-cols-3 sm:grid-cols-2 py-10 lg:gap-40 gap-2 grid-cols-1 justify-center items-center'>

            
              {data.map((d,idx)=>(
                <div className=' sm:grid-rows-3 py ' key={idx}>
                  <div>
                    <img src={d.image} alt="" />
                  </div>
                  <div className='flex flex-col'>

                    <h1 className='py-3'>{d.title}</h1>
                    <p className='py-10 pr-20 '>{d.description}</p>
                    <p className='py-3 text-[#6CACE4]'>{d.technologies}</p>
                  </div>
                    <div className='flex gap-8 py-10'> 

                      {d.btn && 
                      <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)] rounded-sm'>
                        <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer rounded-sm`} >
                        
                          <button className={`text-white sm:text-[18px] cursor-pointer rounded-sm`}>Live demo</button>
                        </div>
                      </div>}
                      {d.git && <img src={github} className=' h-8 my-3 cursor-pointer bg-black'></img>}
                    </div>
                  
                </div>
              ))}
            </div>
          </div>

          <div className='border-b border-[#C6C6C6]  sm:mx-40  '>

          </div>

          <div className=' sm:mx-40 py-30'>
            <h1 className='uppercase sm:text-start text-center'>More Projects</h1>
            <div className='flex py-10 md:flex-row flex-col sm:px-0 px-15 items-center sm:items-start'>
              {moreProjects.map((mp,idx)=>(
                <div className='flex flex-col' key={idx}>
                  <h1 className='text-2xl py-6'>{mp.title}</h1>
                  <h1 className='sm:pr-70 pr-10 py-6'>{mp.desc}</h1>
                  <h1 className='py-2 text-[#6CACE4]'>{mp.tech}</h1>
                  <div className='flex gap-6 py-10'>
                    {mp.btn && 
                      <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)] rounded-sm'>
                        <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer rounded-sm`} >
                        
                          <button className={`text-white  text-[18px] cursor-pointer rounded-sm`}>Live demo</button>
                        </div>
                      </div>}
                    {mp.git && <img src={github} className=' h-8 my-3 cursor-pointer bg-black'></img>}
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>

            



    </>
  )
}

export default App




// import './App.css'
// import email from './assets/email.svg'
// import upwork from './assets/upwork.svg'
// import linkedin from './assets/linkedin.svg'
// import github from './assets/github.svg'
// import theme from './assets/theme.svg'
// import item1 from './assets/item1.png'
// import item2 from './assets/item2.png'
// import item3 from './assets/item3.png'
// import item4 from './assets/item4.png'
// import item5 from './assets/item5.png'
// import item6 from './assets/item6.png'
// import item7 from './assets/item7.png'
// import item8 from './assets/item8.png'
// import item9 from './assets/item9.png'



// function App() {

//   // const borderColors = [

//   //   {
//   //     name: "Send an email",
//   //     image: email,
//   //     bdColor: "bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)]"
//   //   }, {
//   //     name: "Linkedin",
//   //     image: linkedin,
//   //     bdColor: "bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]"
//   //   }, {
//   //     name: "Upwork",
//   //     image: upwork,
//   //     bdColor: "bg-[linear-gradient(390deg,#F4426C,#FBF2B1)]"
//   //   }, {
//   //     name: "Github",
//   //     image: github,
//   //     bdColor: "bg-[linear-gradient(150deg,#D24074,#6518B4)]"
//   //   }
//   // ]

//   const data = [
//     {
//       title:"IntenseProxy",
//       description:"Proxy provider website including authentication, dashboard and dynamic features",
//       technologies:"React - Bootstrap - Styled Components",
//       image:item1,
//       btn:true,
//       git:false
      
//     },
//     {
//       title:"$AAPE Coin",
//       description:"Site for a BSC based coin called $AAPE",
//       technologies:"Vue - Nuxt - Netlify",
//       image:item2,
//       btn:true,
//       git:false
//     },
//     {
//       title:"Blockchain Explorer; Hive Attention Tokens",
//       description:"Sidechain explorer open source project (block explorer) for transactions.",
//       technologies:"React - TailwindCSS - Context API",
//       image:item3,
//       btn:true,
//       git:true
      
//     },
//     {
//       title:"GitProfile",
//       description:"A nicer look to Github profiles using features such as user search, authentication using Firebase and charts using the GitHub API.",
//       technologies:"React - Redux - Firebase - GitHub API",
//       image:item4,
//       btn:true,
//       git:true
//     },
//     {
//       title:"MovieDB",
//       description:"TV application, displays different categories of movies/shows (popular, in theaters, trending etc) alongside a search option using TheMovieDB API for the data",
//       technologies:"React.js - Redux - TheMovieDB API",
//       image:item5,
//       btn:true,
//       git:true
      
//     },
//     {
//       title:"Soundify",
//       description:"Music search application, displays informations about artists such as albums, biography, songs that are available on youtube and much more using TheAudioDB API",
//       technologies:"Vue.js - Vuex - TheAudioDB API",
//       image:item6,
//       btn:true,
//       git:true
      
//     },
//     {
//       title:"Mu6icbot",
//       description:"Discord music bot using Node.js and Discord's API library to play music through YouTube, added Genius API making the bot capable to pull the lyrics for the current playing song",
//       technologies:"Discord Library - Node.js - Genius API - Youtube API",
//       image:item7,
//       btn:false,
//       git:true
//     },
//     {
//       title:"IntenseProxy",
//       description:"Proxy provider website including authentication, dashboard and dynamic features",
//       technologies:"React - Bootstrap - Styled Components",
//       image:item8,
//       btn:true,
//       git:true
//     },
//     {
//       title:"IntenseProxy",
//       description:"Proxy provider website including authentication, dashboard and dynamic features",
//       technologies:"React - Bootstrap - Styled Components",
//       image:item9,
//       btn:true,
//       git:true
//     },
//   ]

//   const moreProjects = [
//     {
//       title:"Vue Weather APP",
//       desc:"My first Vue app using OpenWeather API and fetch API with no custom libraries for requests or styling.",
//       tech:"Vue.js",
//       btn:true,
//       git:false
//     },{
//       title:"Vuewinder",
//       desc:"Used all what I was able to find publicly that is similar to Twitter's UI and also added the tweet function",
//       tech:"Vue.js - TailwindCSS",
//       btn:true,
//       git:true
//     }
//   ]

//   return (
//     <>
//       <div className='bg-[#111111] flex-col min-w-screen '>

//         <nav className='flex  justify-between sm:mx-40 py-10'>
//           <div className=''>
//             <h2>DR.</h2>
//           </div>
//           <div className='flex lg:gap-8 '>
//             <h2 className='cursor-pointer' onClick={() => scrollToSection('projects')}>Projects</h2>
//             <h2 className='cursor-pointer'>Resume</h2>
//             <h2 className='cursor-pointer'>Contact</h2>
//             <img src={theme} alt="" className='h-5 mt-0.5 cursor-pointer' />
//             <h2></h2>
//           </div>
//         </nav>


//         <div className='flex  text-white justify-between sm:mx-40 py-30'>

//           <div className='flex flex-col text-white'>
//             <p>Hey I'am</p>
//             <h1 className='sm:text-6xl font-sans bg-linear-to-r font-bold my-8 text-transparent bg-clip-text from-[#9845E8] via-[#33D2FF] to-[#DD5789] w-fit'>Darlene Robertson</h1>
//             <p className=''>I'm a software engineer based in Toronto, Canada and also a communication and journalism student. I enjoy creating things that live on the internet, whether that be websites, applications, or anything in between. I have been freelancing for a year now while studying at the university and I've manage to gain a decent amount of experience and valuable knowledge from all different kinds of fields throughout my projects/work.</p>
//           </div>

//         </div>



//         {/* <div className='flex text-white sm:mx-40 py-18 mx-20 sm:gap-2 sm:flex-row flex-col'>

//             {borderColors.map((borderInfo,idx)=>(
//               <div className={`${borderInfo.bdColor} sm:flex-col flex sm:w-50 w-30`}>
//                 <div className={`bg-black m-0.5  flex justify-center gap-4 items-center sm:w-49  w-40 px-2 `} key={idx}> //   Tried this way but no responsive
//                   <img src={borderInfo.image} className='bg-black' />
//                   <button className='bg-black  py-3 text-white text-[18px]'>{borderInfo.name}</button>
//                 </div>
//               </div>
//             ))}
//         </div> */}
        
//         <div className='flex  text-white  sm:mx-40 py-30 md:flex-row justify-start items-center  flex-col gap-2 '>
//             <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)]'>
//               <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
//                 <img src={email} className='bg-black' />
//                 <button className='bg-black text-white text-[18px] cursor-pointer'>Send an email</button>
//               </div>
//             </div>
//             <div className='bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]'>
//               <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
//                 <img src={linkedin} className='bg-black' />
//                 <button className='bg-black text-white text-[18px] cursor-pointer'>Linkedin</button>
//               </div>
//             </div>
//             <div className='bg-[linear-gradient(390deg,#F4426C,#FBF2B1)]'>
//               <div className={`bg-black m-0.5  flex justify-center md:gap-4 items-center px-10 py-3 cursor-pointer`} >
//                 <img src={upwork} className='bg-black' />
//                 <button className='bg-black text-white text-[18px] cursor-pointer'>Upwork</button>
//               </div>
//             </div>
//             <div className='bg-[linear-gradient(150deg,#6964DE,#FCA6E9)]'>
//               <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer`} >
//                 <img src={github} className='bg-black' />
//                 <button className='bg-black text-white text-[18px] cursor-pointer'>Github</button>
//               </div>
//             </div>
//           </div>

//           <div className='bg-black sm:px-40 py-10 '>
//             <h1 className='text-white'>EXPERIENCE</h1>
//             <div className='flex sm:flex-row flex-col '>

//               <div className='flex flex-col text-white py-10 justify-center items-center w-40 text-center  border-l-2 border-[#1F1E1E] '>
//                 <h1 className='bg-[#1F1E1E] w-40 py-3 cursor-pointer'>Selfbook</h1>
//                 <h1 className='py-3 cursor-pointer'>Wevoz</h1>
//                 <h1 className='py-3 cursor-pointer'>FreeBeings</h1>
//                 <h1 className='py-3 cursor-pointer'>TDF</h1>
//                 <h1 className='py-3 cursor-pointer'>Upwork</h1>
//                 <h1 className='py-3 cursor-pointer'>Shoppy</h1>

//               </div>

//               <div className='flex flex-col text-white sm:ml-20 '>
//                 <div className='text-white flex justify-between lg:gap-170 gap-2  py-12 '>

//                   <h1 className='text-2xl'>Software Developer (Remote)</h1>
//                   <h1>Jun 2021 - Present</h1>
//                 </div>
//                 <div className='py-1'>
//                   <h1>Selfbook / US - New York</h1>
//                 </div>
//                 <div className='py-6'>
//                   <h1>- Developing screens and UI components for the web application using React and Tailwind.</h1>
//                 </div>
//                 <div className='py-1'>
//                   <h1>- Fixing UI issues and integrating backend APIs with Redux Saga.</h1>
//                 </div>
//               </div>

              

//             </div>
//           </div>
//           <div className='border-b border-[#C6C6C6]  sm:mx-40  '>

//           </div>


//           <div className='text-white sm:px-40 py-20 bg-black'>
//             <h1 className='uppercase'>Featured Project</h1>
//             <div className='grid md:grid-cols-3 sm:grid-cols-2 py-10 lg:gap-40 gap-2 grid-cols-1'>

            
//               {data.map((d,idx)=>(
//                 <div className=' sm:grid-rows-3 py ' key={idx}>
//                   <div>
//                     <img src={d.image} alt="" />
//                   </div>
//                   <div className='flex flex-col'>

//                     <h1 className='py-3'>{d.title}</h1>
//                     <p className='py-10 pr-20 '>{d.description}</p>
//                     <p className='py-3 text-[#6CACE4]'>{d.technologies}</p>
//                   </div>
//                     <div className='flex gap-8 py-10'> 

//                       {d.btn && 
//                       <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)] rounded-sm'>
//                         <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer rounded-sm`} >
                        
//                           <button className='bg-black text-white sm:text-[18px] cursor-pointer rounded-sm'>Live demo</button>
//                         </div>
//                       </div>}
//                       {d.git && <img src={github} className=' h-8 my-3 cursor-pointer'></img>}
//                     </div>
                  
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className='border-b border-[#C6C6C6]  sm:mx-40  '>

//           </div>

//           <div className='text-white sm:mx-40 py-30'>
//             <h1 className='uppercase'>More Projects</h1>
//             <div className='flex py-10 md:flex-row flex-col'>
//               {moreProjects.map((mp,idx)=>(
//                 <div className='flex flex-col' key={idx}>
//                   <h1 className='text-2xl py-6'>{mp.title}</h1>
//                   <h1 className='pr-70 py-6'>{mp.desc}</h1>
//                   <h1 className='py-2 text-[#6CACE4]'>{mp.tech}</h1>
//                   <div className='flex gap-6 py-10'>
//                     {mp.btn && 
//                       <div className='bg-[linear-gradient(390deg,#9358F7,#9259F7,#8E5DF6,#8862F5,#806BF4,#7575F2,#6882F0,#5990EE,#4A9FEB,#3BADE9,#2EBAE7,#23C4E5,#1BCDE4,#15D2E3,#11D6E2,#10D7E2)] rounded-sm'>
//                         <div className={`bg-black m-0.5  flex justify-center gap-4 items-center px-10 py-3 cursor-pointer rounded-sm`} >
                        
//                           <button className='bg-black text-white text-[18px] cursor-pointer rounded-sm'>Live demo</button>
//                         </div>
//                       </div>}
//                     {mp.git && <img src={github} className=' h-8 my-3 cursor-pointer bg-black'></img>}
//                   </div>
//                 </div>
//               ))}

//             </div>
//           </div>

//         </div>

            



//     </>
//   )
// }

// export default App




