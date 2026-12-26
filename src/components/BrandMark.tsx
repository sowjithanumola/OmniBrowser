interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-7 h-7' }: BrandMarkProps) {
  return (
    <img
      src="/assets/aistudio/image_e82e210c.png"
      alt="Omni Browser logo"
      className={`${className} rounded-full object-cover shrink-0 bg-[#05080B]`}
      referrerPolicy="no-referrer"
    />
  );
}
