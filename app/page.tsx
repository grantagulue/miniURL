import UrlShortenerContainer from "@/components/urlShortenerContainer";

const Home = () => {
  return (
    <main className="mx-auto mt-8 w-full max-w-xl space-y-6 px-4 pb-8 sm:mt-12 sm:px-6 sm:pb-12 lg:mt-20 lg:px-8 lg:pb-20">
      <div className="space-y-2 text-center">
        <h1 className="brand-cursive text-3xl font-bold sm:text-4xl lg:text-5xl">
          <span className="brand-blue">mini</span>
          <span className="brand-black">fyUrl</span>
        </h1>
        <p className="text-sm sm:text-base lg:text-lg">
          Shorten your long URLs and share them easily.
        </p>
      </div>
      <UrlShortenerContainer />
    </main>
  );
};

export default Home;
