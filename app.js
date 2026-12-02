function calculator() {
  return {
    metal: "gold",
    selectedFineness: "750",
    customFineness: "",
    units: "g",
    totalWeight: 0,
    lang: localStorage.getItem("lang") || (TRANSLATIONS[navigator.language.slice(0, 2)] ? navigator.language.slice(0, 2) : "en"),
    listFinenesses: {
      gold: [
        { value: 916, label: "22k (916)" },
        { value: 833, label: "20k (833)" },
        { value: 750, label: "18k (750)" },
        { value: 585, label: "14k (585)" },
        { value: 417, label: "10k (417)" },
      ],
      silver: [
        { value: 950, label: "950" },
        { value: 925, label: "925" },
        { value: 900, label: "900" },
        { value: 800, label: "800" },
      ],
      platinum: [
        { value: 950, label: "950" },
        { value: 900, label: "900" },
        { value: 850, label: "850" },
      ],
    },
    base: { pct: 0, weight: 0 }, // en milésimas (‰)
    alloys: [{ pct: 0, weight: 0, locked: false }],

    get fineness() {
      return parseFloat(this.selectedFineness === "custom" ? this.customFineness : this.selectedFineness) || 0;
    },

    get alloyError() {
      const sum = this.alloys.reduce((s, a) => s + (parseFloat(a.pct) || 0), 0);
      return Math.abs(sum - (1000 - this.fineness)) > 0.01;
    },

    round(n) {
      return Number(n.toFixed(2));
    },

    syncWeights(excludeIndex = -1) {
      const total = parseFloat(this.totalWeight) || 0;
      this.alloys.forEach((a, i) => {
        if (!a.locked && i !== excludeIndex) {
          a.weight = this.round(total * ((parseFloat(a.pct) || 0) / 1000));
        }
      });
    },

    redistribute(excludeIndex = -1) {
      const fixed = this.alloys.reduce((s, a, i) => s + (a.locked || i === excludeIndex ? parseFloat(a.pct) || 0 : 0), 0);
      const remaining = Math.max(0, 1000 - this.fineness - fixed);
      const targets = this.alloys.filter((a, i) => !a.locked && i !== excludeIndex);
      if (!targets.length) return;

      const currentSum = targets.reduce((s, a) => s + (parseFloat(a.pct) || 0), 0);
      let used = 0;
      targets.forEach((a, i) => {
        if (i === targets.length - 1) {
          a.pct = this.round(Math.max(0, remaining - used));
        } else {
          const ratio = currentSum > 0 ? (parseFloat(a.pct) || 0) / currentSum : 1 / targets.length;
          a.pct = this.round(remaining * ratio);
          used += a.pct;
        }
      });
    },

    resetAlloys() {
      this.alloys.forEach((a) => {
        a.locked = false;
        a.pct = 0;
      });
      this.redistribute();
    },

    hardReload() {
      this.base.pct = this.fineness;
      this.onBaseWeight();
    },

    onBaseWeight() {
      this.resetAlloys();
      const baseWeight = parseFloat(this.base.weight) || 0;
      this.totalWeight = this.base.pct > 0 ? this.round((baseWeight * 1000) / this.base.pct) : 0;
      this.syncWeights();
    },

    onTotalWeight() {
      this.resetAlloys();
      const total = parseFloat(this.totalWeight) || 0;
      this.base.weight = this.round((total * this.base.pct) / 1000);
      this.syncWeights();
    },

    onAlloyPct(index) {
      this.redistribute(index);
      this.syncWeights();
    },

    onAlloyWeight(index) {
      const total = parseFloat(this.totalWeight) || 0;
      if (total <= 0) return;
      const weight = parseFloat(this.alloys[index].weight) || 0;
      this.alloys[index].pct = this.round((weight / total) * 1000);
      this.redistribute(index);
      this.syncWeights(index);
    },

    addAlloying() {
      this.alloys.push({ pct: 0, weight: 0, locked: false });
      this.redistribute();
      this.syncWeights();
    },

    removeAlloying() {
      const idx = this.alloys.findLastIndex((a) => !a.locked);
      if (this.alloys.length > 1 && idx !== -1) {
        this.alloys.splice(idx, 1);
        this.redistribute();
        this.syncWeights();
      }
    },

    init() {
      this.$watch("metal", (m) => {
        const next = String(this.listFinenesses[m][0].value);
        if (this.selectedFineness === next) this.hardReload();
        else this.selectedFineness = next;
      });
      this.$watch("selectedFineness", () => this.hardReload());
      this.$watch("customFineness", () => this.hardReload());
      this.hardReload();
    },
    get t() {
      return TRANSLATIONS[this.lang];
    },

  };
}
