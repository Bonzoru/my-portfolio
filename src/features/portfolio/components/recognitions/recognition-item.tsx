"use client"

import { format } from "date-fns"
import { ArrowUpRight, ShieldCheck } from "lucide-react"

import {
  Collapsible,
  CollapsibleChevronsIcon,
} from "@/components/base/collapsible-animated"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/ui/collapsible"
import { Markdown } from "@/components/markdown"
import { Separator } from "@/components/ui/separator"
import { Prose } from "@/components/ui/typography"
import type { SecurityRecognition } from "@/features/portfolio/types/recognitions"
import { useTranslation } from "@/lib/i18n/use-translation"
import { cn } from "@/lib/utils"

export function RecognitionItem({
  className,
  recognition,
}: {
  className?: string
  recognition: SecurityRecognition
}) {
  const { t, l } = useTranslation()

  return (
    <Collapsible className={className}>
      <div className="group flex items-center transition-colors duration-200 ease-out hover:bg-accent-muted">
        <div className="flex w-15 shrink-0 items-center justify-center">
          <div
            className={cn(
              "flex size-6 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted ring-1 ring-line ring-offset-1 ring-offset-background",
              "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
            )}
          >
            <ShieldCheck />
          </div>
        </div>

        <div className="flex-1 border-l border-dashed border-line">
          <CollapsibleTrigger className="flex w-full items-center gap-2 p-4 pr-2 text-left">
            <div className="flex-1">
              <p className="mb-1 leading-snug font-medium text-balance">
                {recognition.title}
              </p>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <dl>
                  <dt className="sr-only">{t.recognitions.issuer}</dt>
                  <dd>{recognition.issuer}</dd>
                </dl>

                <Separator
                  className="data-vertical:h-4 data-vertical:self-center"
                  orientation="vertical"
                />

                <dl>
                  <dt className="sr-only">{t.recognitions.date}</dt>
                  <dd>
                    <time
                      suppressHydrationWarning
                      dateTime={new Date(recognition.date).toISOString()}
                    >
                      {format(new Date(recognition.date), "dd MMM yyyy")}
                    </time>
                  </dd>
                </dl>

                <Separator
                  className="data-vertical:h-4 data-vertical:self-center"
                  orientation="vertical"
                />

                <dl>
                  <dt className="sr-only">{t.recognitions.certificateNumber}</dt>
                  <dd className="font-mono text-xs">
                    {recognition.certificateNumber}
                  </dd>
                </dl>
              </div>
            </div>

            <a
              className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
              href={recognition.certificateImageURL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.recognitions.viewCertificate}
              title={t.recognitions.viewCertificate}
              onClick={(e) => e.stopPropagation()}
            >
              <ArrowUpRight />
            </a>

            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsIcon duration={0.15} />
            </div>
          </CollapsibleTrigger>
        </div>
      </div>

      <CollapsibleContent className="overflow-hidden">
        <div className="border-t border-dashed border-line p-4">
          <Prose className="mb-3 max-w-none text-sm">
            <Markdown>
              {l(recognition.description, recognition.descriptionId)}
            </Markdown>
          </Prose>

          <a
            href={recognition.certificateImageURL}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-lg border border-line bg-muted/30 transition-opacity hover:opacity-95"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={recognition.certificateImageURL}
              alt={`${recognition.title} — ${recognition.certificateNumber}`}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </a>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
