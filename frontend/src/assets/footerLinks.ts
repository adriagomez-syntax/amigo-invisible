import type { TranslationSuffix } from "../types/translation"

type FooterLinkSuffix = TranslationSuffix<"footer">

type FooterLink = {
	name: string
	link: string
	text_key: FooterLinkSuffix
}

export const footerLinks: FooterLink[] = [
	{ name: "legal", link: "/legal", text_key: "legal" },
	{ name: "terms", link: "/terms", text_key: "terms" },
	{ name: "privacy", link: "/privacy", text_key: "privacy" }
]