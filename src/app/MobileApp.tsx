import Image from "next/image";

export default function MobileApp() {
  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <h2>How HealisticMD Mobile App Works?</h2>
        <p className="mb-10">
          HealisticMD mobile app works in a very easy steps
        </p>
        <Image src="/hna2.svg" alt="hero_img" width={278} height={211} />
      </div>
      <div className="grid grid-cols-3 relative h-[680px]">
        <div className="w-[450px]">
          <div className="mb-20">
            <div className="flex items-center">
              <h3 className="mr-2 bg-[#FFCD1A] rounded-full w-[53px] h-[53px] flex items-center justify-center text-[30px]">
                1
              </h3>
              <div>
                <h3 className="mb-0 leading-[35px] tracking-[-0.28px]">
                  Select Condition
                </h3>
                <p>We have 100s of health conditions to choose from</p>
              </div>
            </div>
            <div>
              <Image
                src="/step1.png"
                alt="step1"
                width={364}
                height={210}
                className="ml-[25px] mt-5"
              />
            </div>
          </div>
          <div className="mb-5">
            <div className="flex items-center">
              <h3 className="mr-2 bg-[#FFCD1A] rounded-full w-[53px] h-[53px] flex items-center justify-center text-[30px]">
                3
              </h3>
              <div>
                <h3 className="mb-0 leading-[35px] tracking-[-0.28px]">
                  Start Natural Treatment
                </h3>
                <p>Recommended treatment from experts.</p>
              </div>
            </div>
            <div>
              <Image
                src="/step3.png"
                alt="step3"
                width={364}
                height={167}
                className="ml-[25px] mt-5"
              />
            </div>
          </div>
        </div>
        <div className="w-[500px]">
          <Image
            src="/hand_mobile.png"
            alt="hand_mobile"
            width={671}
            height={825}
            className="absolute top-[-25px] right-[200px]"
          />
        </div>
        <div className="w-[500px] ml-[50px]">
          <div className="mb-20">
            <div className="flex items-center">
              <h3 className="mr-2 bg-[#FFCD1A] rounded-full w-[53px] h-[53px] flex items-center justify-center text-[30px]">
                2
              </h3>
              <div>
                <h3 className="mb-0 leading-[35px] tracking-[-0.28px]">
                  Select Symptom (Sleep)
                </h3>
                <p>100s of symptoms to choose from</p>
              </div>
            </div>
            <div>
              <Image
                src="/step2.png"
                alt="step2"
                width={364}
                height={193}
                className="ml-[25px] mt-5"
              />
            </div>
          </div>
          <div className="mb-5">
            <div className="flex items-center">
              <h3 className="mr-2 bg-[#FFCD1A] rounded-full w-[53px] h-[53px] flex items-center justify-center text-[30px]">
                4
              </h3>
              <div>
                <h3 className="mb-0 leading-[35px] tracking-[-0.28px]">
                  Monitor Treatment
                </h3>
                <p>Recommended treatment from experts.</p>
              </div>
            </div>
            <div>
              <Image
                src="/step4.png"
                alt="step4"
                width={364}
                height={164}
                className="ml-[25px] mt-5"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
