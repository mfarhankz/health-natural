import Image from "next/image";

export default function Chat() {
  return (
    <div className="chat_section bg-[var(--foreground)] p-[50px] rounded-4xl relative bottom-[-50px]">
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
      <div className="flex items-center justify-between">
        <ul className="w-[385px]">
          <li className="flex items-center text-white chat_bg active">
            <Image src="/user1.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">Vida</h3>
              <p>Holistic Root Cause Coach</p>
            </div>
          </li>
          <li className="flex items-center text-white chat_bg">
            <Image src="/user2.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">Clarity</h3>
              <p>Supplement & Product Advisor</p>
            </div>
          </li>
          <li className="flex items-center text-white chat_bg">
            <Image src="/user3.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">Justin</h3>
              <p>Food-as-Medicine Strategist</p>
            </div>
          </li>
          <li className="flex items-center text-white chat_bg">
            <Image src="/user2.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">Dr. Mei</h3>
              <p>Traditional Chinese Medicine Guru</p>
            </div>
          </li>
          <li className="flex items-center text-white chat_bg">
            <Image src="/user3.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">Sage</h3>
              <p>Herbal Cure Queen</p>
            </div>
          </li>
          <li className="flex items-center text-white chat_bg">
            <Image src="/user1.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h3 className="leading-[28px]">NeuroNova</h3>
              <p>Mind Mechanic – Brain Upgrade</p>
            </div>
          </li>
          <li className="relative">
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
        <div className="bg-white p-5 w-[calc(100%-375px)] rounded-[40px] h-[1010px] ml-2.5 relative">
          <div className="flex items-center">
            <Image src="/user1.png" alt="sleep" width={74} height={74} />
            <div className="ml-3">
              <h2 className="leading-[35px]">NeuroNova</h2>
              <p>Mind Mechanic – Brain Upgrade</p>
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
