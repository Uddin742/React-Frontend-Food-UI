import foodpic from './assets/foodbackground.png';
import splash from './assets/splash.png';

function FrontPage() {
    return (
        <div className="relative w-full overflow-hidden mt-20" style={{ marginTop: '100px' }}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-4 md:px-12 pt-8">
                {/* Left Content */}
                <div className="max-w-lg md:pt-20 flex flex-col justify-center pt-25">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                        Experience food <br />
                        <span className="text-[#F72D57]">Delivery</span> like no other
                    </h1>
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        We deliver the food of your choice wherever, whenever.<br />
                        Select your food from only the top restaurants in the area,<br />
                        and get it in a flash. Discover more with Taste Now.
                    </p>
                </div>

                {/* Right Images */}
                <div className="relative w-[320px] h-[320px] md:w-[600px] md:h-[600px]">
                    <img
                        className="absolute top-0 left-0 w-full h-full object-cover rounded-2xl rotate-[59deg] z-10"
                        src={foodpic}
                        alt="Food Delivery"
                    />
                    <img
                        className="absolute top-16 left-0 w-full h-full object-cover rounded-2xl rotate-[-120deg] z-0"
                        src={splash}
                        alt="Splash Background"
                    />
                </div>
            </div>

            {/* Concave curve background */}
            <svg
                className="absolute left-0 bottom-0 w-full h-[220px] -z-10"
                viewBox="0 0 1440 220"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="fadeGradientBottom" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ffe0ec" stopOpacity="1" />
                        <stop offset="100%" stopColor="#ffe0ec" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path
                    fill="url(#fadeGradientBottom)"
                    d="M0,40 Q720,220 1440,40 L1440,220 L0,220 Z"
                />
            </svg>
        </div>
    );
}

export default FrontPage;
