function FeatureCard({ title, description}) {
  return (
    <div className="border rounded-xl p-6 shadow-md w-80 h-48 flex flex-col justify-center">
  <h3 className="text-xl font-semibold">{title}</h3>
  <p className="mt-2 text-gray-600">
  {description}
</p>
</div>
  )
}

export default FeatureCard