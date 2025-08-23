import Image from "next/image";

type Product = {
  img: string;
  alt: string;
  title: string;
  desc: string;
};

const products: Product[] = [
  {
    img: "/sleep.png",
    alt: "sleep",
    title: "Stress & Sleep",
    desc: "Fall asleep faster, wake up refreshed",
  },
  {
    img: "/mental-health.png",
    alt: "mental health",
    title: "Mental Health",
    desc: "Calm anxiety, sharpen focus",
  },
  {
    img: "/energy.png",
    alt: "energy",
    title: "Energy",
    desc: "Boost vitality and daily stamina",
  },
  {
    img: "/longevity.png",
    alt: "longevity",
    title: "Longevity",
    desc: "Proven anti-aging and vitality support",
  },
  {
    img: "/womens-health.png",
    alt: "women's health",
    title: "Women’s Health",
    desc: "Balance hormones, wellness and fertility",
  },
  {
    img: "/mens-health.png",
    alt: "men's health",
    title: "Men’s Health",
    desc: "Support testosterone, performance & stamina",
  },
];

export default function ProductFeatures() {
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 bg-white rounded-[15px] p-6 gap-3  xl:mx-[100px] mx-0 relative bottom-[40px]">
      {products.map((product, idx) => (
        <div className="hero_bottom_box flex items-center" key={idx}>
          <Image src={product.img} alt={product.alt} width={82} height={82} className="mr-1" />
          <div>
            <h4 className="leading-[32px]">{product.title}</h4>
            <p className="text-[14px]">{product.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
