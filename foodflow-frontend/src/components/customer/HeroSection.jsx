import Button from "../common/Button";
function HeroSection() {
  return (
    <section className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="max-w-2xl">

          <h1 className="text-6xl font-extrabold leading-tight">

            Delicious Food

            <span className="block text-orange-500">

              Delivered To Your Door

            </span>

          </h1>

          <p className="mt-6 text-lg text-gray-300">

            Discover thousands of restaurants, order your favorite meals,
            and enjoy lightning-fast delivery with FoodFlow-AI.

          </p>

          <div className="mt-10 flex gap-4">

            <Button
    onClick={() => alert("Food ordering coming soon!")}
>
    Order Now
</Button>

            <Button
    variant="secondary"
    onClick={() => alert("Restaurant page coming soon!")}
>
    Explore Restaurants
</Button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;