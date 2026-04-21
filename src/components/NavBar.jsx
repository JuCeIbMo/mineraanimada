const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full md:w-auto md:p-9 p-3">
      <div className="mx-auto md:mx-0 flex w-full md:w-auto max-w-[20rem] items-center justify-center gap-3 rounded-full border border-[#5231221a] bg-[#faeadee6] px-4 py-3 backdrop-blur-md shadow-[0_10px_30px_rgba(82,49,34,0.08)]">
        <img src="/images/nav-logo.svg" alt="SO'C" className="md:w-16 w-10 flex-none" />
        <div className="leading-none text-left">
          <p className="text-[#523122] md:text-sm text-[10px] font-paragraph uppercase tracking-[0.24em]">
            SO'C
          </p>
          <p className="mt-1 text-[#523122] md:text-lg text-sm font-bold uppercase tracking-[0.06em]">
            Salinas O'Connor
          </p>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
