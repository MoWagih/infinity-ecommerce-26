import HeroSlider1 from "../../public/images/HeroSlider1.png";
  
export default function HomePage() {
  return (
    <div className="max-w-[1280px] mx-auto">
        {/* Hero Slider ( Deals ) */}
        <div className="w-full">
          <img src={HeroSlider1} alt="Hero Slider 1" />
        </div>
        {/* Hero Products */}
        <div className="flex items-center py-1">
            {/* mini header */}
            <div className="w-full flex items-center justify-between">
                <h3 className="text-lg font-medium">New Products</h3>
                <a href="#" className="text-[#4fcac8]">View All</a>
            </div>
            {/* products */}
            <div className="bg-amber-700 w-full px-2 py-4">
                {/* Single Product */}
                <div className="flex flex-col ">
                    <img src={HeroSlider1} alt="Product 1" />
                    <h4 className="text-sm font-medium mt-2">Product Name</h4>
                    <p className="text-sm text-gray-500 mt-1">$99.99</p>
                </div>
            </div>

        </div>
    </div>
  )
}
