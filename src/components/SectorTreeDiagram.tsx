
"use client";

import Link from "next/link";

import {
  ArrowRight,
  Sprout,
  Pickaxe,
  Mountain,
  Zap,
  Construction,
  Building2,
  Factory,
  Lightbulb,
  ChartNoAxesCombined,
  MapPin,
} from "lucide-react";

// ======================================================
// SECTOR TYPES
// ======================================================

interface Sector {
  id: string;
  title: string;
  slug: string;
  short_description: string;
}

// ======================================================
// SECTOR ICONS
// ======================================================

function getSectorIcon(sector: Sector) {
  const name =
    `${sector.slug} ${sector.title}`.toLowerCase();

  if (name.includes("agricultur")) {
    return Sprout;
  }

  if (
    name.includes("mineral") ||
    name.includes("mining")
  ) {
    return Pickaxe;
  }

  if (
    name.includes("tourism") ||
    name.includes("hospitality")
  ) {
    return Mountain;
  }

  if (
    name.includes("energy") ||
    name.includes("power")
  ) {
    return Zap;
  }

  if (
    name.includes("infrastructure") ||
    name.includes("transport")
  ) {
    return Construction;
  }

  if (
    name.includes("manufacturing") ||
    name.includes("industrial")
  ) {
    return Factory;
  }

  if (
    name.includes("innovation") ||
    name.includes("technology")
  ) {
    return Lightbulb;
  }

  if (
    name.includes("business") ||
    name.includes("enterprise")
  ) {
    return Building2;
  }

  return ChartNoAxesCombined;
}

// ======================================================
// STRATEGIC ECONOMIC SECTOR TREE
// ======================================================

