function Footer() {
    return (
        <footer className="bg-[#F72D57] text-white pt-12 pb-8 mt-20">
            <div className=" mx-auto flex flex-col md:flex-row justify-between gap-10 px-4">
                {/* Logo + Social */}
                <div className="flex flex-col gap-6">
                    <div className="text-3xl font-bold font-praise">Taste now</div>
                    <div className="flex gap-4">
                        <a href="#" aria-label="Facebook" className="text-white text-xl hover:text-pink-200 transition-colors">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" aria-label="Instagram" className="text-white text-xl hover:text-pink-200 transition-colors">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="#" aria-label="Twitter" className="text-white text-xl hover:text-pink-200 transition-colors">
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a href="#" aria-label="YouTube" className="text-white text-xl hover:text-pink-200 transition-colors">
                            <i className="fab fa-youtube"></i>
                        </a>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="flex flex-wrap gap-8 md:gap-12 flex-1 justify-between">
                    <div className="min-w-[120px] flex flex-col gap-1">
                        <a href="#" className="hover:text-pink-200 transition-colors">Sealandme ve Ali Jazz</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Moda Market</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Gillo</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Site Lest</a>
                    </div>
                    <div className="min-w-[120px] flex flex-col gap-1">
                        <a href="#" className="hover:text-pink-200 transition-colors">Self Betimes</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Yatırımcı Hukukeri</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Bised Himincir</a>
                    </div>
                    <div className="min-w-[120px] flex flex-col gap-1">
                        <a href="#" className="hover:text-pink-200 transition-colors">Yard Marketi</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">İç İmkanları</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Car Troehleri</a>
                    </div>
                    <div className="min-w-[120px] flex flex-col gap-1">
                        <a href="#" className="hover:text-pink-200 transition-colors">Hedge Kula</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Mullin Kayaları</a>
                        <a href="#" className="hover:text-pink-200 transition-colors">Autumnal Budgler</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
