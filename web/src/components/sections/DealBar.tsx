export default function DealBar() {
  return (
    <a className="k-deal" href="#pricing" data-deal-bar="" hidden>
      <span className="k-deal-dot" aria-hidden="true"></span>
      <span data-deal-text="">
        <span className="k-deal-more">
          Launch deal:{" "}
        </span>
        Lifetime at the launch price
      </span>
      <span className="k-deal-go">
        Claim →
      </span>
    </a>
  );
}
