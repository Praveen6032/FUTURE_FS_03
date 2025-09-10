export default function Hero() {
return (
<section className="relative h-[60vh] md:h-[70vh] flex items-center">
<img src="/placeholder-car.jpg" alt="hero" className="absolute inset-0 w-full h-full object-cover brightness-75" />
<div className="container px-4 relative z-10 text-white">
<div className="max-w-2xl">
<h1 className="text-4xl md:text-6xl font-bold">Experience Precision. Drive Luxury.</h1>
<p className="mt-4 text-lg">Explore the new generation of performance and design.</p>
<div className="mt-6 flex gap-3">
<a className="inline-block px-6 py-3 bg-accent rounded-md font-medium">Start Build</a>
<a className="inline-block px-6 py-3 border rounded-md">Find a Dealer</a>
</div>
</div>
</div>
</section>
)
}