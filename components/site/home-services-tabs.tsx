"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { PublicService } from "@/lib/content/services";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconBadge, ServiceIcon } from "@/components/site/service-icon";
import { IllustrationCard, SplitSection } from "@/components/site/split-section";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

export function HomeServicesTabs({
  services,
}: {
  services: readonly PublicService[];
}) {
  const defaultSlug = services[0]?.slug ?? "";

  return (
    <Tabs defaultValue={defaultSlug} className="w-full">
      <TabsList
        aria-label="Our services"
        className="h-auto group-data-horizontal/tabs:h-auto w-full flex flex-nowrap overflow-x-auto no-scrollbar lg:flex-wrap justify-start gap-1.5 p-1.5 rounded-2xl bg-card/85 border border-border"
      >
        {services.map((service) => (
          <TabsTrigger
            key={service.slug}
            value={service.slug}
            className="flex-none h-auto px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-sm"
          >
            <ServiceIcon name={service.icon} className="h-4 w-4 shrink-0" />
            <span>{service.title}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {services.map((service, index) => {
        const serviceNumber = String(index + 1).padStart(2, "0");

        return (
          <TabsContent key={service.slug} value={service.slug} className="mt-4">
            <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7">
              <SplitSection
                visual={
                  <IllustrationCard
                    src={service.illustration}
                    alt={service.illustrationAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                }
              >
                <div className="flex items-center gap-3">
                  <IconBadge iconName={service.icon} size="lg" />
                  <span className="font-mono text-sm uppercase tracking-widest text-primary">
                    {serviceNumber}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <WhatsAppButton
                    message={service.whatsappMessage}
                    className="h-auto py-2.5 px-4 rounded-xl"
                  />
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors px-2 py-2"
                  >
                    <span>See service details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </SplitSection>
            </Card>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
