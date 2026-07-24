import { FaRobot } from "react-icons/fa";
function FeatureCard({icon, title, description}) {
  return (
   <div className="border rounded-xl p-6 shadow-md w-80 h-48 flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-purple-500 cursor-pointer">
 <FaRobot className="text-4xl text-red-500 mb-4" />
  <h3 className="text-xl font-semibold">{title}</h3>
  <p className="mt-2 text-gray-600">
  {description}
</p>
</div>
  )
}

export default FeatureCard