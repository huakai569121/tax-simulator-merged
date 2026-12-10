import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import {
  AppData,
  BankCard,
  DeductionRecord,
  Employment,
  FamilyMember,
  IncomeRecord,
  emptyData,
} from '@/types';

const STORAGE_KEY = 'geshui_data_v1';

interface DataState extends AppData {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  save: (patch: Partial<AppData>) => void;
  upsertRecord: (r: IncomeRecord) => void;
  deleteRecord: (id: string) => void;
  duplicateRecord: (id: string) => void;
  recalcRecord: (id: string, tax: number) => void;
  upsertEmployment: (e: Employment) => void;
  deleteEmployment: (id: string) => void;
  upsertFamily: (f: FamilyMember) => void;
  deleteFamily: (id: string) => void;
  upsertBank: (b: BankCard) => void;
  deleteBank: (id: string) => void;
  upsertDeduction: (d: DeductionRecord) => void;
  deleteDeduction: (id: string) => void;
}

function persist(data: AppData) {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
}

export const useDataStore = create<DataState>((set, get) => {
  const commit = (patch: Partial<AppData>) => {
    const s = get();
    const next: AppData = {
      records: patch.records ?? s.records,
      employments: patch.employments ?? s.employments,
      family: patch.family ?? s.family,
      bankCards: patch.bankCards ?? s.bankCards,
      deductions: patch.deductions ?? s.deductions,
      yearStart: patch.yearStart ?? s.yearStart,
      yearEnd: patch.yearEnd ?? s.yearEnd,
      announcement: patch.announcement ?? s.announcement,
      vatIncomeManual: patch.vatIncomeManual !== undefined ? patch.vatIncomeManual : s.vatIncomeManual,
      vatTaxManual: patch.vatTaxManual !== undefined ? patch.vatTaxManual : s.vatTaxManual,
    };
    set(patch);
    persist(next);
  };

  return {
    ...emptyData(),
    hydrated: false,
    hydrate: async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) set({ ...JSON.parse(raw), hydrated: true });
        else set({ hydrated: true });
      } catch {
        set({ hydrated: true });
      }
    },
    save: commit,
    upsertRecord: (r) => {
      const list = get().records;
      const idx = list.findIndex((x) => x.id === r.id);
      const next = idx >= 0 ? list.map((x) => (x.id === r.id ? r : x)) : [r, ...list];
      commit({ records: next });
    },
    deleteRecord: (id) => commit({ records: get().records.filter((r) => r.id !== id) }),
    duplicateRecord: (id) => {
      const r = get().records.find((x) => x.id === id);
      if (r) commit({ records: [{ ...r, id: `${Date.now()}`, month: r.month }, ...get().records] });
    },
    recalcRecord: (id, tax) =>
      commit({ records: get().records.map((r) => (r.id === id ? { ...r, tax } : r)) }),
    upsertEmployment: (e) => {
      const list = get().employments;
      const idx = list.findIndex((x) => x.id === e.id);
      commit({ employments: idx >= 0 ? list.map((x) => (x.id === e.id ? e : x)) : [...list, e] });
    },
    deleteEmployment: (id) => {
      const list = get().employments;
      if (list.length <= 1) return;
      commit({ employments: list.filter((e) => e.id !== id) });
    },
    upsertFamily: (f) => {
      const list = get().family;
      const idx = list.findIndex((x) => x.id === f.id);
      commit({ family: idx >= 0 ? list.map((x) => (x.id === f.id ? f : x)) : [...list, f] });
    },
    deleteFamily: (id) => commit({ family: get().family.filter((f) => f.id !== id) }),
    upsertBank: (b) => {
      const list = get().bankCards;
      const idx = list.findIndex((x) => x.id === b.id);
      commit({ bankCards: idx >= 0 ? list.map((x) => (x.id === b.id ? b : x)) : [...list, b] });
    },
    deleteBank: (id) => commit({ bankCards: get().bankCards.filter((b) => b.id !== id) }),
    upsertDeduction: (d) => {
      const list = get().deductions;
      const idx = list.findIndex((x) => x.id === d.id);
      commit({ deductions: idx >= 0 ? list.map((x) => (x.id === d.id ? d : x)) : [...list, d] });
    },
    deleteDeduction: (id) => commit({ deductions: get().deductions.filter((d) => d.id !== id) }),
  };
});
