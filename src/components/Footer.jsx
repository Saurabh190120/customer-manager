// Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-[#33695f] text-[#ffeaba] py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Customer Lending. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
