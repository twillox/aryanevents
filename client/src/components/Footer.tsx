export function Footer() {
  return (
    <footer className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div>
            <h3 className="font-display text-2xl mb-6">Aaryan</h3>
            <p className="text-white/60 font-light max-w-xs">
              Designing emotion through space. Creating moments that transcend the ordinary.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4 text-white/80">Social</h4>
            <ul className="space-y-2 text-white/60 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4 text-white/80">Contact</h4>
            <ul className="space-y-2 text-white/60 font-light">
              <li>hello@aaryanevents.com</li>
              <li>+1 (555) 000-0000</li>
              <li>Milan, Italy</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-4 text-white/80">Legal</h4>
            <ul className="space-y-2 text-white/60 font-light">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Aaryan Events. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-display italic">Meticulously Crafted.</p>
        </div>
      </div>
    </footer>
  );
}
