"use client";

import Image from "next/image";
import { useState } from "react";

const chatUsers = [
  {
    id: 1,
    img: "/user1.png",
    alt: "sleep",
    name: "Vida",
    role: "Holistic Root Cause Coach",
    isActive: true
  },
  {
    id: 2,
    img: "/user2.png",
    alt: "sleep",
    name: "Clarity",
    role: "Supplement & Product Advisor"
  },
  {
    id: 3,
    img: "/user3.png",
    alt: "sleep",
    name: "Justin",
    role: "Food-as-Medicine Strategist"
  },
  {
    id: 4,
    img: "/user2.png",
    alt: "sleep",
    name: "Dr. Mei",
    role: "Traditional Chinese Medicine Guru"
  },
  {
    id: 5,
    img: "/user3.png",
    alt: "sleep",
    name: "Sage",
    role: "Herbal Cure Queen"
  },
  {
    id: 6,
    img: "/user1.png",
    alt: "sleep",
    name: "NeuroNova",
    role: "Mind Mechanic – Brain Upgrade"
  }
];

export default function Chat() {
  const [selectedUser, setSelectedUser] = useState(chatUsers[0]);

  const handleUserClick = (user: typeof chatUsers[0]) => {
    setSelectedUser(user);
  };

  return (
    <div className="chat_section bg-[var(--foreground)] lg:p-[50px] p-5 rounded-4xl relative bottom-[-50px]">
      <div className="flex flex-col items-center justify-center text-center">
        <h2 className="text-white">
          Meet Your <span className="text-[#FFCD1A]">24/7</span> AI Health Coaches
        </h2>
        <p className="mb-10 text-white text-[20px]">
          Trained on thousands of natural medicine protocols, our AI
          assistants give you <br /> instant, personalized plans for sleep,
          stress, gut health, and more.
        </p>
      </div>
      <div className="lg:flex items-center justify-between">
        <ul className="lg:w-[385px] w-full">
          {chatUsers.map((user) => (
            <li 
              key={user.id} 
              className={`flex items-center text-white chat_bg cursor-pointer ${selectedUser.id === user.id ? 'active' : ''}`}
              onClick={() => handleUserClick(user)}
            >
              <Image src={user.img} alt={user.alt} width={74} height={74} />
              <div className="ml-3">
                <h4 className="leading-[28px]">{user.name}</h4>
                <p>{user.role}</p>
              </div>
            </li>
          ))}
          <li className="relative my-2">
            <Image src="/chat_add.png" alt="sleep" width={385} height={403} />
            <div className="text-center text-white absolute bottom-[10px] left-0 right-0">
              <h3 className="mb-2">Download our App</h3>
              <div className="flex items-center justify-center gap-3">
                <Image src="/google_store.png" alt="google_store" width={151} height={50} />
                <Image src="/apple_store.png" alt="apple_store" width={151} height={50} />
              </div>
            </div>
          </li>
        </ul>
        <div className="bg-white p-5 lg:w-[calc(100%-375px)] w-full rounded-[40px] lg:h-[1010px] h-max lg:ml-2.5 relative">
          <div className="flex items-center">
            <Image src={selectedUser.img} alt={selectedUser.alt} width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[40px]">{selectedUser.name}</h3>
              <p>{selectedUser.role}</p>
            </div>
          </div>
          <div className="p-5 bg-[#ebf9f6] w-fit rounded-2xl rounded-bl-none mt-5">
            <p>
              How are you feeling right now physically or emotionally? <br />
              <b>Examples: tired, anxious, bloated, clam, unmotivated</b>
            </p>
          </div>
          <div className="p-5 ml-auto bg-[#f8f3ff] w-fit rounded-2xl rounded-br-none mt-5">
            <p>
              I am feeling really lazy and also when I walk I feel less energy
              very soon what could be the reason?
            </p>
          </div>
          <div className="p-5 w-fit rounded-2xl rounded-br-none mt-5">
            <p className="opacity-50">
              Checking with your AI guide... <br />
              creating holistic insights for you now...
            </p>
          </div>
          <div className="footer_chat">
            <textarea
              placeholder="Type your message here..."
              className="w-full"
            />
            <div className="flex items-center justify-center relative">
              <button type="button" className="chat_btn"></button>
              <button type="button" className="atteched_btn"></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
