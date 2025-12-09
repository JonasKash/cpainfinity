const MarqueeBanner = () => {
  const text = "CPAINFINITY";
  const repeatedText = Array(20).fill(text).join(" -");

  return (
    <div className="bg-primary py-1.5 overflow-hidden whitespace-nowrap">
      <div className="animate-marquee inline-block">
        <span className="text-primary-foreground font-bold text-lg tracking-wider">
          {repeatedText} -
        </span>
      </div>
    </div>
  );
};

export default MarqueeBanner;
