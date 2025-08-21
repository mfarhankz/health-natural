import Image from "next/image";

export default function Footer() {
  return (
    <footer className="pt-8 pb-5">
      <div className="flex items-center justify-between">
        <div className="w-[50%]">
          <Image
            src="/user_madle.svg"
            alt="user_madle"
            width={68}
            height={79}
            className="mb-3"
          />
          <h1 className="leading-[55px] tracking-[-0.5px] mb-10">
            Your <span className="text-[#3EC0A9]">Privacy</span> is our <br /> top priority
          </h1>
        </div>
        <div className="w-[36%] text-right">
          <Image
            src="/footer_img.png"
            alt="footer_img"
            width={253}
            height={120}
            className="ml-auto mb-2"
          />
          <p>
            Your privacy is our top priority. We never collect personally
            identifiable information. Your health data is safeguarded with
            advanced encryption and fully compliant with HIPAA and GDPR.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p>© 2025 HealisticMD copyrights</p>
        <h6>support@healisticmd.com</h6>
      </div>
    </footer>
  );
}
