
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#161b22] border-t border-[#21262d] py-6">
      <div className="container mx-auto px-6 text-center text-[#8b949e]">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/z4dev" target="_blank" rel="noopener noreferrer" className="hover:text-[#30a8f2] text-xl transition-transform transform hover:scale-125"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/z4dev" target="_blank" rel="noopener noreferrer" className="hover:text-[#30a8f2] text-xl transition-transform transform hover:scale-125"><i className="fab fa-linkedin"></i></a>
          <a href="https://discordapp.com/users/993778906010226749" target="_blank" rel="noopener noreferrer" className="hover:text-[#30a8f2] text-xl transition-transform transform hover:scale-125"><i className="fab fa-discord"></i></a>
          <a href="https://www.instagram.com/z4dev" target="_blank" rel="noopener noreferrer" className="hover:text-[#30a8f2] text-xl transition-transform transform hover:scale-125"><i className="fab fa-instagram"></i></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Izzedeen Alfarra. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