export default function SectorTreeDiagram({
  sectors = [],
}: {
  sectors: Sector[];
}) {
  if (!sectors.length) return null;

  return (
    <section
      id="economic-sectors"
      className="bdi-sector-tree"
      aria-labelledby="bdi-sector-heading"
    >
      <div className="tree-container">

        {/* SECTION INTRODUCTION */}

        <div className="tree-heading">
          <span className="tree-eyebrow">
            Investment & Economic Development
          </span>

          <h2 id="bdi-sector-heading">
            Bauchi&apos;s economic potential
          </h2>

          <p>
            Explore the strategic sectors shaping
            economic diversification, investment,
            enterprise and sustainable development
            across Bauchi State.
          </p>
        </div>

        {/* CENTRAL BDI NODE */}

        <div className="tree-root-wrapper">
          <Link
            href="/about/bdi"
            className="tree-root"
          >
            <ChartNoAxesCombined
              size={26}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span className="root-title">
              BDI
            </span>

            <span className="root-subtitle">
              Economic Development
            </span>
          </Link>
        </div>

        {/* CENTRAL CONNECTOR */}

        <div
          className="tree-trunk"
          aria-hidden="true"
        />

        {/* DYNAMIC SECTOR BRANCHES */}

        <div
          className="tree-branches"
          style={{
            gridTemplateColumns:
              `repeat(${sectors.length}, minmax(0, 1fr))`,
          }}
        >
          {sectors.map((sector, index) => {
            const Icon = getSectorIcon(sector);

            return (
              <div
                key={sector.id}
                className="tree-branch"
              >
                {/* CONNECTING LINES */}

                <div
                  className="branch-connectors"
                  aria-hidden="true"
                >
                  {index > 0 && (
                    <span className="branch-left" />
                  )}

                  {index < sectors.length - 1 && (
                    <span className="branch-right" />
                  )}

                  <span className="branch-vertical" />

                  <span className="branch-point" />
                </div>

                {/* SECTOR NODE */}

                <Link
                  href={`/investments/${sector.slug}`}
                  className="sector-node"
                >
                  <div className="sector-node-top">
                    <div className="sector-icon">
                      <Icon
                        size={26}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className="sector-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>
                  </div>

                  <h3>{sector.title}</h3>

                  {sector.short_description && (
                    <p>
                      {sector.short_description}
                    </p>
                  )}

                  <span className="sector-action">
                    Explore sector

                    <ArrowRight
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* SECTION ACTIONS */}

        <div className="tree-actions">
          <Link
            href="/investments"
            className="tree-button-primary"
          >
            Explore all investment sectors

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/investment-map"
            className="tree-button-secondary"
          >
            <MapPin
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            View investment map
          </Link>
        </div>
      </div>

      {/* =================================================
          INDEPENDENT COMPONENT STYLING
          ================================================= */}

      <style jsx>{`

        .bdi-sector-tree {
          position: relative;
          display: block;
          isolation: isolate;
          width: 100%;
          padding: 72px 0;
          margin: 0;
          overflow: hidden;
          background: #092e22;
          color: #ffffff;
          box-sizing: border-box;
        }

        .tree-container {
          width: 100%;
          max-width: 1344px;
          padding: 0 32px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* ==============================================
           SECTION HEADING
           ============================================== */

        .tree-heading {
          width: 100%;
          max-width: 720px;
          margin: 0 auto 36px;
          text-align: center;
        }

        .tree-eyebrow {
          display: block;
          margin: 0 0 14px;
          color: #d4af37;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.8px;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .tree-heading h2 {
          margin: 0;
          padding: 0;
          color: #ffffff;
          font-family:
            var(--font-playfair),
            Georgia,
            serif;
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.8px;
        }

        .tree-heading p {
          max-width: 620px;
          margin: 16px auto 0;
          color: #b9cdc3;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.85;
        }

        /* ==============================================
           CENTRAL BDI ROOT
           ============================================== */

        .tree-root-wrapper {
          display: flex;
          width: 100%;
          justify-content: center;
          align-items: center;
        }

        .tree-root-wrapper :global(.tree-root) {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          width: 220px;
          max-width: 220px;
          min-width: 0;

          padding: 20px 16px;
          margin: 0 auto;

          box-sizing: border-box;

          background: #0f4c3a;
          border: 1px solid #a58a32;
          border-radius: 3px;

          color: #f3e5ab;
          text-align: center;
          text-decoration: none;

          transition:
            background-color 180ms ease,
            border-color 180ms ease;
        }

        .tree-root-wrapper :global(.tree-root:hover) {
          background: #17604a;
          border-color: #f3e5ab;
        }

        .root-title {
          display: block;
          margin-top: 7px;

          font-family:
            var(--font-playfair),
            Georgia,
            serif;

          font-size: 30px;
          font-weight: 600;
          line-height: 1.15;
          color: #ffffff;
        }

        .root-subtitle {
          display: block;
          margin-top: 6px;
          font-size: 11px;
          font-weight: 500;
          color: #f3e5ab;
          line-height: 1.5;
        }

        /* ==============================================
           CENTRAL TRUNK
           ============================================== */

        .tree-trunk {
          display: block;
          width: 1px;
          height: 32px;
          margin: 0 auto;
          background: #9c8437;
        }

        /* ==============================================
           TREE BRANCHES
           ============================================== */

        .tree-branches {
          position: relative;
          display: grid;
          align-items: stretch;
          gap: 16px;
          width: 100%;
        }

        .tree-branch {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .branch-connectors {
          position: relative;
          display: block;
          width: 100%;
          height: 32px;
          flex-shrink: 0;
        }

        .branch-left {
          position: absolute;
          top: 0;
          left: -8px;
          right: 50%;
          height: 1px;
          background: #9c8437;
        }

        .branch-right {
          position: absolute;
          top: 0;
          left: 50%;
          right: -8px;
          height: 1px;
          background: #9c8437;
        }

        .branch-vertical {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 1px;
          background: #9c8437;
          transform: translateX(-50%);
        }

        .branch-point {
          position: absolute;
          top: -3px;
          left: 50%;
          width: 7px;
          height: 7px;
          background: #d4af37;
          border-radius: 50%;
          transform: translateX(-50%);
        }

        /* ==============================================
           SECTOR NODES
           ============================================== */

        .tree-branch :global(.sector-node) {
          position: relative;

          display: flex;
          flex: 1;
          flex-direction: column;

          width: 100%;
          min-width: 0;
          min-height: 220px;

          padding: 20px 17px;
          box-sizing: border-box;

          background: #123b2e;
          border: 1px solid #315649;
          border-radius: 3px;

          text-align: left;
          text-decoration: none;
          color: #ffffff;

          transition:
            background-color 180ms ease,
            border-color 180ms ease;
        }

        .tree-branch :global(.sector-node:hover) {
          background: #174a39;
          border-color: #d4af37;
        }

        .sector-node-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 20px;
        }

        .sector-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 46px;
          height: 46px;
          flex-shrink: 0;

          background: rgba(212, 175, 55, 0.09);
          color: #e4ca78;
          border-radius: 3px;
        }

        .sector-number {
          font-family:
            var(--font-playfair),
            Georgia,
            serif;

          font-size: 30px;
          font-weight: 500;
          line-height: 1;
          color: #547568;
          user-select: none;
        }

        .sector-node h3 {
          margin: 0;
          padding: 0;

          font-family:
            var(--font-playfair),
            Georgia,
            serif;

          font-size: 19px;
          font-weight: 600;
          line-height: 1.35;
          color: #ffffff;
          overflow-wrap: anywhere;
        }

        .sector-node p {
          margin: 11px 0 0;
          padding: 0;

          font-size: 12px;
          font-weight: 400;
          line-height: 1.8;
          color: #b9cdc3;

          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .sector-action {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;

          margin-top: auto;
          padding-top: 22px;

          font-size: 11px;
          font-weight: 600;
          line-height: 1.5;
          color: #e4ca78;
        }

        /* ==============================================
           SECTION BUTTONS
           ============================================== */

        .tree-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 36px;
        }

        .tree-actions :global(.tree-button-primary),
        .tree-actions :global(.tree-button-secondary) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          min-height: 46px;
          padding: 12px 20px;
          box-sizing: border-box;

          font-size: 12px;
          font-weight: 600;
          line-height: 1.5;

          text-align: center;
          text-decoration: none;
          border-radius: 2px;

          transition:
            background-color 180ms ease,
            border-color 180ms ease,
            color 180ms ease;
        }

        .tree-actions :global(.tree-button-primary) {
          background: #d4af37;
          color: #092e22;
          border: 1px solid #d4af37;
        }

        .tree-actions :global(.tree-button-primary:hover) {
          background: #f3e5ab;
          border-color: #f3e5ab;
        }

        .tree-actions :global(.tree-button-secondary) {
          background: transparent;
          color: #ffffff;
          border: 1px solid #547568;
        }

        .tree-actions :global(.tree-button-secondary:hover) {
          border-color: #d4af37;
          color: #f3e5ab;
        }

        /* ==============================================
           KEYBOARD ACCESSIBILITY
           ============================================== */

        .bdi-sector-tree :global(a:focus-visible) {
          outline: 2px solid #f3e5ab;
          outline-offset: 4px;
        }

        /* ==============================================
           TABLET & MOBILE TREE
           ============================================== */

        @media (max-width: 1023px) {

          .bdi-sector-tree {
            padding: 56px 0;
          }

          .tree-container {
            max-width: 720px;
            padding: 0 24px;
          }

          .tree-heading {
            margin-bottom: 28px;
          }

          .tree-branches {
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding-left: 28px;
            box-sizing: border-box;
          }

          .tree-branches::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            width: 1px;
            background: #9c8437;
          }

          .tree-trunk {
            width: 50%;
            height: 26px;
            margin: 0;
            background: transparent;
            border-right: 1px solid #9c8437;
            border-bottom: 1px solid #9c8437;
            box-sizing: border-box;
          }

          .tree-branch {
            position: relative;
          }

          .branch-connectors {
            position: absolute;
            top: 28px;
            left: -28px;
            width: 28px;
            height: 1px;
            background: #9c8437;
          }

          .branch-left,
          .branch-right,
          .branch-vertical {
            display: none;
          }

          .branch-point {
            top: -3px;
            left: 0;
          }

          .tree-branch :global(.sector-node) {
            min-height: 0;
            padding: 20px;
          }

          .sector-node-top {
            margin-bottom: 12px;
          }

          .sector-node h3 {
            font-size: 21px;
          }

          .sector-node p {
            font-size: 13px;
            -webkit-line-clamp: unset;
          }

          .sector-action {
            justify-content: flex-start;
            gap: 10px;
            padding-top: 16px;
          }
        }

        /* ==============================================
           SMALL MOBILE DEVICES
           ============================================== */

        @media (max-width: 480px) {

          .bdi-sector-tree {
            padding: 44px 0;
          }

          .tree-container {
            padding: 0 18px;
          }

          .tree-heading h2 {
            font-size: 29px;
          }

          .tree-heading p {
            font-size: 13px;
          }

          .tree-eyebrow {
            font-size: 9px;
            letter-spacing: 1.3px;
          }

          .tree-root-wrapper :global(.tree-root) {
            width: 190px;
            max-width: 190px;
            padding: 17px 12px;
          }

          .root-title {
            font-size: 27px;
          }

          .tree-branches {
            padding-left: 20px;
          }

          .branch-connectors {
            left: -20px;
            width: 20px;
          }

          .tree-branch :global(.sector-node) {
            padding: 17px;
          }

          .sector-node h3 {
            font-size: 19px;
          }

          .sector-icon {
            width: 40px;
            height: 40px;
          }

          .sector-number {
            font-size: 25px;
          }

          .tree-actions {
            flex-direction: column;
            align-items: stretch;
            margin-top: 28px;
          }

          .tree-actions :global(.tree-button-primary),
          .tree-actions :global(.tree-button-secondary) {
            width: 100%;
          }
        }

        /* ==============================================
           REDUCED MOTION
           ============================================== */

        @media (prefers-reduced-motion: reduce) {
          .bdi-sector-tree :global(a) {
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}
