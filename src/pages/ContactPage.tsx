import { motion } from 'motion/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  selectedProduct: string;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ selectedProduct, onNavigate }: ContactPageProps) {
  return (
    <>
      <PageBanner
        breadcrumb="Contact"
        eyebrow="Get In Touch"
        title="Request a packaging quote or sample."
        description="Share your product category, dimensions, and estimated volume. Our packaging engineers respond with pricing, dieline options, and lead times within one business day."
        onGoHome={() => onNavigate('/')}
      />

      <section className="bg-[#F4F8F9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Contact Details Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="space-y-6 lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/30 bg-[#003E53] p-6 text-white sm:p-8">
                <div className="flex items-center gap-4">
                  <BrandLogo size="lg" />
                  <div>
                    <p className="font-display text-xl font-bold text-white">
                      Setuz<span className="text-[#7CEBF5]">Packaging</span>
                    </p>
                    <p className="text-xs text-[#7CEBF5]">
                      From Concept to Creation
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-5 border-t border-white/20 pt-6 text-sm text-[#EDF5F7]/90">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex items-start gap-3"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7CEBF5]" />
                    <div>
                      <p className="text-xs text-[#DDF2F5]/75">Sales Desk</p>
                      <a
                        href="mailto:sales@setuzpackaging.com"
                        className="font-medium text-white transition-colors hover:text-[#7CEBF5]"
                      >
                        sales@setuzpackaging.com
                      </a>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="flex items-start gap-3"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7CEBF5]" />
                    <div>
                      <p className="text-xs text-[#DDF2F5]/75">Direct Line</p>
                      <a
                        href="tel:+918956002727"
                        className="font-medium tabular-nums text-white transition-colors hover:text-[#7CEBF5]"
                      >
                        +91 89560 02727
                      </a>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7CEBF5]" />
                    <div>
                      <p className="text-xs text-[#DDF2F5]/75">Working Hours</p>
                      <p className="font-medium text-white">
                        24*7
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7CEBF5]" />
                    <div>
                      <p className="text-xs text-[#DDF2F5]/75">Facility</p>
                      <p className="font-medium text-white">
                        Industrial Packaging Park, Maharashtra, India
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="rounded-xl border border-[#D1E0E4] bg-white p-6 text-sm text-[#4B6470] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <p className="font-display font-bold text-[#0D2B36]">
                  Sampling & artwork checklist
                </p>
                <p className="mt-2 leading-relaxed">
                  For fastest pricing, include inner dimensions (L × W × H mm),
                  product weight, ply/GSM preference, and delivery city.
                </p>
              </div>
            </motion.div>

            {/* Quote Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <QuoteForm selectedProduct={selectedProduct} />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}