'use client';

export default function Footer() {
    return (
        <footer className="bg-aston-black py-12 text-center">
            <p className="font-rajdhani text-sm uppercase tracking-[0.2em] text-gray-500">
                &copy; {new Date().getFullYear()} Aston Martin Lagonda. <br className="md:hidden" /> All Rights Reserved.
            </p>
            <div className="mt-4 flex justify-center gap-6">
                <a href="#" className="text-gray-500 hover:text-aston-gold transition-colors">Privacy</a>
                <a href="#" className="text-gray-500 hover:text-aston-gold transition-colors">Cookies</a>
                <a href="#" className="text-gray-500 hover:text-aston-gold transition-colors">Careers</a>
            </div>
        </footer>
    );
}
