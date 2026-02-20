export function Footer() {
  return (
    <footer className="py-12 bg-dark-tertiary border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-bold text-white mb-2">
              Athlete<span className="text-neon-green">AI</span>
            </div>
            <p className="text-slate-400 text-sm">
              AI-Powered Mobile Platform for Scalable Sports Talent Identification.
              Smart India Hackathon Project.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="#tech" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Technology
                </a>
              </li>
              <li>
                <a href="#team" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Team
                </a>
              </li>
              <li>
                <a href="#demo" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Demo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Terms
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-neon-green transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Smart India Hackathon</h4>
            <p className="text-slate-400 text-sm">
              A Government of India initiative to promote innovation and problem-solving.
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 AthleteAI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-neon-green text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-neon-green text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
