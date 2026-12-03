import { LuLoader } from "react-icons/lu";

const PageLoader = () => {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <LuLoader className="size-10 animate-spin" style={{ color: "var(--accent)" }} />
    </div>
  );
};

export default PageLoader;
