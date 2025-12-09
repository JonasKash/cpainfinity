import logoImage from "@/assets/logo-infinitycpa.png";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <img 
        src={logoImage} 
        alt="Método INFINITY CPA" 
        className="h-14 md:h-20 w-auto"
      />
      <div className="flex flex-col">
        <span className="text-xs md:text-sm text-muted-foreground tracking-widest uppercase">Método</span>
        <span className="text-lg md:text-2xl font-extrabold text-foreground tracking-tight leading-tight">
          INFINITY<span className="text-primary">CPA</span>
        </span>
      </div>
    </div>
  );
};

export default Logo;