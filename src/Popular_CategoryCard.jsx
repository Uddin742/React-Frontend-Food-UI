function PopularCategoryCard({ img, name, category, price }) {
    return (
        <div className="w-72 bg-white rounded-xl border border-gray-200 shadow-sm p-10 flex flex-col items-center justify-between transition-transform duration-200 hover:scale-105">
            <img
                src={img}
                alt={name}
                className="w-28 h-28 object-fill "
            />
            <h2 className="text-lg font-semibold text-gray-800 mb-1">{name}</h2>
            <p className="text-gray-500 mb-2">{category}</p>
            <p className="text-[#F72D57] font-bold text-lg mb-4">{price}</p>
            <button className="signup-btn ml-2 bg-[#F72D57] text-white rounded-md px-7 py-2 font-medium hover:bg-[#d81b46] whitespace-nowrap" style={{ marginBottom: '10px' }}>
                Add to cart
            </button>
        </div>
    );
}

export default PopularCategoryCard;
