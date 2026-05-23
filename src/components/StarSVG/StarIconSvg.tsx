type StarIconProps = {
  filled?: boolean;
  className?: string;
};

function StarIcon({ filled = false, className = "" }: StarIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={filled ? "#F9C758" : "#0000000F"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 20l1.2-6.5L2.5 8.9l6.6-.9L12 2z" />
    </svg>
  );
}

export default StarIcon;
