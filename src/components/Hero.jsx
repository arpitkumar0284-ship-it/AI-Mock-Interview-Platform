import FeatureCard from "./FeatureCard";
import { FaRobot, FaBolt, FaChartLine } from "react-icons/fa";
function Hero() {
  return (
    <section className="max-w-3xl text-center mt-16">
      <h1  className="text-6xl font-bold">
       Ace Your Next Interview with AI
        </h1>
      <p className="mt-6 text-lg text-gray-600 leading-8">
  Practice AI-powered mock interviews, receive instant feedback,
  and improve your confidence before your real interview.
</p>
      <div className="mt-8 flex justify-center gap-4">
  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
    Start Interview
  </button>

  <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
    Learn More
  </button>
    </div>
    <div className="flex gap-6 justify-center mt-10">
  <FeatureCard
    icon={<FaRobot className="text-4xl text-purple-600 mb-4" />}
    title="AI Questions"
    description="Generate interview questions using AI."
  />

  <FeatureCard
    icon={<FaBolt className="text-4xl text-purple-600 mb-4" />}
    title="Instant Feedback"
    description="Receive detailed AI feedback after every interview."
  />

  <FeatureCard
    icon={<FaChartLine className="text-4xl text-purple-600 mb-4" />}
    title="Track Progress"
    description="Monitor your interview performance and improve over time."
  />
</div>
    </section>
  )
}

export default Hero