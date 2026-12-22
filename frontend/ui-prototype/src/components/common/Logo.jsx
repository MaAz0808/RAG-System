
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center
                      rounded-xl bg-indigo-600 text-white">
        <BookOpen size={23} />
      </div>

      <span className="text-xl font-bold text-white">
        Intelli<span className="text-indigo-400">Study</span>
      </span>
    </Link>
  );
}
