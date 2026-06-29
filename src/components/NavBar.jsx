import React from "react";

const NavBar = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-0 left-0 z-50 md:p-9 p-3">
      <img
        src="/images/66bf546a161d4e2f1e4e06d1_SPYLT_Primary-logo_Black.svg.png"
        alt="nav-logo"
        onClick={scrollToTop}
        className="md:w-24 w-20 cursor-pointer hover:scale-110 transition-all duration-500"
      />
    </nav>
  );
};

export default NavBar;