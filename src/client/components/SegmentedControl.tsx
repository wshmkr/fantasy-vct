import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import LiquidLens, { useLensRect } from "./LiquidLens";

export interface Segment<K extends string | number> {
  key: K;
  label: string;
  Icon?: LucideIcon;
  href?: string;
}

const ITEM_RADIUS = 8;

export default function SegmentedControl<K extends string | number>({
  segments,
  selectedKey,
  onSelect,
  ariaLabel,
  inPane = false,
  iconOnly = false,
  iconOnlyUnselectedOnPhones = false,
}: {
  segments: Segment<K>[];
  selectedKey: K;
  onSelect?: (key: K) => void;
  ariaLabel: string;
  inPane?: boolean;
  iconOnly?: boolean;
  iconOnlyUnselectedOnPhones?: boolean;
}) {
  const { containerRef, rect } = useLensRect<HTMLDivElement>();
  const isNavigation = segments.some((segment) => segment.href);
  return (
    <Box
      ref={containerRef}
      component={isNavigation ? "nav" : "div"}
      role={isNavigation ? undefined : "tablist"}
      aria-label={ariaLabel}
      sx={{
        position: "relative",
        isolation: "isolate",
        display: "inline-flex",
        alignSelf: "flex-start",
        flex: "none",
        maxWidth: "100%",
        // Phones scroll a row that can't fit; desktop keeps the lens shadow unclipped.
        overflowX: { xs: "auto", sm: "visible" },
        scrollbarWidth: "none",
        gap: "3px",
        p: "3px",
        borderRadius: "var(--radius-md)",
        bgcolor: inPane ? "#00000033" : "var(--pane)",
        boxShadow: "inset 0 0 0 1px var(--pane-edge)",
      }}
    >
      {segments.map(({ key, label, Icon, href }) => {
        const isSelected = key === selectedKey;
        const hidesLabelOnPhones = iconOnlyUnselectedOnPhones && !isSelected;
        const element = href
          ? {
              component: Link,
              to: href,
              "aria-current": isSelected ? ("page" as const) : undefined,
            }
          : {
              component: "button",
              type: "button",
              role: "tab",
              "aria-selected": isSelected,
              onClick: () => onSelect?.(key),
            };
        const item = (
          <Box
            key={key}
            {...element}
            aria-label={iconOnly || hidesLabelOnPhones ? label : undefined}
            data-lens-target={isSelected || undefined}
            sx={[
              {
                position: "relative",
                zIndex: 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "7px",
                height: 30,
                flex: "none",
                px: iconOnly ? 0 : "12px",
                width: iconOnly ? 34 : undefined,
                whiteSpace: "nowrap",
                border: 0,
                borderRadius: `${ITEM_RADIUS}px`,
                bgcolor: "transparent",
                font: "inherit",
                fontSize: 13,
                fontWeight: 600,
                textDecoration: "none",
                color: "var(--ink-muted)",
                cursor: "pointer",
                transition: "color 150ms ease-out",
                "&:hover": { color: "var(--ink)" },
              },
              isSelected && { color: "var(--ink)" },
              hidesLabelOnPhones && {
                px: { xs: 0, sm: "12px" },
                width: { xs: 38, sm: "auto" },
              },
            ]}
          >
            {Icon && <Icon size={iconOnly ? 14 : 15} aria-hidden />}
            {!iconOnly && (
              <Box
                component="span"
                sx={[
                  hidesLabelOnPhones && {
                    display: { xs: "none", sm: "inline" },
                  },
                ]}
              >
                {label}
              </Box>
            )}
          </Box>
        );
        return iconOnly ? (
          <Tooltip key={key} title={label}>
            {item}
          </Tooltip>
        ) : (
          item
        );
      })}
      <LiquidLens rect={rect} cornerRadius={ITEM_RADIUS} />
    </Box>
  );
}
