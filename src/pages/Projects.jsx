import {useParams} from "react-router-dom";
import data from "../components/data";
import Nav from "../components/Nav";

function Projects(){
    const {id}=useParams();

    const project=data.find(
      (item)=>item.id===id
    );

   if(!project){
    return <div className="min-h-screen flex w-full justify-center items-center text-center bg-purple-500 px-6 py-20"> <h1 className="text-6xl text-white"> Project Not Found😶 </h1> </div>
   }

    return(
        <div className="min-h-screen w-full justify-center items-center text-center bg-purple-500 px-6 py-20">
           <Nav/>
           <h1 className="font-heading text-center text-4xl font-bold text-white py-6 top-5" >{project.title}</h1>
           {/*Overview*/}
           <section id="overview" className="px-6 py-7">
             <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">Overview:</h2>
              <div
               className="bg-white/40 p-6 rounded-2xl"
              >

              <p className="text-[#5d0000] font-sans text-start">{project.overview}</p>

              </div>
            </section>

            {/*Architecture*/}
            <section id="architecture" className="px-6 py-7">
             <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">Architecture:</h2>
              <div
              className="bg-white/40 p-6 rounded-2xl"
              >
                <ul className="list-disc pl-6">
                {project.architecture.map((item,index)=>
                <li key={index} className="text-[#530000] font-sans text-start">{item}</li>
                )}
                </ul>
              </div>
            </section>

            {/*Workflow*/}
            <section id="workflow" className="px-6 py-7">
             <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">WorkFlow</h2>
              <div
              className="bg-white/40 p-6 rounded-2xl"
              >
                <ul className="list-disc pl-6">
                {project.workflow.map((item,index)=>
                <li key={index} className="text-[#530000] font-sans text-start">{item}</li>
                )}
                </ul>
              </div>
            </section>

            {/*Technologies*/}
            <section id="technologies" className="px-6 py-7">
             <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">Technologies:</h2>
              <div
              className="bg-white/40 p-6 rounded-2xl"
              >
                <ul className="list-disc pl-6">
                {project.technologies.map((item,index)=>
                <li key={index} className="text-[#530000] font-sans text-start py-6 border-b border-[#530000]/20"><h3 className="text-2xl font-bold">{item.name}</h3>
                <h4 className="text-[#530000] font-sans font-bold text-start">What?</h4><p>{item.what}</p>
                <h4 className="text-[#530000] font-sans font-bold text-start">Where?</h4><p>{item.where}</p>
                <h4 className="text-[#530000] font-sans font-bold text-start">Why?</h4><p>{item.why}</p>
                </li>
                )}
                </ul>
              </div>
            </section>

            {/* Key Features */}
            <section id="keyfeatures" className="px-6 py-7">
              <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">
                 Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.keyFeatures.map((feature, index) => (
              <div
                  key={index}
                  className="bg-white/40 backdrop-blur-md p-6 rounded-2xl"
              >
                <h3 className="text-2xl font-bold text-[#530000] mb-4">
                  {feature.title}
                </h3>
                <p className="text-[#530000] text-start">
                  {feature.desc}
                </p>
              </div>
            ))}
            </div>
            </section>

            {/* Challenges */}

<section id="challenges" className="px-6 py-7">

  <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">
    Challenges
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {project.challenges.map((item, index) => (

      <div
        key={index}
        className="bg-white/40 backdrop-blur-md p-6 rounded-2xl"
      >

        <h3 className="text-2xl font-bold text-[#530000] mb-4">

          {item.title}

        </h3>

        <h4 className="font-bold text-start text-[#530000] mb-2">
          Problem:
        </h4>

        <p className="text-[#530000] text-start mb-4">

          {item.problem}

        </p>

        <h4 className="font-bold text-[#530000] text-start mb-2">
          Solution:
        </h4>

        <p className="text-[#530000] text-start">

          {item.solution}

        </p>

      </div>

    ))}

  </div>

</section>

{/* Results */}

<section id="results" className="px-6 py-7">

  <h2 className="text-[#ffa9ff]  text-4xl text-start font-bold mb-8">
    Results:
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {project.results.map((item, index) => (

      <div
        key={index}
        className="bg-white/40 backdrop-blur-md p-6 rounded-2xl"
      >

        <h3 className="text-2xl font-bold text-[#530000] mb-4">

          {item.title}

        </h3>

        {/* OPTIONAL METRIC */}

        {item.metric && (

          <p className="text-lg font-semibold text-[#800000] mb-3">

            {item.metric}

          </p>

        )}

        <p className="text-[#530000] text-start">

          {item.desc}

        </p>

      </div>

    ))}

  </div>

</section>
            {/*Interview Questions*/}
            <section id="interviewquestions" className="px-6 py-7">
              <h2 className="text-[#ffa9ff] text-4xl text-start font-bold mb-8">Interview Questions:</h2>
              <div className="bg-white/40 p-6 rounded-2xl">
              <ol className="list-decimal pl-6">
                {project.interviewQuestions.map((item,index)=>
                  <li key={index} className="text-[#530000] font-sans text-start py-6 border-b border-[#530000]/20">
                    <h3 className="text-xl font-bold">Ques:</h3><p>{item.q}</p>
                    <h3 className="text-xl font-bold">Ans:</h3>
                    {/*Check if answer is Array*/}
                    {Array.isArray(item.a)? (

      <ul className="list-disc pl-6 space-y-2">

        {item.a.map((point, i) => (

          <li key={i}>
            {point}
          </li>

        ))}

      </ul>

    ) : (

      <p>
        {item.a}
      </p>

    )}
    </li>
                )}
              </ol>              
              </div>
            </section>
            
            
        </div>
    );
}

export default Projects;