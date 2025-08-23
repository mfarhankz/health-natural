"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    id: 1,
    img: "/longevity.png",
    alt: "Anti-Aging",
    title: "Anti-Aging",
    description:
      "Comprehensive anti-aging solutions to help you look and feel younger naturally.",
    categories: [
      {
        id: 1,
        name: "Skin Health",
        step_2: {
          description:
            "Natural approaches to maintain healthy, youthful skin through holistic methods.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Skin Health Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "Energy & Vitality",
        step_2: {
          description:
            "Boost your energy levels and vitality through natural methods and supplements.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Energy & Vitality Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 3,
        name: "Cognitive Function",
        step_2: {
          description:
            "Enhance your mental clarity and cognitive performance naturally.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Cognitive Function Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
  {
    id: 2,
    img: "/anxiety.png",
    alt: "Anxiety",
    title: "Anxiety",
    description:
      "Natural remedies and techniques to manage anxiety and promote mental calmness.",
    categories: [
      {
        id: 1,
        name: "Calming Herbs",
        step_2: {
          description:
            "Discover herbal remedies and natural techniques to calm anxiety and promote relaxation.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Calming Herbs Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "Mindfulness Tools",
        step_2: {
          description:
            "Learn mindfulness techniques and tools to manage anxiety through mental practices.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Mindfulness Tools Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
  {
    id: 3,
    img: "/allergies.png",
    alt: "Allergies",
    title: "Allergies",
    description:
      "Natural solutions to reduce allergy symptoms and boost immune system.",
    categories: [
      {
        id: 1,
        name: "Immune Support",
        step_2: {
          description:
            "Strengthen your immune system to better handle allergies and reduce symptoms.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Immune Support Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "Symptom Relief",
        step_2: {
          description:
            "Find natural ways to relieve allergy symptoms and improve your daily comfort.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Symptom Relief Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
  {
    id: 4,
    img: "/sleep-2.png",
    alt: "Sleep",
    title: "Sleep",
    description:
      "Tell us what's troubling you most with your sleep. Choose from issues like trouble falling asleep, staying asleep, waking up at night, or poor sleep quality and get personalized natural solutions instantly.",
    categories: [
      {
        id: 1,
        name: "Time it takes me to fall a sleep",
        step_2: {
          description:
            "Learn natural methods to help you fall asleep faster and more easily.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Sleep Onset Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "The amount of sleep I get",
        step_2: {
          description:
            "Discover ways to increase your total sleep duration and improve sleep quality.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Sleep Duration Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 3,
        name: "Quality of my sleep",
        step_2: {
          description:
            "Improve the quality and restfulness of your sleep through natural methods.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Sleep Quality Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 4,
        name: "Staying asleep/waking up in the middle of the night",
        step_2: {
          description:
            "Learn techniques to stay asleep throughout the night and avoid waking up prematurely.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Sleep Maintenance Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 5,
        name: "Going back to sleep once I wake up prematurely",
        step_2: {
          description:
            "Find natural ways to return to sleep quickly when you wake up in the middle of the night.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Return to Sleep Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
  {
    id: 5,
    img: "/pcos.png",
    alt: "PCOS",
    title: "PCOS",
    description:
      "Hormone-balancing solutions for Polycystic Ovary Syndrome management.",
    categories: [
      {
        id: 1,
        name: "Hormone Balance",
        step_2: {
          description:
            "Balance your hormones naturally to manage PCOS symptoms and improve overall health.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Hormone Balance Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "Blood Sugar Support",
        step_2: {
          description:
            "Support healthy blood sugar levels to manage PCOS and improve metabolic health.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Blood Sugar Support Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
  {
    id: 6,
    img: "/inflammation.png",
    alt: "Inflammation",
    title: "Inflammation",
    description:
      "Anti-inflammatory solutions to reduce chronic inflammation naturally.",
    categories: [
      {
        id: 1,
        name: "Anti-Inflammatory Herbs",
        step_2: {
          description:
            "Discover powerful herbs and natural remedies to reduce inflammation throughout your body.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Anti-Inflammatory Herbs Video",
            width: 550,
            height: 320,
          },
        },
      },
      {
        id: 2,
        name: "Omega Supplements",
        step_2: {
          description:
            "Learn how omega fatty acids and supplements can help reduce inflammation naturally.",
          options: [
            {
              id: 1,
              img: "/natural_treatments.png",
              title: "Natural Treatments",
            },
            {
              id: 2,
              img: "/supplements.png",
              title: "Supplements",
            },
            {
              id: 3,
              img: "/pressure_points.png",
              title: "Pressure Points",
            },
            {
              id: 4,
              img: "/deficiencies.png",
              title: "Possible Deficiencies",
            },
          ],
          video: {
            img: "/video_img.png",
            alt: "Omega Supplements Video",
            width: 550,
            height: 320,
          },
        },
      },
    ],
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedStep2Option, setSelectedStep2Option] = useState<number | null>(
    null
  );

  const handleServiceClick = (serviceId: number) => {
    setActiveService(serviceId);
    setSelectedCategory(null); // Reset selected category when service changes
    setCurrentStep(1); // Reset to step 1 when service changes
    setSelectedStep2Option(null); // Reset selected step 2 option when service changes
  };

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleCategoryClick = (categoryId: number) => {
    setSelectedCategory(categoryId);
    setSelectedStep2Option(null); // Reset selected step 2 option when category changes
  };

  const handleStep2OptionClick = (optionId: number) => {
    setSelectedStep2Option(optionId);
  };

  const activeServiceData = services.find(
    (service) => service.id === activeService
  );

  return (
    <div>
      <div className="flex flex-col items-center justify-center text-center mb-10">
        <h2 className="">What Do You Want to Improve Today?</h2>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
        <div className="flex items-start justify-center">
          <div className="improve_nav lg:w-[568px] w-full">
            <h3>Select your condition</h3>
            <p>Which of the following are you having trouble with</p>
            <ul className="mt-5">
              {services.map((service) => (
                <li
                  key={service.id}
                  className={`flex items-center cursor-pointer ${
                    activeService === service.id ? "active" : ""
                  }`}
                  onClick={() => handleServiceClick(service.id)}
                >
                  <Image
                    src={service.img}
                    alt={service.alt}
                    width={60}
                    height={60}
                  />
                  <p className="ml-2 text-[18px]">
                    {service.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          {activeServiceData && (
            <div className="tab-1 py-4 px-5">
              <div className="flex items-center">
                <Image
                  src={activeServiceData?.img || "/longevity.png"}
                  alt={activeServiceData?.alt || "sleep"}
                  width={50}
                  height={50}
                />
                <h3 className="ml-3">{activeServiceData?.title || "Sleep"}</h3>
              </div>

              {currentStep === 1 && (
                <div className="step_1">
                  <p className="mt-3 mb-8">
                    {activeServiceData?.description ||
                      "Tell us what's troubling you most with your sleep. Choose from issues like trouble falling asleep, staying asleep, waking up at night, or poor sleep quality and get personalized natural solutions instantly."}
                  </p>
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-3">
                    {activeServiceData?.categories.map((category) => (
                      <div
                        key={category.id}
                        className={`condition_option flex cursor-pointer ${
                          selectedCategory === category.id ? "active" : ""
                        }`}
                        onClick={() => handleCategoryClick(category.id)}
                      >
                        {category.name}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`btn_primary ${
                      !selectedCategory ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    onClick={handleNextStep}
                    disabled={!selectedCategory}
                  >
                    Continue
                  </button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="step_2 w-[550px]">
                  <p className="mt-3 mb-8">
                    {activeServiceData?.categories.find(
                      (category) => category.id === selectedCategory
                    )?.step_2?.description ||
                      "What should I know and can I do naturally?"}
                  </p>
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-3">
                    {activeServiceData?.categories
                      .find((category) => category.id === selectedCategory)
                      ?.step_2?.options.map((option) => (
                        <div
                          key={option.id}
                          className={`condition_option flex flex-col items-center cursor-pointer ${
                            selectedStep2Option === option.id ? "active2" : ""
                          }`}
                          onClick={() => handleStep2OptionClick(option.id)}
                        >
                          <Image
                            src={option.img}
                            alt={option.title}
                            width={50}
                            height={50}
                            className="mb-2"
                          />
                          <p>{option.title}</p>
                        </div>
                      ))}
                  </div>

                  <div className="mt-5">
                    <Image
                      src={
                        activeServiceData?.categories.find(
                          (category) => category.id === selectedCategory
                        )?.step_2?.video?.img || "/video_img.png"
                      }
                      alt={
                        activeServiceData?.categories.find(
                          (category) => category.id === selectedCategory
                        )?.step_2?.video?.alt || "Video"
                      }
                      width={
                        activeServiceData?.categories.find(
                          (category) => category.id === selectedCategory
                        )?.step_2?.video?.width || 550
                      }
                      height={
                        activeServiceData?.categories.find(
                          (category) => category.id === selectedCategory
                        )?.step_2?.video?.height || 320
                      }
                    />
                  </div>

                  <button
                    type="button"
                    className={`btn_primary ${
                      !selectedStep2Option
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    onClick={handleNextStep}
                    disabled={!selectedStep2Option}
                  >
                    Continue
                  </button>
                </div>
              )}

              {currentStep === 3 && (
                <div className="step_3">
                  <div className="grid grid-cols-3 gap-3 mt-5">
                    {[...Array(6)].map((_, index) => (
                      <div key={index} className="product_box">
                        <Image
                          src={"/amazon.png"}
                          alt={"product_1"}
                          width={79}
                          height={13}
                          className="absolute top-5 left-0"
                        />

                        <Image
                          src={"/pro_tag.png"}
                          alt={"product_1"}
                          width={61}
                          height={15}
                          className="absolute top-3 right-3"
                        />

                        <Image
                          src={"/product_1.png"}
                          alt={"product_1"}
                          width={67}
                          height={113}
                          className="mb-2"
                        />

                        <p>
                          Source Naturals ArcticPure Ultra Potency Omega-3 Fish
                          Oil
                        </p>
                        <Image
                          src={"/rating_starts.svg"}
                          alt={"rating_stars"}
                          width={70}
                          height={12}
                          className="my-1"
                        />
                        <p>Estimated: $6.98</p>
                        <a href="javascript:void(0)" className="btn_buy">
                          Buy
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* <button type="button" className="btn_primary">
                    Continue
                  </button> */}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
