import { BrandMark } from "@/components/brand-mark";

export function BrandObject() {
  return (
    <div className="brand-display">
      <div className="brand-identity">
        <div className="brand-logo-frame" aria-hidden="true">
          <BrandMark className="brand-hero-mark" />
        </div>
      </div>
    </div>
  );
}
