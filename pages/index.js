import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Configurator from '../components/Configurator'
import CarCard from '../components/CarCard'
import Footer from '../components/Footer'


const demoCars = [
{
id: 'm3',
name: 'M3 Competition',
price: '₹ 1,30,00,000',
img: '/placeholder-car.jpg',
specs: ['503 hp', '3.6s 0-100km/h', 'RWD']
},
{
id: 'i8',
name: 'i8 Concept',
price: '₹ 2,20,00,000',
img: '/placeholder-car.jpg',
specs: ['Hybrid', '420 hp', '2+2 seating']
}
]


export default function Home() {
return (
<div>
<Head>
<title>BMW — Reimagined</title>
<meta name="description" content="Luxury cars, configurator, and designs" />
</Head>


<Header />
<main className="pt-6">
<Hero />


<section className="container px-4 py-16">
<h2 className="text-3xl font-semibold mb-6">Featured Models</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{demoCars.map((c) => (
<CarCard key={c.id} car={c} />
))}
</div>
</section>


<section className="container px-4 py-16">
<h2 className="text-3xl font-semibold mb-6">Build Your BMW</h2>
<Configurator />
</section>
</main>


<Footer />
</div>
)
}