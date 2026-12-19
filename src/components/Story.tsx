import Image from "next/image";

export default function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="grid items-center bg-story tablet:grid-cols-[58%_42%]"
    >
      <Image
        src="/images/story-detail.jpg"
        alt="NOUNI fabric and label detail"
        width={597}
        height={269}
        sizes="(max-width: 700px) 100vw, 58vw"
        className="block aspect-[4/3] w-full object-cover tablet:aspect-auto tablet:h-auto"
      />
      <div className="p-[30px] tablet:p-[8%] wide:p-[12%]">
        <h2 id="story-heading" className="m-0 mb-[15px] text-left text-[clamp(28px,4vw,48px)] font-normal tracking-[-0.035em]">
          Details
          <br />
          matter.
        </h2>
        <p className="m-0 mb-6 leading-normal tablet:mb-8">
          Thoughtfully designed basics
          <br />
          for little ones.
        </p>
        <a
          href="#story"
          className="inline-block max-w-full border border-current px-[22px] py-[14px] text-xs tracking-[0.04em] text-inherit no-underline hover:underline"
        >
          {"OUR STORY\u3000→"}
        </a>
      </div>
    </section>
  );
}
