import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <main className="bg-purple-100 p-30 min-h-screen">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-3 items-center justify-center">
          <p className="text-3xl font-bold text-red-500 text-center">
            Shorten Your Links, Maximize Your Reach
          </p>
          <p className="text-center px-10 text-gray-600">Transform long URLs into short, shareable links instantly. Fast, simple, and reliable URL shortening at your fingertips.</p>
          <li className='flex gap-3 text-white'>
            <Link href="/shorten"><button 
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 rounded-xl">
              <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                Try Now
              </span>
            </button></Link>
            <Link target="_blank" href="https://github.com/harmansingh79"><button 
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 rounded-xl">
              <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                Github
              </span>
            </button></Link>
          </li>
        </div>
        <div className="justify-center">
          <Image className="mt-20 ml-20" alt="vector image" src={"/group.png"} width={500} height={500} />
        </div>
      </section>
    </main>
    
    </>
  );
}
