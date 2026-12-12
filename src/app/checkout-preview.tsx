import Image from "next/image";

export default function CheckoutPreview() {
  return (
    <figure className="preview">
      <div className="preview-screen">
        <Image
          src="/images/checkout.png"
          width={2880}
          height={1440}
          alt="Checkout screen with an estimated cart total of $74 and a Place order button."
          priority
          unoptimized
        />
      </div>
      <figcaption>
        <span>Checkout with a fictional shopping cart.</span>
        <a href="/images/checkout.png">Open full image</a>
      </figcaption>
    </figure>
  );
}
