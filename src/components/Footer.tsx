import { ImageIcon, GitBranch, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="
        backdrop-blur-md
        bg-white/60 dark:bg-gray-900/50
        border-t border-white/40 dark:border-white/10
        shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.3)]
        mt-auto px-6 py-4
        transition-colors duration-300
      "
    >
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <div className="w-5 h-5 rounded-md bg-blue-500/80 flex items-center justify-center">
            <ImageIcon className="w-3 h-3 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Optimización de Imágenes · M9 DAW
          </span>
        </div>

        {/* Center — copyright */}
        <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
          Hecho con <Heart className="w-3 h-3 text-red-400 inline" strokeWidth={2.5} fill="currentColor" />
          &copy; {new Date().getFullYear()}
        </p>

        {/* Right — link */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          <GitBranch className="w-3.5 h-3.5" strokeWidth={2} />
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
