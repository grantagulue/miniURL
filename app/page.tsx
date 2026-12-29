import UrlShortenerContainer from "@/components/urlShortenerContainer";

const Home = () => {
  return (
    <main className="mx-auto w-full max-w-xl space-y-6 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
      <div className="space-y-2 text-center">
        <h1 className="font-[cursive] text-3xl font-bold sm:text-4xl lg:text-5xl">
          <span className="text-blue-600">mini</span>
          <span className="text-black">fyUrl</span>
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
