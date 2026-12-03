const Loader = () => {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[150px]">
      <div className="relative flex items-center justify-center">
        <div
          className="w-12 h-12 rounded-full animate-spin"
          style={{
            border: "3px solid var(--accent-dim)",
            borderTopColor: "var(--accent)",
          }}
        />
        <div
          className="absolute w-7 h-7 rounded-full animate-spin"
          style={{
            border: "2.5px solid transparent",
            borderBottomColor: "var(--secondary-accent)",
            animationDirection: "reverse",
            animationDuration: "1.2s",
          }}
        />
      </div>
    </div>
  );
};

export default Loader;
