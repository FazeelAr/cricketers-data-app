
function Footer() {
	return (
		<footer className="bg-blue-600 text-white py-4 mt-12 shadow-inner">
			<div className="container mx-auto text-center">
				<span className="font-semibold">&copy; {new Date().getFullYear()} Cricketer App. All rights reserved.</span>
			</div>
		</footer>
	);
}

export default Footer;