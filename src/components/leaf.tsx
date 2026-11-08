export default function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 130"
      fill="none"
      aria-hidden="true">
      <path
        d="M49 125C53 79 57 41 82 7"
        stroke="currentColor"
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4].map((index) => (
        <g
          key={index}
          transform={`translate(${index * 5},${-index * 20})`}>
          <path
            d="M51 111C21 110 12 88 12 80c23 0 38 12 39 31Z"
            fill="currentColor"
          />
          <path
            d="M53 106c26-2 37-20 38-31-24 1-36 16-38 31Z"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  );
}
