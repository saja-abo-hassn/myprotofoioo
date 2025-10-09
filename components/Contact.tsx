import React from 'react';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-4xl font-bold text-white mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#30a8f2]"></span>
  </h2>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle title="Contact Me" />
        <div className="max-w-3xl mx-auto text-center bg-[#161b22] p-8 sm:p-12 rounded-lg border border-[#21262d] shadow-2xl shadow-[#0d1117]/50">
          <h3 className="text-3xl font-bold text-white mb-4">Get In Touch</h3>
          <p className="text-[#8b949e] mb-10 max-w-xl mx-auto">
            I'm currently available for new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 mb-10 text-left">
            <div className="flex items-center gap-4">
                <i className="fas fa-envelope text-[#30a8f2] text-2xl w-8 text-center"></i>
                <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <a href="mailto:izzedeenalfarra123@gmail.com" className="text-[#8b949e] hover:text-[#30a8f2] transition-colors">izzedeenalfarra123@gmail.com</a>
                </div>
            </div>
             <div className="flex items-center gap-4">
                <i className="fas fa-phone text-[#30a8f2] text-2xl w-8 text-center"></i>
                <div>
                    <h4 className="font-semibold text-white">Phone</h4>
                    <p className="text-[#8b949e]">+20 1018055912</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <i className="fas fa-map-marker-alt text-[#30a8f2] text-2xl w-8 text-center"></i>
                <div>
                    <h4 className="font-semibold text-white">Location</h4>
                    <p className="text-[#8b949e]">Cairo, Egypt</p>
                </div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-white mt-12 mb-4">Follow Me</h3>
          <div className="flex justify-center gap-6 mb-10">
            <a href="https://github.com/z4dev" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-[#8b949e] hover:text-[#30a8f2] text-2xl transition-transform transform hover:scale-125"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/z4dev" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-[#8b949e] hover:text-[#30a8f2] text-2xl transition-transform transform hover:scale-125"><i className="fab fa-linkedin"></i></a>
            <a href="https://discordapp.com/users/993778906010226749" target="_blank" rel="noopener noreferrer" aria-label="Discord Profile" className="text-[#8b949e] hover:text-[#30a8f2] text-2xl transition-transform transform hover:scale-125"><i className="fab fa-discord"></i></a>
            <a href="https://www.instagram.com/z4dev" target="_blank" rel="noopener noreferrer" aria-label="Instagram Profile" className="text-[#8b949e] hover:text-[#30a8f2] text-2xl transition-transform transform hover:scale-125"><i className="fab fa-instagram"></i></a>
          </div>
          
          <a href="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#30a8f2] text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105">
            View My CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
