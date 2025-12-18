import svgPaths from "./svg-mwwjnfzry1";
import clsx from "clsx";
import imgFrame5 from "figma:asset/04822762010ee650c3e58721eb0f8b1099d7dbfb.png";
import imgFrame6 from "figma:asset/b6fa179314c1861f5657aedcf9750ca394e95243.png";
import imgFrame7 from "figma:asset/2b56442d81ac9bc7bbcbc1294b6b89ef2453443c.png";
import imgRectangle1 from "figma:asset/a1f12733fee7b108433add9a6e6f848bace88fe5.png";
import imgRectangle2 from "figma:asset/bd6fca1ed3c4f09b6a9a14f7de48698d5d2bed8b.png";

type Wrapper3Props = {
  additionalClassNames?: string;
  onClick?: () => void;
};

function Wrapper3({ children, additionalClassNames = "", onClick }: React.PropsWithChildren<Wrapper3Props>) {
  return (
    <button 
      onClick={onClick}
      className={clsx("block h-[24px] relative shrink-0 transition-opacity hover:opacity-70", additionalClassNames)}
    >
      <p className="absolute font-['Inter',sans-serif] font-semibold inset-0 leading-[normal] not-italic text-[20px] text-black text-left text-nowrap">{children}</p>
    </button>
  );
}

type Wrapper2Props = {
  additionalClassNames?: string;
};

