import FeatureCard from "./FeatureCard";
import { FaRobot, FaBolt, FaChartLine } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

import heroImage from "../assets/hero.png";
function Hero() {
    const features = [
  {
    icon: <FaRobot className="text-4xl text-purple-600 mb-4" />,
    title: "AI Questions",
    description: "Generate interview questions using AI."
  },
  {
    icon: <FaBolt className="text-4xl text-purple-600 mb-4" />,
    title: "Instant Feedback",
    description: "Receive detailed AI feedback after every interview."
  },
  {
    icon: <FaChartLine className="text-4xl text-purple-600 mb-4" />,
    title: "Track Progress",
    description: "Monitor your interview performance and improve over time."
  }
];
  return (
    <section className="max-w-7xl mx-auto px-6 mt-16 grid md:grid-cols-2 gap-12 items-center">
     <div>
        <h1 className="text-6xl font-extrabold leading-tight">
          Ace Your Next Interview with
        <span className="text-blue-600"> AI</span>
        </h1>
      <p className="mt-6 text-lg text-gray-600 leading-8">
  Practice AI-powered mock interviews, receive instant feedback,
  and improve your confidence before your real interview.
</p>
      <div className="mt-8 flex justify-center gap-4">
  <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300 hover:scale-105 shadow-lg">
  Start Interview
</button>
 <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
  Learn More
</button>
  
    </div>
    <div className="flex gap-6 justify-center mt-10">
  {features.map((feature,index) => (
  <FeatureCard
    key={index}
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
))}

</div>
    <div className="flex justify-center gap-10 mt-12 text-center">
  <div>
    <h2 className="text-3xl font-bold text-blue-600">5000+</h2>
    <p className="text-gray-600">Mock Interviews</p>
  </div>

  <div>
    <h2 className="text-3xl font-bold text-blue-600">95%</h2>
    <p className="text-gray-600">Success Rate</p>
  </div>

  <div>
    <h2 className="text-3xl font-bold text-blue-600">24/7</h2>
    <p className="text-gray-600">AI Support</p>
  </div>
</div>
     </div>
     <div className="flex justify-center">
  <img
    src={heroImage}
    alt="AI Mock Interview"
    className="w-full max-w-md drop-shadow-2xl hover:scale-105 transition duration-300"
  />
</div>
    </section>
  )
}

export default Hero