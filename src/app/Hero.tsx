import Image from "next/image";

export default function Hero() {
  return (
    <div className="hero_shad lg:py-28 py-10 lg:px-24 px-5">
      <h2 className="lg:w-[640px] w-full leading-[45px] mb-5">
        The #1 Natural Health App. Backed by Science, Powered by AI
      </h2>
      <p className="lg:w-[500px] w-full text-[22px] leading-[31px] tracking-[-0.44px]">
        “Trusted by 7,000+ users worldwide. Feel better naturally with 24/7
        AI health coaches and <br />
        evidence-based natural remedies.
      </p>
      <a href="javascript:" className="btn_primary_with_shad lg:w-[395px] w-full mt-10">
        Start Free 3-Day Trial 
        <Image
          src="/arrow.svg"
          alt="arrow"
          width={9}
          height={15}
          className="arrow_move"
        />
        <small>Save 50% Today</small>
      </a>
      <div className="lg:absolute bottom-[-20px] lg:right-[130px] -z-10 right-[10px] flex items-center">
        <Image
          src="/hero_img.png"
          alt="hero_img"
          width={536}
          height={598}
          className="mr-1"
        />
        <span className="flex items-center absolute bottom-[170px] right-[25px] rounded-2xl p-1 pr-3 ml-3 bg-[#FD6] font-[600] text-[15px]">
          <Image
            src="/star_cercle.svg"
            alt="hero_img"
            width={26}
            height={26}
            className="mr-1"
          />
          4.8 Verified Reviews
        </span>
      </div>
    </div>
  );
}
