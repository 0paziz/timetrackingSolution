import React, { useState } from "react";
import data from "./assets/data.json";

export default function App() {
  const [active, setActive] = useState("daily");

  const items = ["daily", "weekly", "monthly"];

  // styles for  cards
  const styles = {
    Work: {
      bg: "bg-orange-300",
      icon: "/images/icon-work.svg",
    },
    Play: {
      bg: "bg-blue-300",
      icon: "/images/icon-play.svg",
    },
    Study: {
      bg: "bg-pink-300",
      icon: "/images/icon-study.svg",
    },
    Exercise: {
      bg: "bg-green-400",
      icon: "/images/icon-exercise.svg",
    },
    Social: {
      bg: "bg-purple-600",
      icon: "/images/icon-social.svg",
    },
    "Self Care": {
      bg: "bg-yellow-300",
      icon: "/images/icon-self-care.svg",
    },
  };

  return (
    <section className="bg-[#0f1424] w-full min-h-screen p-8">
      <div className="max-w-5xl mx-auto mt-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Profile Card */}
          <div className="bg-[#1c1f4a] row-span-2 rounded-xl">
            <div className="bg-[#5746ea] md:h-72 rounded-xl p-6 text-white">
              <div className="flex md:flex-col">
                <img
                  src="/images/image-jeremy.png"
                  className="mb-5 border-2 rounded-full"
                  width="80"
                  alt=""
                />
                <div className="px-4 py-2 md:p-0">
                  <p className="text-xs font-extralight">Report for</p>
                  <h2 className="text-4xl">
                    Jeremy <br className="hidden md:block" />
                    <span>Robson</span>
                  </h2>
                </div>
              </div>
            </div>

            {/* Toggle */}
            <ul className="p-6 flex md:flex-col justify-evenly md:space-y-2">
              {items.map((item) => (
                <li
                  key={item}
                  onClick={() => setActive(item)}
                  className={`text-white cursor-pointer capitalize ${
                    active === item ? "opacity-100" : "opacity-40"
                  } hover:opacity-100`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Cards */}
          {data.map((report) => {
            const current = report.timeframes[active].current;
            const previous = report.timeframes[active].previous;
            const style = styles[report.title];

            return (
              <div key={report.title} className="rounded-xl">
                
                {/* Top */}
                <div className={`${style.bg} h-1/4 flex justify-end items-center px-3 rounded-t-xl overflow-hidden`}>
                  <img src={style.icon} className="h-14" alt="" />
                </div>

                {/* Bottom */}
                <div className="bg-[#1c1f4a] hover:bg-[#34397b] transition cursor-pointer relative z-10 pb-10 -mt-4 rounded-xl">
                  
                  <div className="flex justify-between items-center p-4">
                    <p className="text-white">{report.title}</p>
                    <img src="/images/icon-ellipsis.svg" alt="" />
                  </div>

                  <div className="px-4 md:block flex items-center justify-between">
                    <p className="text-white text-5xl mb-1">
                      {current}hrs
                    </p>
                    <p className="text-white opacity-40">
                      {active === "daily" && `Yesterday - ${previous}hrs` }
                      {active === "weekly" && `Last Week - ${previous}hrs` }
                      {active === "monthly" && `Last Month - ${previous}hrs` }
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}