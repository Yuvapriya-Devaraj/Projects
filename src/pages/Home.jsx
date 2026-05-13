import {Link} from "react-router-dom";
function Home(){
    const projectData=[
            {   
                id:"id1",
                title: "MedAgent - AI Clinical Assisstant",
                desc: "AI-powered healthcare assisstant using Hybrid RAG,BioBert, and FastAPI for intelligent medical support and risk prediction.",
                tech: "FastAPI,PyTorch,FAISS,Redis",
                git: "https://github.com/nola0218/MedAgent.git",
            },
            {
                id:"id2",
                title: "Real-Time Chat Application",
                desc: "Full-stack chat application with real-time messaging, meadia sharing, and responsive UI using socket.IO.",
                tech: "React,Node.js,MongoDB,Socket.IO",
                git: "https://github.com/Yuvapriya-Devaraj/CHAT_APP",
            },
            {
                id:"id3",
                title:"Sentiment Analysis System",
                desc: "Machine learning model for analyzing social meadia sentiment using TF-IDF and NLP processing techniques.",
                tech: "Python,Scikit-learn,NLTK",
                git: "https://github.com/Yuvapriya-Devaraj/Sentiment_Analysis",
            },

        ];
    return(
        <div className="min-h-screen w-full text-center bg-purple-500 px-6 py-20">
        <div className="flex justify-center items-center text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-[#530000] mb-4">My Projects</h1>        
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-14">
            {projectData.map((project,index)=>(
               <Link key={index} to={`/projects/${project.id}`}>
                <div  className="bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300">
                <h2 className="text-2xl font-heading font-semibold text-[#530000] mb-4">
                    {project.title}
                </h2>
                <p className="font-sans text-[#5c1818] mb-4">
                    {project.desc}
                </p>

                <p className="text-sm font-sans text-[#7a2e2e] font-medium mb-6">
                    {project.tech}
                </p>
                </div>
                </Link>
                
            ))}
        </div> 
        </div>   
        );
}

export default Home;