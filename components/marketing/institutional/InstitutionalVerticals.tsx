"use client"

import {
  SECTION_IDS,
  WHAT_WE_DO,
  type Vertical,
} from "@/components/marketing/institutional/content"
import { InstitutionalHeading } from "@/components/marketing/institutional/InstitutionalHeading"
import {
  cardBodyClassName,
  displayClassName,
} from "@/components/marketing/institutional/styles"
import { LandingNewLatticeCta } from "@/components/marketing/landing-new/LandingNewLatticeCta"
import {
  LatticeCell,
  LatticeGrid,
  useLatticeGrid,
} from "@/components/marketing/landing-new/lattice/LatticeGrid"
import { LatticePlate } from "@/components/marketing/landing-new/lattice/LatticePlate"
import { LatticeSection } from "@/components/marketing/landing-new/lattice/LatticeSection"
import { LATTICE_SPACE } from "@/lib/landingLattice"

const HEADING_ID = "institutional-what-we-do-heading"

/** Three cards in a stagger need four cells each. Below that they stack. */
const VERTICALS_MIN_COLS = 12
/** Close to the measured card so the SSR height does not jump. */
const VERTICAL_MIN_ROWS = 6
/** Phone cards stack and read one cell shorter than the desktop trio. */
const VERTICAL_MIN_ROWS_STACKED = VERTICAL_MIN_ROWS - 1

/** Same plate as the Client Services use-case blocks: white, 1px border, 16px radius. */
const verticalCardClassName =
  "flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--border)]"

/** 32px on a phone keeps long offering names on one line inside a 5-cell column. */
const verticalNameClassName =
  "text-left font-sans text-[32px] font-normal not-italic leading-none tracking-tighter text-foreground sm:text-[40px]"

const verticalDescriptorClassName =
  "text-left text-[18px] font-normal leading-snug tracking-[-0.02em] text-foreground sm:text-[20px]"

function splitAcross(cols: number, parts: number) {
  const base = Math.floor(cols / parts)
  const rem = cols % parts
  return Array.from({ length: parts }, (_, i) => base + (i < rem ? 1 : 0))
}

function verticalLayout(
  position: number,
  count: number,
  cols: number,
  stacked: boolean,
) {
  if (stacked) {
    return {
      span: cols,
      colStart: undefined as number | undefined,
      rowStart: undefined as number | undefined,
    }
  }
  const spans = splitAcross(cols, count)
  const span = spans[position] ?? Math.floor(cols / count)
  const colStart = 1 + spans.slice(0, position).reduce((sum, n) => sum + n, 0)
  return { span, colStart, rowStart: 1 }
}

function VerticalCard({
  vertical,
  position,
  count,
}: {
  vertical: Vertical
  position: number
  count: number
}) {
  const { cols, stacked } = useLatticeGrid()
  const { span, colStart, rowStart } = verticalLayout(position, count, cols, stacked)
  const titleId = `institutional-vertical-${vertical.index}`

  return (
    <LatticeCell
      cols={span}
      colStart={colStart}
      rowStart={rowStart}
      minRows={stacked ? VERTICAL_MIN_ROWS_STACKED : VERTICAL_MIN_ROWS}
    >
      <article
        id={vertical.anchorId}
        aria-labelledby={titleId}
        className={`${verticalCardClassName} ${LATTICE_SPACE.inset}`}
      >
        <h3 id={titleId} className={verticalNameClassName}>
          {vertical.name}
        </h3>
        <p className={`${verticalDescriptorClassName} mt-2 md:mt-3`}>
          {vertical.descriptor}
        </p>
        <p className={`${cardBodyClassName} mt-2 md:mt-5 max-w-[30rem]`}>
          <span className="text-foreground">{vertical.audience}</span>{" "}
          {vertical.body}
        </p>
        <div className="mt-auto md:pt-8">
          <LandingNewLatticeCta
            label={vertical.cta.label}
            href={vertical.cta.href}
            tone="cream"
          />
        </div>
      </article>
    </LatticeCell>
  )
}

/**
 * The firm in one picture: three offerings chosen by who the client is.
 */
export function InstitutionalVerticals() {
  const verticals = WHAT_WE_DO.verticals

  return (
    <LatticeSection
      id={SECTION_IDS.whatWeDo}
      aria-labelledby={HEADING_ID}
      grid
      gridMask="fadeTop"
    >
      <LatticePlate fill flushLeft>
        <InstitutionalHeading
          id={HEADING_ID}
          className={displayClassName}
          lines={WHAT_WE_DO.titleLines}
          end=""
          breakFrom="md"
        />
      </LatticePlate>
      <LatticeGrid
        className={LATTICE_SPACE.blockTight}
        minCols={VERTICALS_MIN_COLS}
        equalRows
      >
        {verticals.map((vertical, index) => (
          <VerticalCard
            key={vertical.index}
            vertical={vertical}
            position={index}
            count={verticals.length}
          />
        ))}
      </LatticeGrid>
    </LatticeSection>
  )
}