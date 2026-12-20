export default function Logo() {
  return (
    <picture className="block shrink-0">
      <source srcSet="/images/apex-logo.webp" type="image/webp" />
      <img
        src="/images/apex-logo.png"
        alt="Apex Duct Cleaning"
        width={500}
        height={500}
        className="h-14 w-14 object-contain sm:h-16 sm:w-16"
        decoding="async"
      />
    </picture>
  );
}
