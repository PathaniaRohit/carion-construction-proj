import Image, { getImageProps } from "next/image";

type Props = {
  src: string;
  /** Image below lg breakpoint */
  mobileSrc?: string;
  alt?: string;
  priority?: boolean;
  quality?: number;
  className?: string;
};

export default function HeroImage({ src, mobileSrc, alt = "", priority, quality, className = "" }: Props) {
  const common = { alt, fill: true, sizes: "100vw", priority, quality, className: `object-cover ${className}` };
  if (!mobileSrc) return <Image src={src} {...common} alt={alt} />;

  const { srcSet: mobile } = getImageProps({ ...common, src: mobileSrc }).props;
  const { props } = getImageProps({ ...common, src });
  return (
    <picture>
      <source media="(max-width: 1023px)" srcSet={mobile} />
      <img {...props} alt={alt} />
    </picture>
  );
}
