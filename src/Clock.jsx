import React, { useEffect, useRef, useState } from 'react'
// import tick from "../src/assets/tick.mp3"
const Clock = () => {

    const [time, setTime] = useState(new Date());
    const tickSound = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
    if (tickSound.current) {
      tickSound.current.currentTime = 0; // restart sound
      tickSound.current.play().catch(() => {}); // prevent error if not allowed
    }
  }, [time.getSeconds()]); // play tick every second

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();

    const secondDeg = seconds * 6; // 360 / 60
    const minuteDeg = minutes * 6 + seconds * 0.1; // 360 / 60 + smooth move
    const hourDeg = (hours % 12) * 30 + minutes * 0.5; // 360 / 12 + smooth move


    const numbers = Array.from({ length: 12 }, (_, i) => i + 1);
    return (
        <div className=' h-screen flex items-center justify-center'>
        <audio ref={tickSound} src="/tick.mp3" preload="auto" />
            <div className='relative flex justify-center items-center w-[300px] h-[300px] rounded-full ring border-8 border-red-800 bg-red-600 text-white'>
                {numbers.map((num, i) => {
                    // Calculate angle (30° apart for 12 nums)

                    const angle = ((i + 1) / 12) * 360;
                    const radius = 120;
                    const x = radius * Math.cos((angle - 90) * (Math.PI / 180));
                    const y = radius * Math.sin((angle - 90) * (Math.PI / 180));

                    return (
                        <div
                            key={i}
                            className='absolute text-xl font-bold'
                            style={{
                                left: `calc(50% + ${x}px)`,
                                top: `calc(50% + ${y}px)`,
                                transform: 'translate(-50%, -50%)'
                            }}
                        >{num}</div>
                    )
                })}


                <div className='relative w-4 h-4 bg-black rounded-full z-10'>
                    <div
                        className="absolute w-2 h-[70px] bg-white origin-bottom rounded"
                        style={{
                            top: "50%",
                            left: "50%",
                            transform: `translate(-50%, -100%) rotate(${hourDeg}deg)`,
                        }}
                    />
                    {/* Minute hand */}
                    <div
                        className="absolute w-1.5 h-[100px] bg-yellow-500 origin-bottom rounded"
                        style={{
                            top: "50%",
                            left: "50%",
                            transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)`,
                        }}
                    />
                    <div
                        className="absolute w-1 h-[120px] bg-gray-900 origin-bottom rounded"
                        style={{
                            top: "50%",
                            left: "50%",
                            transform: `translate(-50%, -100%) rotate(${secondDeg}deg)`,
                        }}
                    />
                    <div className='absolute w-2 h-2 left-1 top-1 bg-[#333333] rounded-full z-10'></div>
                </div>
            </div>
        </div>
    )
}

export default Clock