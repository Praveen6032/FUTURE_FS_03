export default function CarCard({ car }) {
return (
<article className="bg-white rounded-lg shadow-md overflow-hidden">
<img src={car.img} alt={car.name} className="w-full h-56 object-cover" />
<div className="p-4">
<h3 className="text-xl font-semibold">{car.name}</h3>
<p className="text-sm text-gray-600 mt-1">{car.specs.join(' • ')}</p>
<div className="mt-4 flex items-center justify-between">
<span className="font-medium">{car.price}</span>
<button className="px-4 py-2 bg-primary text-white rounded">Configure</button>
</div>
</div>
</article>
)
}