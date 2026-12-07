import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "./SectionHeading";

const CoachingServiceCard = () => {
  const { t } = useLanguage();
  const content = t.coachingPage.bookFreeCallSection;

  return (
    
    <section
      id="free-call"
      className="w-full bg-(--color-bg-gray) overflow-hidden"
    >
      <div className="max-w-7xl mx-auto py-12 sm:py-12 px-4 sm:px-6 lg:px-12">
        <SectionHeading>
          {content.title}
        </SectionHeading>

        <div className="px-5">
          <p className="text-base sm:text-xl my-5 text-gray-900">
            {content.paragraphOne}
          </p>

          <p className="text-base sm:text-xl my-5 text-gray-900">
            {content.paragraphTwo}
          </p>

          <p className="text-base sm:text-xl my-5 text-gray-900">
            {content.paragraphThree}
          </p>

          <p className="text-base sm:text-xl my-5 text-gray-900">
            {content.paragraphFour}
          </p>

          <p className="text-base sm:text-xl my-5 text-gray-900 mb-10">
            {content.paragraphFive}
          </p>

          <div className="mt-auto mx-auto">
            <a
              href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3VUVI7gY4gj6XKTDQAZpTHjVGAurynnmuIEAPN_xwhdFP4cXyAfPxVPOPpEVVe45cvCKDrRPfP"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-(--color-button-primary) text-(--color-text-white) px-8 py-4 rounded-xl hover:bg-(--color-button-primary-hover) transition-colors duration-300"
            >
              {content.button}
            </a>
          </div>
        </div>

        {/* ✓ Strategy & Criteria Definition
✓ Viewings Organisation
✓ Guided Viewing Day
✓ Independent Viewings
✓ Negotiation & Deal Support */}
      </div>
    </section>
  );
};

export default CoachingServiceCard;
