import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HomePosts from "./components/HomePosts";
import Transition from "./components/Transition";

export default function Home() {
  return (
    <>
      <Transition>
        <Header />
        <Navbar />
        <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-800'></div>
        <HomePosts />
      </Transition>
    </>
  );
}
