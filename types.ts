/** 全局业务数据模型，对应官方 Geshui V2.1.5 的字段结构。 */

export type TaxKind = 'individual' | 'vat';
export type IncomeType = '工资薪金' | '劳务报酬' | '稿酬' | '特许权使用费' | '其他';

export interface IncomeRecord {
  id: string;
  kind: TaxKind;
  incomeType: IncomeType;
  subType: string;
  month: string;
  payer: string;
  payerId: string;
  taxAuthority: string;
  channel: string;
  reportDate: string;
  taxPeriod: string;
  income: number;
  tax: number;
  exemptIncome?: number;
  basicDeduction?: number;
  specialDeduction?: number;
  specialAdditional?: number;
  otherDeduction?: number;
}

export interface Employment {
  id: string;
  company: string;
  creditCode: string;
  department: string;
  position: string;
  startDate: string;
  endDate: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  idCard: string;
}

export interface BankCard {
  id: string;
  bank: string;
  cardNo: string;
}

export type DeductionType =
  | '子女教育'
  | '继续教育'
  | '住房贷款利息'
  | '住房租金'
  | '赡养老人'
  | '婴幼儿照护'
  | '大病医疗';

export interface DeductionRecord {
  id: string;
  type: DeductionType;
  subject: string;
  amount: number;
  startDate: string;
  endDate: string;
  detail: Record<string, string>;
}

export interface AppData {
  records: IncomeRecord[];
  employments: Employment[];
  family: FamilyMember[];
  bankCards: BankCard[];
  deductions: DeductionRecord[];
  yearStart: number;
  yearEnd: number;
  announcement: string;
  vatIncomeManual: number | null;
  vatTaxManual: number | null;
}

export const emptyData = (): AppData => ({
  records: [],
  employments: [
    {
      id: 'emp-1',
      company: '一二三四五六七八九十有限公司',
      creditCode: '000000000000000000',
      department: '',
      position: '',
      startDate: '',
      endDate: '',
    },
  ],
  family: [
    { id: 'fam-1', name: '某某某', relation: '配偶', idCard: '000000000000000000' },
    { id: 'fam-2', name: '某某某', relation: '子女', idCard: '000000000000000000' },
    { id: 'fam-3', name: '某某某', relation: '父母', idCard: '000000000000000000' },
  ],
  bankCards: [
    { id: 'bank-1', bank: '中国工商银行', cardNo: '6222020000000000000' },
  ],
  deductions: [],
  yearStart: 2026,
  yearEnd: 2026,
  announcement: '国家税务总局关于2025年度个人所得税综合所得汇算清缴事项的公告',
  vatIncomeManual: null,
  vatTaxManual: null,
});
