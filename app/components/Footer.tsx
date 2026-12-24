import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { email, name, socials } from "../data/profile";

export default function Footer() {
  return (
    <footer className="bg-[#27282c] border-t border-[#3c3d41] px-6 py-4 flex flex-wrap justify-between items-center gap-3">
      <span className="text-xs text-[#888] tracking-wide">
        © {new Date().getFullYear()} {name} &nbsp;·&nbsp;{" "}
        <a
          href={`mailto:${email}`}
          className="hover:text-[#e8e5de] transition-colors"
        >
          {email}
        </a>
      </span>

      <div className="flex items-center gap-4">
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888] hover:text-[#e8e5de] transition-colors"
          aria-label="LinkedIn"
        >
          <FontAwesomeIcon icon={faLinkedin} size="lg" />
        </a>
        <a
          href={socials.x}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888] hover:text-[#e8e5de] transition-colors"
          aria-label="X / Twitter"
        >
          <FontAwesomeIcon icon={faXTwitter} size="lg" />
        </a>
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#888] hover:text-[#e8e5de] transition-colors"
          aria-label="GitHub"
        >
          <FontAwesomeIcon icon={faGithub} size="lg" />
        </a>
      </div>
    </footer>
  );
}
