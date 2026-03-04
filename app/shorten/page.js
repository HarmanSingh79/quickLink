"use client"
import { useState } from 'react'
import React from 'react'
import Link from 'next/link'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                console.log(result)
                alert(result.message)
                setshorturl("")
                seturl("")
                setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
            })
            .catch((error) => console.error(error));
    }

    return (
        <div className='bg-gray-300 min-h-screen p-30'>
            <h1 className='text-2xl m-5 text-center font-bold'>Generate Your Short URLs</h1>
            <div className='flex flex-col gap-4 w-[40vw] m-auto'>

                <input className='p-2 border rounded-xl focus:outline-purple-800'
                    type="text"
                    placeholder='Enter Your URL'
                    value={url}
                    onChange={e => { seturl(e.target.value) }} />

                <input className='p-2 border rounded-xl focus:outline-purple-800'
                    type="text"
                    placeholder='Enter Your Preferred URL text'
                    value={shorturl}
                    onChange={e => { setshorturl(e.target.value) }} />

                <button onClick={generate} className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 rounded-xl">
                    <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                        Generate
                    </span>
                </button>

                <div className='text-center flex flex-col gap-2 mt-2'>
                    {generated && <> <span className='font-bold text-lg'>Your Shortened Link is</span><code><Link href={generated} target="_blank">{generated}</Link>
                    </code></>}
                </div>
            </div>
        </div>
    )
}

export default Shorten