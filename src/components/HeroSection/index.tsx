import { palettes } from "@/utils/palettes";

type props = {
  palette: string;
};

export function HeroSection({ palette }: props) {
  const selectedpalette = palettes.find((t) => t.id === palette);
  return (
    <section className="flex flex-col items-center justify-center mt-20 ">
      <h1 className="font-black font-Inter text-5xl text-center w-3/6">
        <span
          className={`bg-gradient-to-r ${selectedpalette?.gradientFrom} ${selectedpalette?.gradientTo} bg-clip-text text-transparent`}
        >
          Land your dream job
        </span>{" "}
         with a perfect tailored CV.
      </h1>
      <h3 className="font-medium font-Inter text-xl w-2/6 text-gray-600 my-5 text-center">
        Upload your CV and paste a job link. Our AI will tailor your CV for the role.
      </h3>
    </section>
  );
}
