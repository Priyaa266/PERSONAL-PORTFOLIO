
import { Heart, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <p>
        © 2026 Priyadharshini. Built with
        <Heart size={15} className="heart-icon" />
        using React.
      </p>

      <a href="#home" className="back-to-top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}

export default Footer;
