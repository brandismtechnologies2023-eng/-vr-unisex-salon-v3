import { ArrowRight, Check, Gift, Info, Sparkles } from "lucide-react";
import Button from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { siteContent } from "@/lib/data";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import type { ServiceTreatment } from "@/types";

const content = siteContent.treatmentCard;
const { common } = siteContent;

interface TreatmentCardProps {
  treatment: ServiceTreatment;
}

const formatPrice = (n: number) => `${siteConfig.currency} ${n.toLocaleString("en-US")}`;

export default function TreatmentCard({ treatment }: TreatmentCardProps) {
  const hasSummary = !!(treatment.bestFor || treatment.result);

  // Only a card's own price goes beside its name; cards that price each
  // listed service show those prices alone, with no total.
  const cardPrice = treatment.price;
  const priceFrom = !!treatment.priceFrom;
  const headerPrice = treatment.priceInBody ? undefined : cardPrice;
  const headerFrom = priceFrom;

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-secondary">{treatment.name}</h3>
        {headerPrice != null && (
          <p className="shrink-0 whitespace-nowrap text-right leading-tight">
            {headerFrom && (
              <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                {content.priceFromLabel}
              </span>
            )}
            <span className="text-lg font-semibold text-secondary">{formatPrice(headerPrice)}</span>
          </p>
        )}
      </div>

      {treatment.tagline && (
        <p className="mt-1 text-sm italic text-third">{treatment.tagline}</p>
      )}

      {/* Accent rule doubles as the divider when a tagline is present. */}
      <span className="mt-4 block h-px w-10 bg-third/40" />

      <p className="mt-4 text-sm leading-relaxed text-zinc-600">
        {treatment.description}
      </p>

      {treatment.priceInBody && cardPrice != null && (
        <p className="mt-4 text-lg font-semibold text-secondary">
          {priceFrom && (
            <span className="mr-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500">
              {content.priceFromLabel}
            </span>
          )}
          {formatPrice(cardPrice)}
        </p>
      )}

      {treatment.features && treatment.features.length > 0 && (
        <>
          <p className="mt-5 text-sm font-semibold text-secondary">
            {treatment.featuresLabel ?? content.featuresLabelFallback}
          </p>
          <ul className="mt-3 space-y-2">
            {treatment.features.map((feature, i) => {
              // Some stored feature labels carry trailing spaces.
              const price = treatment.featurePrices?.[feature.trim()];
              return (
                <li key={`${feature}-${i}`} className="flex items-start gap-2 text-sm text-zinc-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-third" />
                  <span className="flex-1">{feature}</span>
                  {price != null && (
                    <span className="shrink-0 whitespace-nowrap font-semibold text-secondary">
                      {formatPrice(price)}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}

      {hasSummary && (
        <div className="mt-5 space-y-1.5 rounded-xl bg-primary/20 p-4 text-sm">
          {treatment.bestFor && (
            <p className="text-zinc-700">
              <span className="font-semibold text-secondary">
                {treatment.bestForLabel ?? content.bestForLabelFallback}:{" "}
              </span>
              {treatment.bestFor}
            </p>
          )}
          {treatment.result && (
            <p className="flex gap-1.5 text-zinc-700">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-third" />
              <span>
                <span className="font-semibold text-secondary">
                  {treatment.resultLabel ?? content.resultLabelFallback}:{" "}
                </span>
                {treatment.result}
              </span>
            </p>
          )}
        </div>
      )}

      {treatment.note && (
        <p className="mt-3 flex gap-1.5 text-xs leading-relaxed text-zinc-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-third" />
          <span>
            <span className="font-semibold">{treatment.noteLabel ?? content.noteLabelFallback}: </span>
            {treatment.note}
          </span>
        </p>
      )}

      {treatment.offerText && (
        <div className="mt-5 rounded-xl border border-dashed border-third/50 bg-primary/20 p-4 text-sm">
          <p className="flex gap-2 text-zinc-700">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-third" />
            <span>{treatment.offerText}</span>
          </p>
          {treatment.offerCtaLabel && (
            <a
              href={whatsappLink(common.offerWhatsappMessage(siteConfig.shortName, treatment.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 ml-6 inline-flex items-center gap-1.5 font-semibold text-secondary underline-offset-4 hover:underline"
            >
              {treatment.offerCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>
      )}

      {/* mt-auto pins the CTA to the bottom so cards of differing text
          length still line their buttons up. */}
      <div className="mt-auto pt-6">
        <Button
          href={whatsappLink(common.serviceWhatsappMessage(siteConfig.shortName, treatment.name))}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          className="w-full border border-[#25D366] bg-transparent text-[#25D366] hover:bg-[#25D366] hover:text-white"
          icon={<WhatsAppIcon className="h-4 w-4" />}
        >
          {content.bookLabel}
        </Button>
      </div>
    </div>
  );
}