function Wrapper2({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper2Props>) {
  return (
    <div className={additionalClassNames}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        {children}
      </svg>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[320px] relative shrink-0 w-full max-w-[420px]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {children}
      </div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center p-[10px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Helper1() {
  return (
    <Wrapper>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[normal] not-italic relative shrink-0 text-black text-center w-full max-w-[294px]">
        <p className="font-['Inter',sans-serif] font-bold relative shrink-0 text-[20px] w-full">{"SERVICE"}</p>
        <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[16px] w-full">{`monday tuesday wendnesday thursday friday saturday sunday `}</p>
      </div>
    </Wrapper>
  );
}

function Image() {
  return (
    <Wrapper1>
      <div className="absolute bg-[#e1f35d] inset-0" />
      <img alt="" className="absolute max-w-none object-center object-cover size-full" src={imgFrame5} />
    </Wrapper1>
  );
}

function Helper() {
  return (
    <Wrapper>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center leading-[normal] not-italic relative shrink-0 text-black text-center w-full max-w-[294px]">
        <p className="font-['Inter',sans-serif] font-bold relative shrink-0 text-[20px] w-full">{"SERVICE"}</p>
        <p className="font-['Inter',sans-serif] font-normal relative shrink-0 text-[16px] w-full">{"monday tuesday wendnesday thursday friday saturday sunday do not to do you have to lose weight"}</p>
      </div>
    </Wrapper>
  );
}

type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[15px] items-center min-w-[360px] relative shrink-0 w-full", additionalClassNames)}>
      <p className="font-['Inter',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[40px] text-black text-center w-full">{text}</p>
      <Wrapper>
        <p className="font-['Inter',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-center w-full max-w-[889px]">{"monday tuesday wendnesday thursday friday saturday sunday"}</p>
      </Wrapper>
    </div>
  );
}

export default function Frame() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 100; // Approximate navigation height
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-white min-h-screen w-full">
      {/* Hero Section */}
      <div className="relative h-[478px] w-full overflow-hidden">
        <div className="absolute bg-[#d9d9d9] inset-0" />
        <div className="absolute inset-0">
          <img 
            alt="Hero background" 
            className="w-full h-auto min-h-[200%] object-cover object-center absolute top-[-84.59%]" 
            src={imgRectangle2} 
          />
        </div>
        
        {/* Navigation */}
        <div className="absolute top-[88px] left-0 right-0 px-[64px] z-10">
          <div className="max-w-[1300px] mx-auto flex items-center justify-between">
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-black">PIGMA</p>
            <div className="flex gap-[12px] items-center">
              <Wrapper3 additionalClassNames="w-[76px]" onClick={() => scrollToSection('about')}>{` ABOUT `}</Wrapper3>
              <Wrapper3 additionalClassNames="w-[116px]" onClick={() => scrollToSection('portfolio')}>PORTPOLIO</Wrapper3>
              <Wrapper3 additionalClassNames="w-[139px]" onClick={() => scrollToSection('contact')}>{` CONTACT ME`}</Wrapper3>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col gap-[96px] items-center justify-center w-full py-[96px] px-4">
        {/* ABOUT Section */}
        <div id="about" className="flex flex-col gap-[70px] items-center justify-center px-0 py-[100px] w-full max-w-[1309px]">
          <Text text="ABOUT" />
          <div className="flex gap-[33px] items-start justify-center w-full flex-wrap">
            <div className="flex flex-col gap-[18px] items-center min-w-[360px] flex-1">
              <div className="bg-[#e0fa1a] flex items-center justify-center px-[60px] py-[57px] rounded-[80px] size-[160px]">
                <div className="relative shrink-0 size-[40px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                    <g id="noto-v1:warning">
                      <path d={svgPaths.pf7c0940} fill="#FCC21B" />
                      <g>
                        <path d={svgPaths.p1fd60d00} fill="#2F2F2F" />
                        <path d={svgPaths.p21d1ad80} fill="#2F2F2F" />
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
              <Helper />
            </div>
            <div className="flex flex-col gap-[18px] items-center min-w-[360px] flex-1">
              <div className="bg-[#e0fa1a] flex items-center justify-center px-[60px] py-[57px] rounded-[80px] size-[160px]">
                <div className="overflow-clip relative shrink-0 size-[30px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                    <g>
                      <path d={svgPaths.pef7c380} fill="#25B7D3" />
                      <path d={svgPaths.p1d3e3a00} fill="#3E3E3F" />
                      <path d={svgPaths.p119a7800} fill="#E2E4E5" />
                      <path d={svgPaths.pc3e2800} fill="white" />
                      <path d={svgPaths.p31648e00} fill="#DF2C2C" />
                      <path d={svgPaths.p3f57c700} fill="#5B5C5F" />
                    </g>
                  </svg>
                </div>
              </div>
              <Helper />
            </div>
            <div className="flex flex-col gap-[18px] items-center min-w-[360px] flex-1">
              <div className="bg-[#e0fa1a] flex items-center justify-center px-[60px] py-[57px] rounded-[80px] size-[160px]">
                <div className="relative shrink-0 size-[30px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                    <g id="openmoji:stop-sign">
                      <g>
                        <path d={svgPaths.p23fb4900} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.5" />
                        <path d={svgPaths.p1854700} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.5" />
                      </g>
                      <path d={svgPaths.p282b3280} fill="#D22F27" />
                      <path d={svgPaths.p23fb4900} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.5" />
                      <path d={svgPaths.p1854700} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.5" />
                      <path d={svgPaths.p282b3280} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="0.5" />
                    </g>
                  </svg>
                </div>
              </div>
              <Helper />
            </div>
          </div>
        </div>
        
        {/* PORTFOLIO Section */}
        <div id="portfolio" className="bg-[#e9e1e1] w-full rounded-lg py-[70px] px-4">
          <div className="flex flex-col gap-[70px] items-center justify-center w-full max-w-[1500px] mx-auto">
            <Text text="PORTPOLIO" />
            <div className="flex flex-wrap gap-[62px_33px] items-center justify-center w-full max-w-[1331px]">
              <div className="flex flex-col gap-[18px] items-center min-w-[360px]">
                <Image />
                <Helper1 />
              </div>
              <div className="flex flex-col gap-[18px] items-center min-w-[360px]">
                <Wrapper1>
                  <div className="absolute bg-[#e1f35d] inset-0" />
                  <img alt="" className="absolute max-w-none object-center object-cover size-full" src={imgFrame6} />
                </Wrapper1>
                <Helper1 />
              </div>
              <div className="flex flex-col gap-[18px] items-center min-w-[360px]">
                <Wrapper1>
                  <div className="absolute bg-[#e1f35d] inset-0" />
                  <img alt="" className="absolute max-w-none object-center object-cover size-full" src={imgFrame7} />
                </Wrapper1>
                <Helper1 />
              </div>
              <div className="flex flex-col gap-[18px] items-center min-w-[360px]">
                <Image />
                <Helper1 />
              </div>
              <div className="flex flex-col gap-[18px] items-center min-w-[360px]">
                <Image />
                <Helper1 />
              </div>
            </div>
          </div>
        </div>
        
        {/* CONTACT US Section */}
        <div id="contact" className="bg-[#515151] w-full rounded-lg py-[48px]">
          <div className="flex flex-col gap-[111px] items-center px-4 md:px-[165px] w-full">
            <div className="w-full text-center">
              <p className="font-['Inter',sans-serif] font-bold text-[40px] text-white mb-4">CONTACT US</p>
              <p className="font-['Inter',sans-serif] font-normal text-[20px] text-white max-w-[889px] mx-auto">monday tuesday wendnesday thursday friday saturday sunday</p>
            </div>
            <div className="w-full max-w-[1139px] h-[487px] overflow-hidden rounded-lg">
              <img alt="Map location" className="object-cover size-full" src={imgRectangle1} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
