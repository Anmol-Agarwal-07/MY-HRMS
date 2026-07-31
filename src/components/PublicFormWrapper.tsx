import type { ComponentType } from "react";
import { FlyingPlane, SpiceJetLogo, bgImage } from "@/assets";

interface PublicFormWrapper {
  heading: string;
  subHeading: string;
  FormComponent: ComponentType;
}

const PublicFormWrapper = ({
  heading,
  subHeading,
  FormComponent,
}: PublicFormWrapper) => {
  return (
    <div
      className="
        h-screen w-screen
        overflow-hidden
        bg-no-repeat bg-cover
        flex items-center
        justify-center lg:justify-end
        p-4 sm:p-8 lg:pr-10
      "
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div
        className="
          bg-white/90
          rounded-2xl shadow-2xl
          flex flex-col relative
          w-102.5
          max-h-[90vh]
          overflow-hidden
        "
      >
        <div className="relative px-6 pt-6 pb-4 sm:px-8 z-10">
          <div className="flex justify-center">
            <SpiceJetLogo width="170" />
          </div>
          <div className="absolute right-0 top-20 pointer-events-none">
            <FlyingPlane width="180" height="50" />
          </div>
        </div>
        <div className="flex overflow-y-auto px-6 mt-6 pb-4 flex-col">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">
            {heading}
          </h2>
          <p className="text-sm mt-1 text-center">{subHeading}</p>
          <div className="mt-4 py-3 px-5">
            <FormComponent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicFormWrapper;
