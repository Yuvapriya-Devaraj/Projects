import {useEffect, useState} from "react";

function Nav() {

  const [active, setActive] = useState("overview");
  
  const links = ["overview","architecture", "workflow", "technologies","keyfeatures","challenges","results","interviewquestions","github"];

   useEffect(() => {
      const handleScroll = () => {
        let current = "";
  
        links.forEach((id) => {
          const section = document.getElementById(id);
          if (section) {
            const rect = section.getBoundingClientRect();
  
            if (rect.top <= 120 && rect.bottom >= 120) {
              current = id;
            }
          }
        });
  
        if (current) setActive(current);
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  return (

    <nav className="fixed top-0 left-0 w-full bg-purple-400 backdrop-blur-md border-b border-[#530000]/15 z-50">

      <div className="w-full flex flex-col justify-center items-center text-center px-6 py-6">

        <div className="flex gap-6">

          {links.map((item) => (

            <div
              key={item}
              className="bg-white/30 rounded-2xl px-4 py-2"
            >

              <a
                href={`#${item}`}
                className={`text-[#530000] hover:text-black transition-all duration-300${
  active === item
    ? "text-[#530000] font-semibold border-b-2 border-[#530000]"
    : "text-[#530000]/70 hover:text-[#530000]"
}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>

            </div>

          ))}

        </div>

      </div>

    </nav>
  );
}

export default Nav;