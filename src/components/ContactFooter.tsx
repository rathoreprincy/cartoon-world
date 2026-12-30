import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send, Youtube, Globe, Heart } from 'lucide-react';
import { CARTOONS } from '../data/cartoons';
import { CartoonLogo } from './Navbar';
import { soundEngine } from '../utils/soundEngine';

export function ContactAndFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [favorite, setFavorite] = useState('Doraemon');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a short message before sending.');
      return;
    }

    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Contact Us Section */}
      <section id="contact" className="relative z-10 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-white dark:bg-[#152142] border border-[#DCE9FA] dark:border-[#263864] p-6 sm:p-10 lg:p-12 toon-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0284C7] dark:text-[#7DD3FC] mb-2">
                <Mail className="w-4 h-4" />
                <span>Say Hello</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#182542] dark:text-[#F8FAFF] tracking-tight">
                Contact Us
              </h2>
              <p className="mt-3 text-[15px] font-semibold text-[#4E648E] dark:text-[#B9C9F0] leading-relaxed">
                Have a favorite cartoon you want us to add next, or a fun idea for a new mini-game? Drop us a cheerful note!
              </p>
              <div className="mt-6 space-y-2 text-sm font-bold text-[#3C517A] dark:text-[#C5D3F5]">
                <p>Email: hello@cartoonworld.kids</p>
                <p>Family-friendly curated cartoon hub</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-3xl bg-[#ECFDF5] dark:bg-[#133329] border border-[#A7F3D0] dark:border-[#1E5945] p-8 text-center">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-[#059669] dark:text-[#6EE7B7] mb-3" />
                  <h3 className="font-display font-bold text-2xl text-[#065F46] dark:text-[#D1FAE5]">
                    Yay! Message Sent!
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#047857] dark:text-[#A7F3D0]">
                    Thanks for writing to Cartoon World. Keep smiling and enjoy your favorite shows!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSubmitted(false);
                    }}
                    className="mt-5 px-6 py-2.5 rounded-2xl bg-[#059669] text-white font-display font-semibold text-sm toon-btn-press cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cw-name" className="block text-sm font-bold text-[#2B3F66] dark:text-[#D5E1FF] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="cw-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav or Mia"
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F4F8FF] dark:bg-[#0E1730] border border-[#DCE9FA] dark:border-[#263864] text-[#182542] dark:text-[#F1F5FF] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cw-email" className="block text-sm font-bold text-[#2B3F66] dark:text-[#D5E1FF] mb-1.5">
                        Parent or User Email
                      </label>
                      <input
                        id="cw-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hello@example.com"
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F4F8FF] dark:bg-[#0E1730] border border-[#DCE9FA] dark:border-[#263864] text-[#182542] dark:text-[#F1F5FF] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cw-fav" className="block text-sm font-bold text-[#2B3F66] dark:text-[#D5E1FF] mb-1.5">
                      Favorite Cartoon
                    </label>
                    <select
                      id="cw-fav"
                      value={favorite}
                      onChange={(e) => setFavorite(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F4F8FF] dark:bg-[#0E1730] border border-[#DCE9FA] dark:border-[#263864] text-[#182542] dark:text-[#F1F5FF] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                    >
                      {CARTOONS.map((show) => (
                        <option key={show.id} value={show.name}>
                          {show.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cw-msg" className="block text-sm font-bold text-[#2B3F66] dark:text-[#D5E1FF] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="cw-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what cartoon or game you love best..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F4F8FF] dark:bg-[#0E1730] border border-[#DCE9FA] dark:border-[#263864] text-[#182542] dark:text-[#F1F5FF] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-bold text-[#E11D48] dark:text-[#FDA4AF]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-gradient-to-r from-[#0EA5E9] to-[#EC4899] text-white font-display font-semibold text-base toon-shadow toon-btn-press cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-white dark:bg-[#0F1830] border-t border-[#DCE9FA] dark:border-[#24345C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E7F0FC] dark:border-[#223259]">
            <div className="md:col-span-5">
              <CartoonLogo />
              <p className="mt-3 text-sm font-semibold text-[#4E648E] dark:text-[#B9C9F0] max-w-sm leading-relaxed">
                About Us: Cartoon World brings classic family-friendly cartoons, official YouTube episode embeds, and playful mini-games together in one joyful space for kids everywhere.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display font-bold text-base text-[#182542] dark:text-[#F8FAFF] mb-3">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm font-bold text-[#4B618C] dark:text-[#A9BBE6]">
                <li><a href="#home" onClick={() => soundEngine.playClick()} className="hover:text-[#0284C7] dark:hover:text-[#7DD3FC]">Home</a></li>
                <li><a href="#popular" onClick={() => soundEngine.playClick()} className="hover:text-[#0284C7] dark:hover:text-[#7DD3FC]">Popular Cartoons</a></li>
                <li><a href="#gallery" onClick={() => soundEngine.playClick()} className="hover:text-[#0284C7] dark:hover:text-[#7DD3FC]">Watch Videos</a></li>
                <li><a href="#games" onClick={() => soundEngine.playClick()} className="hover:text-[#0284C7] dark:hover:text-[#7DD3FC]">Play Games</a></li>
                <li><a href="#contact" onClick={() => soundEngine.playClick()} className="hover:text-[#0284C7] dark:hover:text-[#7DD3FC]">Contact Us</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display font-bold text-base text-[#182542] dark:text-[#F8FAFF] mb-3">
                Connect
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.youtube.com/wbkids"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official cartoons on YouTube"
                  className="w-10 h-10 rounded-xl bg-[#FFE3EC] dark:bg-[#3A2033] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  onClick={() => soundEngine.playClick()}
                  aria-label="Email Cartoon World"
                  className="w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#193252] text-[#0284C7] dark:text-[#7DD3FC] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="#home"
                  onClick={() => soundEngine.playClick()}
                  aria-label="Explore Cartoon World"
                  className="w-10 h-10 rounded-xl bg-[#FEF3C7] dark:bg-[#3B3014] text-[#D97706] dark:text-[#FCD34D] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#647B9F] dark:text-[#90A6D6]">
                Official videos embedded from verified broadcasters.
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="font-display font-bold text-lg text-[#182542] dark:text-[#F8FAFF]">
              Keep Smiling, Keep Watching, Keep Being Awesome! 🌈
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#647B9F] dark:text-[#90A6D6]">
              <span>&copy; {new Date().getFullYear()} Cartoon World</span>
              <Heart className="w-3.5 h-3.5 text-[#EC4899] fill-[#EC4899]" aria-hidden="true" />
              <span>Made for happy kids</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
