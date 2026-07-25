// @ts-ignore — plain JS module (allowJs).
import * as data from './content.js';

export interface Step { n: string; code: string; icon: string; title: string; desc: string; }
export interface Faq { q: string; a: string; }
export interface SupportChannel { icon: string; label: string; desc: string; cta: string; accent: string; }
export interface LegalSection { h: string; p: string; }
export interface LegalDoc { slug: string; title: string; updated: string; code: string; intro: string; sections: LegalSection[]; }
export interface Order { id: string; product: string; date: string; status: string; renew: string; price: number; }
export interface CartLine { slug: string; qty: number; }
export interface Share { name: string; type: string; url: string; desc: string; status: string; date: string; }

export interface WorkflowStep { code: string; label: string; desc: string; }

export const steps: Step[] = data.steps;
export const moderationWorkflow: WorkflowStep[] = data.moderationWorkflow;
export const communityRules: string[] = data.communityRules;
export const faqs: Faq[] = data.faqs;
export const supportChannels: SupportChannel[] = data.supportChannels;
export const legalDocs: LegalDoc[] = data.legalDocs;
export const legalDoc: (slug: string) => LegalDoc | undefined = data.legalDoc;
export const demoOrders: Order[] = data.demoOrders;
export const demoShares: Share[] = data.demoShares;
export const demoCart: CartLine[] = data.demoCart;
