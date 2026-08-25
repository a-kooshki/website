'use client';
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Send, User, Building, Mail, Phone, Globe, FileText, MessageSquare, Paperclip, Ruler } from 'lucide-react'


const quoteFormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  company: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  country: z.string().min(2, 'Country is required'),
  stoneType: z.string().min(2, 'Stone type is required'),
  quantity: z.string().optional(),
  projectType: z.string().optional(),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export default function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [fileName, setFileName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      stoneType: '',
      country: '',
    },
  });

  const stoneTypes = ['Marble', 'Travertine', 'Granite', 'Limestone', 'Onyx', 'Custom'];
  const projectTypes = ['Residential', 'Commercial', 'Hotel', 'Government', 'Religious', 'Interior', 'Landscaping', 'Other'];

  const onSubmit = async (data: QuoteFormValues) => {
    // Simulate form submission
    console.log('Form submitted:', data);
    
    // In a real implementation, you would send this to your backend
    // await fetch('/api/quote', {
    //   method: 'POST',
    //   body: JSON.stringify(data),
    //   headers: { 'Content-Type': 'application/json' },
    // });
    
    reset();
    setFileName(null);
    alert('Thank you for your request! We will contact you shortly.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-stone-50/5"
      id="quote"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-stone-400 text-sm tracking-widest uppercase mb-6 block">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            REQUEST A
            <br />
            <span className="text-stone-200">QUOTE</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-2xl mx-auto">
            Let us help you bring your architectural vision to life. Contact us
            for a personalized quote and expert consultation.
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {[
            { icon: Mail, title: 'Email', value: 'info@akooshki.com' },
            { icon: Phone, title: 'Phone', value: '+98 21 1234 5678' },
            { icon: Globe, title: 'Location', value: 'Tehran, Iran' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="w-12 h-12 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-stone-300" />
              </div>
              <div>
                <p className="text-stone-400 text-sm tracking-wider uppercase">{item.title}</p>
                <p className="text-stone-100 font-medium">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote Form */}
        <motion.div
          className="bg-black/30 border border-stone-700/30 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Form Header */}
            <motion.div
              className="flex items-center space-x-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
                <Send className="w-5 h-5 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-stone-100">
                Project Information
              </h3>
            </motion.div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <User className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Full Name*
                  </span>
                </label>
                <input
                  type="text"
                  {...register('fullName')}
                  placeholder="Enter your full name"
                  className={cn(
                    'w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors',
                    errors.fullName ? 'border-red-500' : ''
                  )}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-2">{errors.fullName.message}</p>
                )}
              </motion.div>

              {/* Company */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Building className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Company
                  </span>
                </label>
                <input
                  type="text"
                  {...register('company')}
                  placeholder="Company name"
                  className="w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors"
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Mail className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Email*
                  </span>
                </label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="your@email.com"
                  className={cn(
                    'w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors',
                    errors.email ? 'border-red-500' : ''
                  )}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>
                )}
              </motion.div>

              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Phone className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Phone
                  </span>
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  placeholder="+1 (123) 456-7890"
                  className="w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors"
                />
              </motion.div>

              {/* Country */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Globe className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Country*
                  </span>
                </label>
                <input
                  type="text"
                  {...register('country')}
                  placeholder="Country"
                  className={cn(
                    'w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors',
                    errors.country ? 'border-red-500' : ''
                  )}
                />
                {errors.country && (
                  <p className="text-red-500 text-sm mt-2">{errors.country.message}</p>
                )}
              </motion.div>

              {/* Stone Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <FileText className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Stone Type*
                  </span>
                </label>
                <select
                  {...register('stoneType')}
                  className={cn(
                    'w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 focus:outline-none focus:border-stone-400/50 transition-colors appearance-none',
                    errors.stoneType ? 'border-red-500' : ''
                  )}
                >
                  <option value="" className="text-stone-500">
                    Select stone type
                  </option>
                  {stoneTypes.map((type) => (
                    <option key={type} value={type} className="text-stone-100">
                      {type}
                    </option>
                  ))}
                </select>
                {errors.stoneType && (
                  <p className="text-red-500 text-sm mt-2">{errors.stoneType.message}</p>
                )}
              </motion.div>

              {/* Quantity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Ruler className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Quantity
                  </span>
                </label>
                <input
                  type="text"
                  {...register('quantity')}
                  placeholder="e.g., 500 m² or 10 tons"
                  className="w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors"
                />
              </motion.div>

              {/* Project Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.95, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <label className="flex items-center space-x-2 mb-3">
                  <Building className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Project Type
                  </span>
                </label>
                <select
                  {...register('projectType')}
                  className="w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 focus:outline-none focus:border-stone-400/50 transition-colors appearance-none"
                >
                  <option value="" className="text-stone-500">
                    Select project type
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="text-stone-100">
                      {type}
                    </option>
                  ))}
                </select>
              </motion.div>
            </div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <label className="flex items-center space-x-2 mb-3">
                <MessageSquare className="w-5 h-5 text-stone-400" />
                <span className="text-stone-300 text-sm tracking-wider uppercase">
                  Message
                </span>
              </label>
              <textarea
                {...register('message')}
                placeholder="Tell us about your project and requirements..."
                rows={4}
                className="w-full px-4 py-4 bg-stone-800/50 border border-stone-600/30 rounded-xl text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-stone-400/50 transition-colors resize-none"
              />
            </motion.div>

            {/* File Upload */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.05, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center space-x-2">
                  <Paperclip className="w-5 h-5 text-stone-400" />
                  <span className="text-stone-300 text-sm tracking-wider uppercase">
                    Attach File (Optional)
                  </span>
                </div>
                {fileName && (
                  <span className="text-stone-100 text-sm">{fileName}</span>
                )}
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-stone-100 text-black font-semibold text-lg tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center justify-center space-x-3">
                  <span>{isSubmitting ? 'Sending...' : 'Request a Quote'}</span>
                  <motion.span
                    className="group-hover:translate-x-1 transition-transform"
                    whileHover={{ x: 5 }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
