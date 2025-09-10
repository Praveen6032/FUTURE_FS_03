import { useState } from 'react'
const COLORS = [
{ id: 'alpine-white', name: 'Alpine White' },
{ id: 'tanzanite-blue', name: 'Tanzanite Blue' },
{ id: 'black', name: 'Black Sapphire' }
]

const WHEELS = [
{ id: '19', name: '19" M Sport' },
{ id: '20', name: '20" M Performance' }
]


export default function Configurator() {
const [color, setColor] = useState(COLORS[0].id)
const [wheels, setWheels] = useState(WHEELS[0].id)
const [trim, setTrim] = useState('M Competition')


return (
<div className="bg-white rounded-lg shadow p-6">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="col-span-2">
<div className="h-64 bg-gray-100 rounded flex items-center justify-center">
<div>
<img src="/placeholder-car.jpg" alt="configured" className="w-full h-56 object-cover rounded" />
</div>
</div>
</div>


<aside>
<h4 className="font-semibold mb-2">Choose Color</h4>
<div className="flex flex-col gap-2">
{COLORS.map((c) => (
<label key={c.id} className={`cursor-pointer p-2 border rounded ${color===c.id? 'border-accent': 'border-gray-200'}`}>
<input type="radio" name="color" value={c.id} checked={color===c.id} onChange={() => setColor(c.id)} className="hidden" />
<div className="text-sm">{c.name}</div>
</label>
))}
</div>


<h4 className="font-semibold mt-4 mb-2">Wheels</h4>
<div className="flex flex-col gap-2">
{WHEELS.map((w) => (
<label key={w.id} className={`cursor-pointer p-2 border rounded ${wheels===w.id? 'border-accent': 'border-gray-200'}`}>
<input type="radio" name="wheels" value={w.id} checked={wheels===w.id} onChange={() => setWheels(w.id)} className="hidden" />
<div className="text-sm">{w.name}</div>
</label>
))}
</div>


<div className="mt-6">
<button className="w-full py-3 bg-primary text-white rounded">Save Configuration</button>
</div>
</aside>
</div>
</div>
)
}