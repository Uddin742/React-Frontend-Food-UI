import teamImg from './assets/teamimg.jpg';
import envImg from './assets/envimg.jpg';

function AboutUs() {
    return (
        <section className="mt-20 px-4 md:px-8 !mx-10 !my-[10px]">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-left">
                Get to know <span className="text-[#F72D57] font-bold">us</span>
            </h2>

            {/* Teamwork Section */}
            <div className="flex flex-col md:flex-row items-center gap-10 !mb-[30px]" >

                <img
                    src={teamImg}
                    alt="Teamwork"
                    className="w-full md:w-[420px] h-auto rounded-xl shadow-md object-cover m-10"
                />
                <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4">
                        <span className="text-[#F72D57] font-bold">Teamwork</span> is the key to our success
                    </h3>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                        At TasteNow we make sure that every decision is determined by a team of us. Everyone’s opinion matters, and as a group, we are stronger. We firmly believe that teamwork makes the dream work.
                    </p>
                </div>
            </div>

            {/* Environment Section */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-10">
                <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4">
                        We are all in for the <span className="text-[#F72D57] font-bold">environment</span>
                    </h3>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                        TasteNow donates $1 penny for every purchase made from the app to an organization that takes care of our environment. We believe that with everyone’s help, we can make a better world.
                    </p>
                </div>
                <img
                    src={envImg}
                    alt="Environment"
                    className="w-full md:w-[420px] h-auto rounded-xl shadow-md object-cover"
                />
            </div>
        </section>
    );
}

export default AboutUs;
