import Image from "next/image";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="grid items-center bg-hero tablet:min-h-0 tablet:grid-cols-[44%_56%] wide:min-h-[420px] wide:grid-cols-[40%_60%]">
      <div className="min-w-0 px-5 pt-7 pb-[34px] tablet:px-[18px] tablet:py-[30px] tablet:pl-[30px] wide:p-[8%_5%_8%_19%]">
        <h1 id="hero-heading" className="m-0 mb-5 text-[clamp(32px,5vw,72px)] leading-[1.04] font-medium tracking-[-0.045em] tablet:mb-8 tablet:text-[clamp(32px,5vw,56px)] wide:text-[clamp(32px,5vw,72px)]">
          <span className="sr-only">NOUNI baby rompers and basics — </span>
          A little more
          <br />
          than basic.
        </h1>
        <a
          href="#collection"
          className="inline-block max-w-full border border-current px-[22px] py-[14px] text-xs tracking-[0.04em] text-inherit no-underline hover:underline"
        >
          {"SHOP NEW IN\u3000→"}
        </a>
      </div>
      <Image
        src="/images/hero.jpg"
        alt="Baby wearing the red and white NOUNI romper"
        width={614}
        height={614}
        priority
        sizes="(max-width: 700px) 100vw, 60vw"
        className="order-first block aspect-[4/5] h-auto w-full object-cover object-[center_45%] tablet:order-none tablet:aspect-auto tablet:h-[clamp(360px,60vw,600px)] wide:h-[clamp(420px,49vw,760px)]"
      />
    </section>
  );
}
