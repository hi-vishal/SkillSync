import Reveal from "@/components/reveal";

const AuthLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex justify-center items-start pt-36 pb-20 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full blur-3xl opacity-30 gradient-brand"
      />
      <Reveal className="relative z-10" y={20}>
        {children}
      </Reveal>
    </div>
  );
};

export default AuthLayout;
