import type { Bill, PaidBill } from "./types.ts";

/** Constructed sample records. No real company, bill or person is shown. */
export const paidBills: PaidBill[] = [
  { id: "INV-098", supplier: "Meera Transport", order: "Order 39", serviceDate: "14 Dec", total: 3500, paidOn: "18 Dec" },
];

export const bills: Bill[] = [
  {
    id: "INV-101", supplier: "Clearwave Sound", subject: "Microphones and speaker hire",
    order: "Order 44", serviceDate: "19 Dec", received: 3, receiptSource: "Receipt 44",
    billed: [
      { item: "Microphone", qty: 2, rate: 400, source: "INV-101, line 1" },
      { item: "Speaker", qty: 1, rate: 1500, source: "INV-101, line 2" },
    ],
    expected: [
      { item: "Microphone", qty: 2, rate: 400, source: "Order 44, line 1" },
      { item: "Speaker", qty: 1, rate: 1500, source: "Order 44, line 2" },
    ],
    docs: [
      { id: "o", title: "Order 44", date: "10 Dec", rows: [
        { id: "Order 44, line 1", text: "2 microphones at ₹400 each" },
        { id: "Order 44, line 2", text: "1 speaker at ₹1,500" },
      ] },
      { id: "r", title: "Receipt 44", date: "19 Dec", rows: [
        { id: "Receipt 44", text: "Received: 2 microphones, 1 speaker" },
      ] },
      { id: "i", title: "INV-101", date: "20 Dec", rows: [
        { id: "INV-101, line 1", text: "Microphone × 2 at ₹400 = ₹800" },
        { id: "INV-101, line 2", text: "Speaker × 1 at ₹1,500 = ₹1,500" },
      ] },
    ],
  },
  {
    id: "INV-107", supplier: "Anand Furniture Hire", subject: "Event chairs",
    order: "Order 41", serviceDate: "19 Dec", received: 100, receiptSource: "Receipt 41",
    billed: [{ item: "Chair", qty: 100, rate: 60, source: "INV-107, line 1" }],
    expected: [
      { item: "Chair, first booking", qty: 80, rate: 50, source: "Order 41, line 1" },
      { item: "Chair, added later", qty: 20, rate: 60, source: "Amendment A, line 2" },
    ],
    docs: [
      { id: "o", title: "Order 41", date: "8 Dec", rows: [
        { id: "Order 41, line 1", text: "80 chairs at ₹50 each" },
      ] },
      { id: "a", title: "Amendment A", date: "18 Dec", rows: [
        { id: "Amendment A, line 1", text: "Extra seating for Order 41" },
        { id: "Amendment A, line 2", text: "20 additional chairs at ₹60 each" },
      ] },
      { id: "r", title: "Receipt 41", date: "19 Dec", rows: [
        { id: "Receipt 41", text: "Received: 100 chairs" },
      ] },
      { id: "i", title: "INV-107", date: "20 Dec", rows: [
        { id: "INV-107, line 1", text: "Chair × 100 at ₹60 = ₹6,000" },
      ] },
    ],
  },
  {
    id: "INV-110", supplier: "Tiffin House", subject: "Lunch boxes",
    order: "Order 52", serviceDate: "20 Dec", received: 50, receiptSource: "Receipt 52",
    billed: [{ item: "Lunch box", qty: 50, rate: 135, source: "INV-110, line 1" }],
    expected: [{ item: "Lunch box", qty: 50, rate: null, source: "Approvals disagree" }],
    rateOptions: [
      { source: "Approval 52-A", label: "12 Dec: “50 lunch boxes at ₹120 each.”", rate: 120 },
      { source: "Approval 52-B", label: "16 Dec: “Lunch boxes at ₹135 each with dessert.”", rate: 135 },
    ],
    docs: [
      { id: "a", title: "Approval 52-A", date: "12 Dec", rows: [
        { id: "Approval 52-A", text: "50 lunch boxes at ₹120 each" },
      ] },
      { id: "b", title: "Approval 52-B", date: "16 Dec", rows: [
        { id: "Approval 52-B", text: "Lunch boxes at ₹135 each with dessert" },
      ] },
      { id: "r", title: "Receipt 52", date: "20 Dec", rows: [
        { id: "Receipt 52", text: "Received: 50 lunch boxes" },
      ] },
      { id: "i", title: "INV-110", date: "21 Dec", rows: [
        { id: "INV-110, line 1", text: "Lunch box × 50 at ₹135 = ₹6,750" },
      ] },
    ],
  },
  {
    id: "INV-112", supplier: "Bright Print", subject: "Stage banners",
    order: "Order 47", serviceDate: "18 Dec", received: 12, receiptSource: "Receipt 47",
    billed: [{ item: "Banner", qty: 12, rate: null, source: "INV-112, line 1" }],
    expected: [{ item: "Banner", qty: 12, rate: 450, source: "Order 47, line 1" }],
    docs: [
      { id: "i", title: "INV-112 (scan)", date: "19 Dec", rows: [
        { id: "INV-112, line 1", text: "Banner × 12 at ₹4▒▒ = ₹▒,▒▒0", smudged: true },
      ] },
      { id: "o", title: "Order 47", date: "9 Dec", rows: [
        { id: "Order 47, line 1", text: "12 banners at ₹450 each" },
      ] },
      { id: "r", title: "Receipt 47", date: "18 Dec", rows: [
        { id: "Receipt 47", text: "Received: 12 banners" },
      ] },
    ],
  },
  {
    id: "INV-115", supplier: "Meera Transport", subject: "Van hire, one day",
    order: "Order 39", serviceDate: "14 Dec", received: 1, receiptSource: "Trip sheet 39",
    billed: [{ item: "Van, one day", qty: 1, rate: 3500, source: "INV-115, line 1" }],
    expected: [{ item: "Van, one day", qty: 1, rate: 3500, source: "Order 39, line 1" }],
    docs: [
      { id: "p", title: "INV-098 (paid)", date: "18 Dec", rows: [
        { id: "INV-098", text: "Van, 14 Dec, Order 39 = ₹3,500. Paid 18 Dec" },
      ] },
      { id: "i", title: "INV-115", date: "22 Dec", rows: [
        { id: "INV-115, line 1", text: "Van, 14 Dec, Order 39 = ₹3,500" },
      ] },
      { id: "o", title: "Order 39", date: "7 Dec", rows: [
        { id: "Order 39, line 1", text: "1 van for one day at ₹3,500" },
      ] },
      { id: "r", title: "Trip sheet 39", date: "14 Dec", rows: [
        { id: "Trip sheet 39", text: "1 van, trip completed" },
      ] },
    ],
  },
];
