import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, Linkedin, Github, ExternalLink, Briefcase, Users, Mic, MessageCircle, Lightbulb } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { PixelPanel } from "../components/shared/PixelPanel";
import { PixelButton } from "../components/shared/PixelButton";
import { VoxelDecorationsLayer } from "../components/decorative/VoxelDecorations";

const questTypes = [
  { id: "job", label: "Job Opportunity", icon: Briefcase, color: "#9C7FD8" },
  { id: "collaboration", label: "Collaboration", icon: Users, color: "#6BAF7D" },
  { id: "research", label: "Research", icon: Lightbulb, color: "#6BA5D8" },
  { id: "speaking", label: "Speaking/Event", icon: Mic, color: "#E89FC4" },
  { id: "general", label: "General Question", icon: MessageCircle, color: "#E8C77D" },
];

export function Contact() {
  const [selectedQuestType, setSelectedQuestType] = useState<string>("general");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Implement actual form submission logic
    // For now, simulate a delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form submitted:", { ...formData, questType: selectedQuestType });
    setSubmitStatus("success");
    setIsSubmitting(false);

    // Reset form after success
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSelectedQuestType("general");
      setSubmitStatus("idle");
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#87CEEB' }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

      {/* Subtle decorations */}
      <VoxelDecorationsLayer />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{
              color: '#FFFFFF',
              textShadow: '4px 4px 0 #2A2A2A, 6px 6px 0 rgba(0,0,0,0.3)',
            }}
          >
            Quest Request Portal
          </h1>
          <p
            className="text-lg md:text-xl font-semibold"
            style={{
              color: '#2A2A2A',
              textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
            }}
          >
            Let's collaborate, build, and create something meaningful together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Contact Info */}
          <motion.div
            className="lg:col-span-1 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Social Links */}
            <PixelPanel variant="dark" className="p-6">
              <h3 className="text-lg font-bold text-white mb-4" style={{ textShadow: '1px 1px 0 #000' }}>
                Connect with me
              </h3>
              <div className="space-y-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 p-3 group"
                  style={{
                    backgroundColor: '#2A2A2A',
                    border: '2px solid #1A1A1A',
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{
                      backgroundColor: '#E89FC4',
                      border: '2px solid #1A1A1A',
                    }}
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-sm text-white font-semibold group-hover:text-purple-300 transition-colors">
                      {personalInfo.email}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </a>

                <a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 group"
                  style={{
                    backgroundColor: '#2A2A2A',
                    border: '2px solid #1A1A1A',
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{
                      backgroundColor: '#6BA5D8',
                      border: '2px solid #1A1A1A',
                    }}
                  >
                    <Linkedin className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400">LinkedIn</p>
                    <p className="text-sm text-white font-semibold group-hover:text-blue-300 transition-colors">
                      Connect
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </a>

                <a
                  href={`https://${personalInfo.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 group"
                  style={{
                    backgroundColor: '#2A2A2A',
                    border: '2px solid #1A1A1A',
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{
                      backgroundColor: '#6BAF7D',
                      border: '2px solid #1A1A1A',
                    }}
                  >
                    <Github className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400">GitHub</p>
                    <p className="text-sm text-white font-semibold group-hover:text-green-300 transition-colors">
                      Follow
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </a>
              </div>
            </PixelPanel>

            {/* Info Box */}
            <PixelPanel variant="dark" className="p-6">
              <h3 className="text-lg font-bold text-white mb-3" style={{ textShadow: '1px 1px 0 #000' }}>
                Response Time
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                I typically respond within 24-48 hours. For urgent inquiries, feel free to reach out directly via email
                or LinkedIn.
              </p>
            </PixelPanel>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <PixelPanel variant="dark" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6" style={{ textShadow: '2px 2px 0 #000' }}>
                Submit a Quest Request
              </h3>

              {submitStatus === "success" && (
                <div
                  className="mb-6 p-4 border-l-4"
                  style={{
                    backgroundColor: '#2A2A2A',
                    borderColor: '#7CB342',
                  }}
                >
                  <p className="text-green-400 font-bold">Quest request sent successfully!</p>
                  <p className="text-sm text-gray-400 mt-1">I'll get back to you soon.</p>
                </div>
              )}

              {submitStatus === "error" && (
                <div
                  className="mb-6 p-4 border-l-4"
                  style={{
                    backgroundColor: '#2A2A2A',
                    borderColor: '#D32F2F',
                  }}
                >
                  <p className="text-red-400 font-bold">Something went wrong.</p>
                  <p className="text-sm text-gray-400 mt-1">Please try again or email me directly.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Quest Type Selector */}
                <div>
                  <label className="block text-white font-bold mb-3">Select Quest Type</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {questTypes.map((quest) => (
                      <button
                        key={quest.id}
                        type="button"
                        className={`p-3 flex flex-col items-center gap-2 transition-all ${
                          selectedQuestType === quest.id ? "text-white" : "text-gray-400"
                        }`}
                        style={{
                          backgroundColor: selectedQuestType === quest.id ? quest.color : '#2A2A2A',
                          border: '2px solid #1A1A1A',
                          boxShadow: selectedQuestType === quest.id ? 'inset 0 2px 4px rgba(0,0,0,0.5)' : 'none',
                        }}
                        onClick={() => setSelectedQuestType(quest.id)}
                      >
                        <quest.icon className="w-5 h-5" />
                        <span className="text-xs font-bold text-center">{quest.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-white font-bold mb-2" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-white font-semibold"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '3px solid #1A1A1A',
                      outline: 'none',
                    }}
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white font-bold mb-2" htmlFor="email">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-white font-semibold"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '3px solid #1A1A1A',
                      outline: 'none',
                    }}
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white font-bold mb-2" htmlFor="message">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 text-white font-semibold resize-none"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '3px solid #1A1A1A',
                      outline: 'none',
                    }}
                    placeholder="Tell me about your quest..."
                  />
                </div>

                {/* Submit Button */}
                <div className="flex gap-3">
                  <PixelButton
                    type="submit"
                    variant="success"
                    size="lg"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? (
                      <>Sending Quest Request...</>
                    ) : (
                      <>
                        <Send className="w-5 h-5 inline mr-2" />
                        Send Quest Request
                      </>
                    )}
                  </PixelButton>
                </div>
              </form>
            </PixelPanel>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
