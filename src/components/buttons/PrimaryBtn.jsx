export const PrimaryBtn = ({ href, children }) => {
  return (
    <a
      href={href}
      className="inline-block rounded-xl border-2 border-[#A8DADC] bg-transparent px-8 py-3 text-base font-semibold tracking-wide !text-[#A8DADC] shadow-sm transition-colors duration-200 ease-in-out hover:bg-[#A8DADC] hover:!text-[#0A192F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8DADC]"
    >
      {children}
    </a>
  );
};