import Image, { getImageProps, type StaticImageData } from "next/image";

interface Props {
  src: StaticImageData;
  alt: string;
  /** Ancho que ocupa, para que el navegador no descargue de más. */
  sizes: string;
  /** Captura de la app en un móvil: se usa en pantallas estrechas, donde la de escritorio no se leería. */
  mobile?: StaticImageData;
  eager?: boolean;
  className?: string;
}

/** Una captura real de la app. */
export function Shot({ src, alt, sizes, mobile, eager = false, className = "" }: Props) {
  const common = { alt, sizes, quality: 90, loading: eager ? ("eager" as const) : ("lazy" as const) };
  const image = `h-auto w-full ${className}`;

  if (!mobile) return <Image {...common} alt={alt} src={src} className={image} fetchPriority={eager ? "high" : "auto"} />;

  const { props: desktop } = getImageProps({ ...common, src });
  const { props: small } = getImageProps({ ...common, src: mobile });
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={desktop.srcSet} sizes={sizes} width={desktop.width} height={desktop.height} />
      <img {...small} alt={alt} className={image} />
    </picture>
  );
}
