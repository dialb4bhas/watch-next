import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">WatchNext</h3>
            <p className="text-muted-text text-sm">
              Your personal Indian content finder
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-text">
              <li><Link to="/for-you" className="hover:text-white">For Users</Link></li>
              <li><Link to="/for-otts" className="hover:text-white">For OTTs</Link></li>
              <li><Link to="/swipe" className="hover:text-white">Swipe Feed</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-text">
              <li><Link to="/" className="hover:text-white">About</Link></li>
              <li><Link to="/" className="hover:text-white">Blog</Link></li>
              <li><Link to="/" className="hover:text-white">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-text">
              <li><Link to="/" className="hover:text-white">Privacy</Link></li>
              <li><Link to="/" className="hover:text-white">Terms</Link></li>
              <li><Link to="/" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm text-muted-text pt-8 border-t border-white/10">
          © 2025 WatchNext. Built with ❤️ for Indian cinema lovers.
        </div>
      </div>
    </footer>
  );
}
