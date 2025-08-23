import Image from "next/image";

export default function CustomerRating() {
  return (
    <div className="review">
      <div className="flex flex-col items-center justify-center">
        <h2 className="leading-[38px] tracking-[-0.8px] text-center">
          HealisticMD’s Customer Rating
        </h2>
        <p className="mb-5 text-[#F77F0F] text-[18px]">
          (from verified users)
        </p>
        <span className="flex items-center rounded-2xl p-1 pr-3 ml-3 bg-[#FD6] font-[600] text-[15px]">
          <Image
            src="/star_cercle.svg"
            alt="hero_img"
            width={26}
            height={26}
            className="mr-1"
          />
          4.8
        </span>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-5 mt-10">
        <div className="card">
          <Image src="/coma.svg" alt="coma" width={54} height={40} />
          <p className="mt-5">
            One Stop shop for Natural Health this app is so cool! I’ve
            always wanted to be a hub for all NATURAL remedies and
            preventative options but I’ve always had to do loads of digging
            to find the info I wanted for different natural products.
            HealisticMD has all the info I need in one place. It gave me
            various...
          </p>
          <div className="mt-5 lg:flex items-center justify-between">
            <div className="flex items-center">
              <span className="flex w-[107px] h-[107px] mr-4">
                <Image
                  src="/user1.png"
                  alt="user1"
                  width={107}
                  height={107}
                />
              </span>
              <div className="">
                <div className="flex items-center">
                  <h3 className="leading-[40px] tracking-[-0.28px]">
                    Olivia J.
                  </h3>
                  <Image
                    src="/tick.svg"
                    alt="tick"
                    width={20}
                    height={20}
                  />
                </div>
                <p className="text-[18px]">Verified User</p>
              </div>
            </div>
            <div className="text-right">
              <Image
                src="/rating_starts.svg"
                alt="rating_starts"
                width={124}
                height={21}
                className="lg:ml-0 ml-auto"
              />
              <h3>5.0</h3>
            </div>
          </div>
        </div>
        <div className="card">
          <Image src="/coma.svg" alt="coma" width={54} height={40} />
          <p className="mt-5">
            One Stop shop for Natural Health this app is so cool! I’ve
            always wanted to be a hub for all NATURAL remedies and
            preventative options but I’ve always had to do loads of digging
            to find the info I wanted for different natural products.
            HealisticMD has all the info I need in one place. It gave me
            various...
          </p>
          <div className="mt-5 lg:flex items-center justify-between">
            <div className="flex items-center">
              <span className="flex w-[107px] h-[107px] mr-4">
                <Image
                  src="/user2.png"
                  alt="user2"
                  width={107}
                  height={107}
                />
              </span>
              <div className="">
                <div className="flex items-center">
                  <h3 className="leading-[40px] tracking-[-0.28px]">
                    Audrey Mae.
                  </h3>
                  <Image
                    src="/tick.svg"
                    alt="tick"
                    width={20}
                    height={20}
                  />
                </div>
                <p className="text-[18px]">Verified User</p>
              </div>
            </div>
            <div className="text-right">
              <Image
                src="/rating_starts.svg"
                alt="rating_starts"
                width={124}
                height={21}
                className="lg:ml-0 ml-auto"
              />
              <h3>5.0</h3>
            </div>
          </div>
        </div>
        <div className="card lg:col-span-2 col-span-1">
          <Image src="/coma.svg" alt="coma" width={54} height={40} />
          <p className="mt-5">
            I absolutely love this app! It has helped me, my family &
            clients with our health. I love how easy it is to use. It’s
            tailored to specific needs. The links to purchase supplements
            work & stays continuously linked with my Amazon Prime account so
            it’s pain free! My goal was to clear my mental fog, anxiety,
            stress and lose weight. I have since lost 12 pounds, enjoy my
            mornings and I have made record breaking sales in the insurance
            industry. I love it! Must try!!! A new reliable resource
            everyone I have introduced it to. Thank you!
          </p>
          <div className="mt-5 lg:flex items-center justify-between">
            <div className="flex items-center">
              <span className="flex w-[107px] h-[107px] mr-4">
                <Image
                  src="/user3.png"
                  alt="user3"
                  width={107}
                  height={107}
                />
              </span>
              <div className="">
                <div className="flex items-center">
                  <h3 className="leading-[40px] tracking-[-0.28px]">
                    Alex M.
                  </h3>
                  <Image
                    src="/tick.svg"
                    alt="tick"
                    width={20}
                    height={20}
                  />
                </div>
                <p className="text-[18px]">Verified User</p>
              </div>
            </div>
            <div className="text-right">
              <Image
                src="/rating_starts.svg"
                alt="rating_starts"
                width={124}
                height={21}
                className="lg:ml-0 ml-auto"
              />
              <h3>4.5</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
