// src/components/sections/CertificationsSection.tsx
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '@/data/portfolio';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { Card } from '@/components/ui/Card';

export function CertificationsSection() {
  return (
    <SectionContainer
      id="certifications"
      eyebrow="Credentials"
      title="Certifications"
      subtitle="Verified courses and technical credentials."
      alternate
      className="scroll-mt-20"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {CERTIFICATIONS_DATA.map((cert, idx) => (
          <motion.div
            key={`${cert.title}-${cert.issuer}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="h-full"
          >
            <Card className="p-5 h-full flex flex-col">
              <div className="w-10 h-10 rounded-xl bg-primary/12 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                <Award className="w-5 h-5" />
              </div>

              <div className="mt-3.5 min-w-0 flex-1 flex flex-col">
                <h3 className="text-sm sm:text-base font-bold text-ink leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-primary mt-1">
                  {cert.issuer}
                </p>

                <div className="mt-auto pt-4 space-y-3">
                  {(cert.date || cert.credentialId) && (
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                      {cert.date && (
                        <span className="shrink-0">{cert.date}</span>
                      )}
                      {cert.credentialId && (
                        <span
                          title={cert.credentialId}
                          className="px-2 py-0.5 rounded-md bg-lavender/75 text-ink border border-border-subtle truncate max-w-[170px]"
                        >
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  )}

                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-lavender/70 border border-primary/25 text-[11px] font-semibold text-primary hover:bg-primary hover:text-white transition-all duration-200 w-fit"
                    >
                      View Certificate
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
}