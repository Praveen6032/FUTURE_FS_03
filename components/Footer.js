export default function Footer() {
return (
<footer className="mt-12 bg-white border-t">
<div className="container px-4 py-8 flex flex-col md:flex-row items-center justify-between">
<div className="text-sm">© {new Date().getFullYear()} StarDrive. All rights reserved.</div>
<div className="flex gap-4 mt-4 md:mt-0 text-sm">
<a>Privacy</a>
<a>Terms</a>
<a>Contact</a>
</div>
</div>
</footer>
)
}