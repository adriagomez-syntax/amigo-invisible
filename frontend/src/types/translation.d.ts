import type { TFunction } from "i18next";

type TranslationKey = Parameters<TFunction>[0]

type SuffixFrom<K, Prefix extends string> =
	K extends `${Prefix}.${infer S}` ? S : never

type TranslationSuffix<Prefix extends string> = 
	SuffixFrom<TranslationKey, Prefix>