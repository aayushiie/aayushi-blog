import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HomePosts from "./components/HomePosts";

export default function Home() {
  return (
    <>
      <Header/>
      <Navbar/>
      <div className='border w-full border-white m-6'></div>
      <HomePosts/>
    </>
  );
}
