import React from "react";
import { CaseStudiesItems } from "./CaseStudiesItems";
import Button from "../../ReusableComponents/Button";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";
import SectionHeading from "../../ReusableComponents/SectionHeading";

const HomeCaseStudies = () => {
  const { t } = useLanguage();
  const content = t.caseStudiesItems;
  return (
    <section
      id="CaseStudiesIntro"
      className="w-full bg-(--color-bg-warm2) overflow-hidden"
    >
      <div className="max-w-7xl mx-auto py-12 sm:py-10 px-6">
        <SectionHeading className="mb-5">
          {content.sectionTitle}
        </SectionHeading>

        <div className="container mx-auto">
          <div className="grid gap-5 sm:gap-8 md:grid-cols-1 xl:grid-cols-3">
            {CaseStudiesItems.map((item) => {
              const translated = t.caseStudiesItems[item.id]
              return (
              
              <Link
                key={item.id}
                to={item.link}
                className="group bg-transparent flex flex-col w-full max-w-170 lg:h-100 xl:max-w-90 rounded-3xl justify-self-center hover:-translate-y-2 hover:scale-[1.02]"
              >
                {/* image + optional badge */}
                <div className="relative w-full h-100 rounded-3xl overflow-hidden shadow-lg transform-gpu transition duration-500 ease-out group-hover:shadow-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-110"
                  />

                  {/* gradient overlay */}
                  {/* <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent transition duration-500 ease-out group-hover:from-black/95 group-hover:via-black/45"></div> */}
                  <div className="absolute inset-0 bg-white/0 transition duration-500 ease-out group-hover:bg-white/5"></div>

                  {/* content */}
                  <div className="absolute bottom-0 p-5 text-white flex flex-col gap-3 transition duration-500 ease-out group-hover:-translate-y-2">
                    <h3 className="text-xl font-semibold">{translated.title}</h3>

                    <p className="text-sm text-gray-200">
                      {translated.intro}
                    </p>

                    <div className="flex gap-2 text-xs">
                      <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm transition duration-500 ease-out group-hover:bg-white/30">
                        {translated.type}
                      </span>
                      <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm transition duration-500 ease-out group-hover:bg-white/30">
                        {translated.beds}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )})}
          </div>
        </div>
        <div className="mt-11 pb-4 items-center text-center">
          <Button title={content.button} link="/case-studies" />
        </div>
      </div>
    </section>
  );
};

export default HomeCaseStudies;
