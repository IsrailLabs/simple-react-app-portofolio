
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";


type ContactProp = {
  contact : string;
  email : string;
}
const Contact = ({contact,email}:ContactProp) => {
  const contactDetails = [
  {
    icon: Mail,
    label: "Email Address",
    value: email,
    href: "mailto:your-email@example.com",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: contact,
    href: `tel:+91 ${contact}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mailto = `mailto:your-email@example.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Contact Me
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Let's Start a <span className="text-primary">Conversation.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Have an opportunity, project, or just want to say hello?
            I'd love to connect with you.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-5">

          {/* Left Contact Cards */}
          <div className="space-y-5 lg:col-span-2">

            <div className="rounded-3xl border border-border bg-card p-7">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <MessageCircle size={24} />
              </div>

              <h3 className="text-xl font-bold text-foreground">
                Get In Touch
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                I'm always interested in hearing about new opportunities,
                collaborations, and exciting projects.
              </p>
            </div>

            {contactDetails.map((item) => {
              const Icon = item.icon;

              const content = (
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.label}
                    </p>

                    <p className="mt-1 truncate font-semibold text-foreground">
                      {item.value}
                    </p>
                  </div>

                  {item.href && (
                    <ArrowUpRight
                      size={18}
                      className="text-muted-foreground transition group-hover:text-primary"
                    />
                  )}
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="group block rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
                >
                  {content}
                </div>
              );
            })}

          </div>

          {/* Right Form Card */}
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm md:p-10 lg:col-span-3">

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-foreground">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Fill out the form below and let's talk.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Your Message
                </label>

                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 sm:w-auto"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
