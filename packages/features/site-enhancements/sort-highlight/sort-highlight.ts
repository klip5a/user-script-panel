import { debounce } from "@workspace/shared";

class SortHighlight {
  private enabled: boolean = false;
  private observer: MutationObserver | null = null;

  private sortMap: Map<number, HTMLElement[]> = new Map();

  private readonly SORT_THRESHOLD = 5000;
  private debouncedProcessAllRows: () => void;

  constructor() {
    this.debouncedProcessAllRows = debounce(this.processAllRows.bind(this), 350);
  }
  start() {
    if (this.enabled) return;
    this.enabled = true;
    this.initObservers();

    setTimeout(() => this.processAllRows(), 200);
  }

  stop() {
    if (!this.enabled) return;
    this.enabled = false;
    this.observer?.disconnect();
    this.cleanup();
    this.sortMap.clear();
  }

  private initObservers() {
    this.observer = new MutationObserver((mutations) => {
      let shouldProcess = false;
      for (const m of mutations) if (m.addedNodes.length) shouldProcess = true;
      if (shouldProcess) this.debouncedProcessAllRows();
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
  }

  private processAllRows() {
    if (!this.enabled) return;

    const rows = document.querySelectorAll<HTMLElement>(".table-view__item.item[data-sort]");
    this.sortMap.clear();

    rows.forEach((row) => {
      const sortValue = parseInt(row.getAttribute("data-sort") || "0", 10);

      if (!this.sortMap.has(sortValue)) {
        this.sortMap.set(sortValue, []);
      }
      this.sortMap.get(sortValue)!.push(row);
    });

    this.sortMap.forEach((elements, sortValue) => {
      const isDuplicate = elements.length > 1;

      elements.forEach((row) => {
        this.enhanceRow(row, sortValue, isDuplicate);
      });
    });
  }

  private enhanceRow(row: HTMLElement, sortValue: number, isDuplicate: boolean) {
    const isSuspicious = sortValue > this.SORT_THRESHOLD;

    let borderColor = "#34d399";
    let bgColor = "";
    let badgeColor = "#059669";
    let badgeBg = "#d1fae5";
    let badgeBorder = "#6ee7b7";
    let statusText = "OK";

    if (isSuspicious) {
      borderColor = "#f87171";
      bgColor = "rgba(254, 226, 226, 0.3)";
      badgeColor = "#dc2626";
      badgeBg = "#fee2e2";
      badgeBorder = "#fca5a5";
      statusText = "HIGH SORT";
    } else if (isDuplicate) {
      borderColor = "#facc15";
      bgColor = "rgba(254, 243, 199, 0.4)";
      badgeColor = "#b45309";
      badgeBg = "#fef3c7";
      badgeBorder = "#fcd34d";
      statusText = "DUPLICATE";
    }

    row.style.boxShadow = `inset 4px 0 0 ${borderColor}`;
    row.style.backgroundColor = bgColor;

    const targetContainer =
      row.querySelector(".item_check_name") || row.querySelector(".item_info");

    let badge = row.querySelector(".sort-highlight-badge") as HTMLElement;

    if (!badge && targetContainer) {
      badge = document.createElement("div");
      badge.className = "sort-highlight-badge";
      targetContainer.appendChild(badge);
    }

    if (badge) {
      badge.textContent = `seo_sort: ${sortValue}${isDuplicate ? " (copy)" : ""}`;

      Object.assign(badge.style, {
        display: "inline-block",
        fontSize: "10px",
        fontWeight: "bold",
        fontFamily: "monospace",
        color: badgeColor,
        backgroundColor: badgeBg,
        padding: "2px 6px",
        borderRadius: "4px",
        marginTop: "4px",
        border: `1px solid ${badgeBorder}`,
        cursor: "help",
        position: "relative",
        zIndex: "10",
        marginLeft: "8px",
      });

      badge.title = `Sort: ${sortValue}. Status: ${statusText}`;
    }
  }

  private cleanup() {
    document.querySelectorAll(".table-view__item.item").forEach((row) => {
      const el = row as HTMLElement;
      el.style.boxShadow = "";
      el.style.backgroundColor = "";
    });
    document.querySelectorAll(".sort-highlight-badge").forEach((el) => el.remove());
  }
}

export const sortHighlight = new SortHighlight();
