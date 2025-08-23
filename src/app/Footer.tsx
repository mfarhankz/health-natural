import Image from "next/image";

export default function Footer() {
  return (
    <footer className="pt-8 pb-5 lg:px-0 px-5">
      <div className="flex lg:flex-row flex-col items-center justify-between">
        <div className="lg:w-[30%] w-full lg:text-left text-center">
          <Image
            src="/user_madle.svg"
            alt="user_madle"
            width={68}
            height={79}
            className="mb-3 lg:mx-0 mx-auto"
          />
          <h1 className="leading-[55px] tracking-[-0.5px] mb-10 lg:text-5xl text-4xl">
            Your <span className="text-[#3EC0A9]">Privacy</span> is our top priority
          </h1>
        </div>
        <div className="lg:w-[36%] w-full lg:text-right text-center">
          <Image
            src="/footer_img.png"
            alt="footer_img"
            width={253}
            height={120}
            className="lg:ml-auto lg:mx-0 mx-auto mb-2"
          />
          <p className="lg:text-right text-center">
            Your privacy is our top priority. We never collect personally
            identifiable information. Your health data is safeguarded with
            advanced encryption and fully compliant with HIPAA and GDPR.
          </p>
        </div>
      </div>
      <div className="flex lg:flex-row flex-col items-center justify-between lg:mt-0 mt-5">
        <p>© 2025 HealisticMD copyrights</p>
        <h6>support@healisticmd.com</h6>
      </div>
    </footer>
  );
}
