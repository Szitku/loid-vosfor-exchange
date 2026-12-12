import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, History, Sparkles, Tag, Wrench, X } from "lucide-react";
import {
  LATEST_UPDATE_ID,
  UPDATE_CATEGORIES,
  updateLogEntries,
} from "../../data/updateLogData";
import { playUiClick } from "../../util/soundEffects";

const CATEGORY_META = {
  collection: { label: "Collection", Icon: Sparkles },
  feature: { label: "Feature", Icon: Tag },
  fix: { label: "Fix & Hardening", Icon: Wrench },
};

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function UpdateLogModal({
  onClose,
  onNavigate,
  lastSeenId,
  triggerRef,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filterTransitions, setFilterTransitions] = useState(0);
  const closeButtonRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = triggerRef?.current || document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        playUiClick();
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [onClose, triggerRef]);

  const visibleEntries = useMemo(() => {
    if (selectedCategory === "all") return updateLogEntries;
    return updateLogEntries.filter(
      (entry) => entry.category === selectedCategory,
    );
  }, [selectedCategory]);

  return (
    <div
      className="update-log-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playUiClick();
          onClose();
        }
      }}
    >
      <div
        className="update-log-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-log-title"
      >
        <div className="update-log-header">
          <div>
            <div className="eyebrow">
              <History size={12} aria-hidden="true" />
              <span>SYSTEM REVISIONS · SANCTUM ARCHIVE</span>
            </div>
            <h2 id="update-log-title">Update Log</h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            aria-label="Close update log"
            onClick={() => {
              playUiClick();
              onClose();
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          className="update-log-filters"
          role="group"
          aria-label="Filter updates by category"
        >
          {UPDATE_CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={selectedCategory === value}
              className={`update-log-filter ${selectedCategory === value ? "is-active" : ""}`}
              onClick={() => {
                playUiClick();
                if (value !== selectedCategory) {
                  setSelectedCategory(value);
                  setFilterTransitions((count) => count + 1);
                  if (listRef.current) {
                    listRef.current.scrollTop = 0;
                  }
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div ref={listRef} className="update-log-list">
          <div
            key={`${selectedCategory}-${filterTransitions}`}
            className={`update-log-entries ${filterTransitions > 0 ? "is-animating" : ""}`}
          >
            {visibleEntries.map((entry, idx) => {
              const meta = CATEGORY_META[entry.category] || CATEGORY_META.feature;
              const CategoryIcon = meta.Icon;
              const isLatest = entry.id === LATEST_UPDATE_ID;
              const isUnread = isLatest && lastSeenId !== entry.id;

              return (
                <article
                  key={entry.id}
                  style={
                    filterTransitions > 0
                      ? { animationDelay: `${Math.min(idx, 4) * 25}ms` }
                      : undefined
                  }
                  className={`update-log-entry category-${entry.category}`}
                >
                <div className="update-log-entry-meta">
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                  <span className="update-log-version">{entry.version}</span>
                  <span className={`update-log-badge badge-${entry.category}`}>
                    <CategoryIcon size={11} aria-hidden="true" />
                    {meta.label}
                  </span>
                  {isLatest && (
                    <span className="update-log-new">
                      {isUnread ? "New" : "Latest"}
                    </span>
                  )}
                </div>

                <h3>{entry.title}</h3>
                <p className="update-log-summary">{entry.summary}</p>

                <ul className="update-log-changes">
                  {entry.changes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {entry.action && (
                  <div className="update-log-actions">
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => {
                        playUiClick();
                        onNavigate(entry.action);
                      }}
                    >
                      {entry.action.label} <ArrowRight size={13} />
                    </button>
                  </div>
                )}
              </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
