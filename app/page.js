import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HomePosts from "./components/HomePosts";

export default function Home() {
  return (
    <>
      <Header/>
      <Navbar/>
      <div className='border w-full md:border-white md:m-6 m-0 border-gray-600'></div>
      <HomePosts/>
    </>
  );
}
