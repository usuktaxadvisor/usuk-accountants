/**
 * GLOSSARY — US–UK cross-border tax terms.
 *
 * Each entry is a definitional surface optimised for AI citation and featured
 * snippets: a tight short answer plus a longer explanation. Terms cross-link to
 * the articles and services that cover them in depth, feeding the knowledge graph.
 *
 * RULE: definitions describe stable mechanisms, not figures that move annually.
 */

export interface GlossaryTerm {
  slug: string;
  term: string;
  expansion?: string;
  short: string;
  long: string;
  category: 'US Tax' | 'UK Tax' | 'Cross-Border' | 'Reporting' | 'Entity & Business' | 'Property & Estate';
  related?: { label: string; href: string }[];
  sameAs?: string[];
  /** Extra plain-English sections shown under the main definition. */
  sections?: { heading: string; body: string[] }[];
  /** Official pages the figures and rules on this entry were checked against. */
  sources?: { label: string; href: string }[];
  /** Month the entry was last checked against its sources, e.g. 'November 2026'. */
  checked?: string;
  /** ISO date of the last substantive edit. Shown in the byline and sent as dateModified. */
  updated?: string;
  /** Short questions and answers shown under the entry and published as FAQ schema. */
  faqs?: { q: string; a: string }[];
  /**
   * Set when this entry covers the same term as another entry. The page stays
   * live at its URL, but its canonical points to the main entry and it is left
   * out of the sitemap and of listings, so search engines see one page per term.
   */
  canonicalSlug?: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: 'fbar',
    term: 'FBAR',
    expansion: 'Report of Foreign Bank and Financial Accounts (FinCEN Form 114)',
    short:
      'The FBAR is an annual US report of foreign financial accounts, required when the combined balance of all your non-US accounts exceeds $10,000 at any point in the year. It is filed with FinCEN, separately from your tax return.',
    long:
      'A US person — citizen, green card holder, or resident — must file an FBAR (FinCEN Form 114) when their foreign accounts together exceed $10,000 at any moment during the calendar year. It is an aggregate test, not per-account, and includes accounts you have signature authority over even if you do not own them. The FBAR is filed electronically with the Financial Crimes Enforcement Network through the BSA E-Filing System, not with the IRS, and is due 15 April with an automatic extension to 15 October.',
    category: 'Reporting',
    related: [
      { label: 'Form 8938 (glossary)', href: '/resources/glossary/form-8938' },
      { label: 'Compare: FBAR vs Form 8938', href: '/resources/compare/fbar-vs-form-8938' },
      { label: 'Do I need to file an FBAR?', href: '/resources/blog/do-i-need-to-file-an-fbar' },
      { label: 'FBAR filing service', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'Delinquent FBAR penalty estimator', href: '/resources/calculators/delinquent-fbar-penalty' },
    ],
  },
  {
    slug: 'fatca',
    term: 'FATCA',
    expansion: 'Foreign Account Tax Compliance Act',
    short:
      'FATCA is a US law requiring US taxpayers to report specified foreign financial assets on Form 8938, and requiring foreign financial institutions to report US-held accounts to the IRS. Its individual reporting thresholds are higher than the FBAR threshold.',
    long:
      'FATCA has two arms: individuals report specified foreign financial assets (accounts plus assets like foreign stock and partnership interests) on Form 8938 when they exceed residency-based thresholds, and foreign banks report their US account holders to the IRS. For Americans living abroad the Form 8938 thresholds are much higher than the FBAR threshold of $10,000 — broadly starting at $200,000 for a single filer at year-end. FATCA and FBAR are independent: meeting one does not satisfy the other.',
    category: 'Reporting',
    related: [
      { label: 'FATCA compliance service', href: '/services/us-expat-tax/fatca-compliance' },
      { label: 'Form 8938', href: '/resources/glossary/form-8938' },
      { label: 'Compare: FBAR vs Form 8938', href: '/resources/compare/fbar-vs-form-8938' },
      { label: 'Do I need to file an FBAR?', href: '/resources/blog/do-i-need-to-file-an-fbar' },
    ],
    sameAs: ['https://www.irs.gov/businesses/corporations/foreign-account-tax-compliance-act-fatca', 'https://www.irs.gov/forms-pubs/about-form-8938'],
  },
  {
    slug: 'form-8938',
    term: 'Form 8938',
    expansion: 'Statement of Specified Foreign Financial Assets',
    short:
      'Form 8938 is the IRS form used to report specified foreign financial assets under FATCA. It is filed with your tax return when your foreign assets exceed thresholds that depend on your filing status and whether you live abroad.',
    long:
      'Form 8938 captures a broader range of assets than the FBAR — not just accounts, but also directly held foreign stock, partnership interests, and similar. For Americans abroad the thresholds are broadly $200,000 (single, year-end) or $300,000 (single, any time), and $400,000 / $600,000 for married couples filing jointly. It is filed with your annual Form 1040, unlike the FBAR which goes to FinCEN. Some assets must be reported on both.',
    category: 'Reporting',
    related: [
      { label: 'Compare: FBAR vs Form 8938', href: '/resources/compare/fbar-vs-form-8938' },
      { label: 'FATCA compliance service', href: '/services/us-expat-tax/fatca-compliance' },
      { label: 'Form 8938 explained', href: '/resources/forms/form-8938' },
      { label: 'FBAR vs FATCA and Form 8938 for UK expats', href: '/resources/blog/fbar-vs-fatca-form-8938-uk-expats' },
      { label: 'FBAR (glossary)', href: '/resources/glossary/fbar' },
      { label: 'FATCA (glossary)', href: '/resources/glossary/fatca' },
    ],
    sections: [
      {
        "heading": "The thresholds",
        "body": [
          "If you live abroad and do not file a joint return, you file Form 8938 when your specified foreign financial assets are worth more than $200,000 on the last day of the tax year, or more than $300,000 at any time during it. For a married couple filing jointly who live abroad, the figures are $400,000 and $600,000.",
          "The thresholds are much lower if you live in the United States: more than $50,000 on the last day of the year or more than $75,000 at any time, and $100,000 and $150,000 for a joint return. This matters in the year you move, because which set applies depends on whether you meet the IRS test for living abroad."
        ]
      },
      {
        "heading": "Penalty for not filing",
        "body": [
          "The penalty for a late or incomplete Form 8938 is $10,000. If the form is still not filed 90 days after the IRS sends a notice, a further $10,000 is charged for each 30 days, up to a maximum of $50,000 on top."
        ]
      },
      {
        "heading": "How it sits beside the FBAR",
        "body": [
          "Form 8938 goes to the IRS with your tax return. The FBAR goes to FinCEN and has its own $10,000 threshold. Filing one does not replace the other, and many Americans in the UK with pensions, savings and investments have to file both."
        ]
      },
      {
        "heading": "What counts and what does not",
        "body": [
          "The form covers financial accounts held at a bank or other financial institution outside the United States, shares and securities issued by a non-US person that you hold outside an account, an interest in a foreign entity, and a financial contract where the issuer or the other party is not a US person.",
          "Some things people expect to report are not on the list. Foreign property you own directly, whether your home or a rental, is not reported. Nor is foreign currency you hold directly, gold or other precious metals you hold directly, or your right to a state pension or similar benefit from a foreign government. If you hold property through a foreign company or other entity, it is your interest in that entity that is reported."
        ]
      },
      {
        "heading": "UK pensions on Form 8938",
        "body": [
          "An interest in a foreign pension plan is a specified foreign financial asset. Once your total is over the threshold, each UK workplace or personal pension goes on the form. The value to use is the fair market value of your interest in the plan on the last day of the year.",
          "If you cannot readily find that value and the plan paid you nothing in the year, the IRS says to treat the value as zero. If it did pay you, the value is the amount paid to you during the year."
        ]
      },
      {
        "heading": "If you do not have to file a tax return",
        "body": [
          "Form 8938 only exists as part of an income tax return. If you do not have to file a return for the year, you do not file Form 8938, even if your foreign assets are above the threshold. The FBAR is a separate report with its own rules, so this exception does not carry across to it."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Do I need to file Form 8938?",
        "href": "https://www.irs.gov/businesses/corporations/do-i-need-to-file-form-8938-statement-of-specified-foreign-financial-assets"
      },
      {
        "label": "IRS: International information reporting penalties",
        "href": "https://www.irs.gov/payments/international-information-reporting-penalties"
      },
      {
        "label": "IRS: Basic questions and answers on Form 8938",
        "href": "https://www.irs.gov/businesses/corporations/basic-questions-and-answers-on-form-8938"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'Do I report my UK home on Form 8938?',
        a: 'No. Foreign property you own directly is not a specified foreign financial asset, so a home or rental property in the UK is not reported on Form 8938. If the property is owned through a company or other entity, your interest in that entity is reported instead.',
      },
      {
        q: 'Do UK pensions go on Form 8938?',
        a: 'Yes, once your specified foreign financial assets are over the threshold. An interest in a foreign pension plan is reported at the fair market value of your interest on the last day of the tax year. A right to a state pension from a foreign government is not reported.',
      },
      {
        q: 'If I file an FBAR, do I still need Form 8938?',
        a: 'Yes, if you meet the Form 8938 threshold. They are separate filings. Form 8938 goes to the IRS with your tax return and the FBAR goes to FinCEN, and filing one does not remove the duty to file the other.',
      },
    ],
  },
  {
    slug: 'feie',
    term: 'FEIE',
    expansion: 'Foreign Earned Income Exclusion (Form 2555)',
    short:
      'The Foreign Earned Income Exclusion lets qualifying Americans abroad exclude a capped amount of foreign earned income from US tax. It is claimed on Form 2555 and requires meeting either the bona fide residence or physical presence test.',
    long:
      'The FEIE allows US citizens and residents living abroad to exclude foreign earned income (wages and self-employment income, not investment income) up to an annually-adjusted cap. You qualify by meeting either the bona fide residence test or the physical presence test (330 full days abroad in a 12-month period). The FEIE often competes with the Foreign Tax Credit; in a high-tax country like the UK, the Foreign Tax Credit is frequently the better choice, and the two interact in ways that need modelling.',
    category: 'US Tax',
    related: [
      { label: 'FEIE or Foreign Tax Credit?', href: '/resources/blog/feie-or-foreign-tax-credit-uk' },
      { label: 'FEIE service', href: '/services/us-expat-tax/foreign-earned-income-exclusion' },
      { label: 'Form 2555 explained', href: '/resources/forms/form-2555' },
    ],
  },
  {
    slug: 'foreign-tax-credit',
    term: 'Foreign Tax Credit',
    expansion: 'FTC (Form 1116)',
    short:
      'The Foreign Tax Credit gives US taxpayers a dollar-for-dollar credit against US tax for income tax paid to another country, preventing double taxation. It is claimed on Form 1116 and is often the best relief for Americans in high-tax countries like the UK.',
    long:
      'The FTC credits foreign income tax you have paid against the US tax on the same income, so the same income is not fully taxed twice. For Americans in the UK — where tax rates are often comparable to or higher than US rates — the FTC frequently reduces US tax to little or nothing, and can generate excess credits that carry to other years. It is usually contrasted with the FEIE; the right choice depends on income type, level, and future plans.',
    category: 'US Tax',
    related: [
      { label: 'Compare: Foreign Tax Credit vs US–UK Tax Treaty', href: '/resources/compare/foreign-tax-credit-vs-tax-treaty' },
      { label: 'FEIE or Foreign Tax Credit?', href: '/resources/blog/feie-or-foreign-tax-credit-uk' },
      { label: 'Foreign Tax Credit service', href: '/services/us-expat-tax/foreign-tax-credit' },
      { label: 'Form 1116 explained', href: '/resources/forms/form-1116' },
    ],
  },
  {
    slug: 'streamlined-filing',
    term: 'Streamlined Filing Compliance Procedures',
    short:
      'The Streamlined Procedures are an IRS amnesty programme letting US taxpayers who failed to file returns or FBARs non-wilfully catch up, without the usual late-filing penalties where the conditions are met, by filing a limited number of back years and a certification of non-wilful conduct.',
    long:
      'Designed for taxpayers whose failure to file was non-wilful (they simply did not know), the Streamlined Procedures require filing three years of amended/late returns and six years of FBARs, plus a certification explaining the non-wilful conduct. The offshore version (for those living abroad) generally carries no penalties; the domestic version carries a reduced penalty. Coming forward before the IRS makes contact preserves eligibility.',
    category: 'US Tax',
    related: [
      { label: 'Compare: Streamlined Filing vs Delinquent FBAR', href: '/resources/compare/streamlined-filing-vs-delinquent-fbar' },
      { label: 'Havent filed US taxes living in the UK?', href: '/resources/blog/havent-filed-us-taxes-living-in-uk' },
      { label: 'Streamlined Filing service', href: '/services/us-expat-tax/streamlined-filing' },
      { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility' },
      { label: 'Late and unfiled US tax returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
    ],
  },
  {
    slug: 'gilti',
    term: 'GILTI',
    expansion: 'Global Intangible Low-Taxed Income',
    short:
      'GILTI is a US anti-deferral rule that can tax a US owner currently on the profits of a controlled foreign corporation, rather than only when distributed. It commonly affects Americans who own UK limited companies.',
    long:
      'GILTI was introduced to discourage shifting profit into low-taxed foreign companies. For a US citizen owning a UK limited company (a controlled foreign corporation), it can mean US tax on the company profits even if nothing is paid out. Elections such as Section 962 and high-tax exclusions can mitigate it. Note that under recent US legislation the GILTI regime is being renamed and revised (to NCTI) for tax years beginning after 31 December 2025 — the mechanism persists under the new label.',
    category: 'Entity & Business',
    related: [
      { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471' },
      { label: 'GILTI / NCTI for Americans with UK companies', href: '/resources/blog/gilti-ncti-rules-americans-uk-companies' },
      { label: 'Section 962 election explained', href: '/resources/blog/section-962-election-explained' },
      { label: 'Check-the-box election (glossary)', href: '/resources/glossary/check-the-box' },
    ],
  },
  {
    slug: 'ncti',
    term: 'NCTI',
    expansion: 'Net CFC Tested Income',
    short:
      'NCTI is the renamed and revised successor to GILTI for US tax years beginning after 31 December 2025. It continues to tax US owners on a controlled foreign corporation income, with adjusted mechanics.',
    long:
      'Under the One Big Beautiful Bill Act, the GILTI regime is being relabelled as Net CFC Tested Income (NCTI) and revised for tax years beginning after 31 December 2025. The core idea — current US taxation of a controlled foreign corporation tested income — survives, but some of the calculation changes. Americans with UK companies should plan on current-year inclusion continuing under the new name.',
    category: 'Entity & Business',
    related: [
      { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471' },
      { label: 'GILTI / NCTI for Americans with UK companies', href: '/resources/blog/gilti-ncti-rules-americans-uk-companies' },
    ],
  },
  {
    slug: 'cfc',
    term: 'CFC',
    expansion: 'Controlled Foreign Corporation',
    short:
      'A CFC is a foreign company more than 50% owned by US persons. US owners of a CFC face anti-deferral rules (like GILTI/NCTI and Subpart F) and information reporting on Form 5471. A US-owned UK limited company is usually a CFC.',
    long:
      'When US persons own more than half of a foreign corporation, it is a controlled foreign corporation, and the US applies anti-deferral rules so its owners can be taxed currently on certain income rather than only on distribution. For an American running a UK limited company, CFC status typically brings Form 5471 filing and GILTI/NCTI exposure, which is why incorporation decisions must be modelled across both tax systems.',
    category: 'Entity & Business',
    related: [
      { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471' },
      { label: 'Running a UK limited company as a US citizen', href: '/resources/blog/running-a-uk-limited-company-as-a-us-citizen' },
      { label: 'Form 5471 explained', href: '/resources/blog/form-5471-explained-americans-uk' },
      { label: 'Check-the-box election (glossary)', href: '/resources/glossary/check-the-box' },
    ],
  },
  {
    slug: 'form-5471',
    term: 'Form 5471',
    expansion: 'Information Return of US Persons With Respect to Certain Foreign Corporations',
    short:
      'Form 5471 is an IRS information return that US owners, officers, or directors of certain foreign corporations must file. Failure to file carries a penalty starting at $10,000 per form per year.',
    long:
      'Form 5471 reports a US person interest in a foreign corporation, including a US-owned UK limited company. It is detailed, with several schedules depending on the filer category, and its non-filing penalty starts at $10,000 per form per year — among the steepest information-return penalties. It is informational, but it carries the GILTI/NCTI and Subpart F calculations that can create actual tax.',
    category: 'Entity & Business',
    related: [
      { label: 'Form 5471 explained', href: '/resources/blog/form-5471-explained-americans-uk' },
      { label: 'Form 5471 service', href: '/services/us-expat-tax/form-5471' },
      { label: 'Running a UK limited company as a US citizen', href: '/resources/blog/running-a-uk-limited-company-as-a-us-citizen' },
      { label: 'Do US citizens report a UK limited company?', href: '/resources/blog/do-us-citizens-report-uk-limited-company' },
      { label: 'Controlled foreign corporation (glossary)', href: '/resources/glossary/cfc' },
      { label: 'Check-the-box election (glossary)', href: '/resources/glossary/check-the-box' },
    ],
    sections: [
      {
        "heading": "Who has to file",
        "body": [
          "The instructions set out five categories of filer. In broad terms they cover a US citizen or resident who is an officer or director of a foreign company when a US person acquires a 10% stake, a US person whose own holding crosses the 10% mark, a US person who controls the company by holding more than 50% of the votes or value, and US shareholders of a controlled foreign corporation.",
          "An American who owns all of a UK limited company will normally fall into the control and controlled foreign corporation categories, which carry the fullest set of schedules. More than one category can apply to the same person in the same year."
        ]
      },
      {
        "heading": "How and when it is filed",
        "body": [
          "Form 5471 is not sent in on its own. It is attached to your income tax return and is due when that return is due, including extensions."
        ]
      },
      {
        "heading": "Penalty for not filing",
        "body": [
          "The penalty is $10,000 for each late or incomplete form. If it is still outstanding 90 days after the IRS sends a notice, a further $10,000 is charged for each 30 days, up to a maximum of $50,000 on top."
        ]
      },
      {
        "heading": "A company with no profit is still reported",
        "body": [
          "The filing rules look at who owns, controls or runs the company. They do not look at whether it traded or made a profit. A UK limited company that was set up and then left unused can still mean a Form 5471 each year for its American owner.",
          "For a company that counts as dormant, an IRS procedure (Revenue Procedure 92-70) allows a summary filing in which only the first page of the form is completed."
        ]
      },
      {
        "heading": "What the form asks for",
        "body": [
          "The form is built from schedules. Between them they cover the company's shareholders, its income statement, its balance sheet and its dealings with its owners. The income statement is reported in the company's own currency under US accounting rules, and the balance sheet in US dollars.",
          "That means UK accounts prepared for Companies House cannot simply be copied across. They are the starting point, and the figures are then restated for the US form."
        ]
      },
      {
        "heading": "Effect on foreign tax credits",
        "body": [
          "Missing the form can cost more than the fixed penalty. The foreign taxes available for credit can be reduced by 10%, with a further reduction if the form is still outstanding 90 days or more after an IRS notice."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Instructions for Form 5471",
        "href": "https://www.irs.gov/instructions/i5471"
      },
      {
        "label": "IRS: International information reporting penalties",
        "href": "https://www.irs.gov/payments/international-information-reporting-penalties"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'Do I need to file Form 5471 if my UK company is dormant?',
        a: 'Usually yes. The requirement depends on your ownership or role, not on whether the company traded. For a company that meets the IRS definition of dormant, Revenue Procedure 92-70 allows a summary filing with only page 1 of the form completed.',
      },
      {
        q: 'When is Form 5471 due?',
        a: 'It is attached to your income tax return and is due on the same date as that return, including any extension. It is not filed on its own.',
      },
      {
        q: 'What is the penalty for not filing Form 5471?',
        a: '$10,000 for each company for each annual accounting period. If the form is still missing 90 days after an IRS notice, a further $10,000 is charged for each 30 days, up to $50,000 more. The foreign taxes available for credit can also be reduced by 10%.',
      },
    ],
  },
  {
    slug: 'check-the-box',
    term: 'Check-the-Box Election',
    expansion: 'Entity Classification Election (Form 8832)',
    short:
      'The check-the-box election lets the owner of an eligible foreign entity choose how it is treated for US tax — as a corporation or as a disregarded/pass-through entity. It can simplify or worsen a US owner position depending on the facts.',
    long:
      'By filing Form 8832, an eligible entity such as a UK limited company can elect to be disregarded for US purposes, so its income flows directly onto the owner return rather than being taxed under the corporate/CFC rules. This can avoid GILTI complexity but creates other consequences — self-employment tax exposure, a deemed liquidation on election, and a 60-month lock-in. It is a powerful but double-edged tool that should be modelled before filing.',
    category: 'Entity & Business',
    related: [
      { label: 'US LLC filings for UK owners', href: '/services/us-expat-tax/us-llc-uk-owners' },
      { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471' },
      { label: 'Check-the-box election for a UK company', href: '/resources/blog/check-the-box-election-uk-limited-company' },
    ],
    sections: [
      {
        "heading": "The starting position for a UK company",
        "body": [
          "If no election is made, a foreign entity whose members all have limited liability is treated as a corporation for US tax. A UK public limited company is on the IRS list of entities that are always corporations, so it cannot make the election at all."
        ]
      },
      {
        "heading": "Timing",
        "body": [
          "The election is made on Form 8832. It cannot take effect more than 75 days before the date the form is filed, or more than 12 months after it. Relief for a late election is available where there is reasonable cause and the request is made within 3 years and 75 days of the date you want it to take effect."
        ]
      },
      {
        "heading": "The 60 month rule",
        "body": [
          "Once an entity has elected to change its classification, it generally cannot change it again by election for 60 months. In practice the decision should be treated as a long-term one."
        ]
      },
      {
        "heading": "Paperwork afterwards",
        "body": [
          "A copy of Form 8832 is attached to the entity's federal tax or information return for the year of the election."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Form 8832 and its instructions",
        "href": "https://www.irs.gov/pub/irs-pdf/f8832.pdf"
      }
    ],
    checked: 'November 2026',
  },
  {
    slug: 'section-962-election',
    term: 'Section 962 Election',
    short:
      'A Section 962 election lets an individual US shareholder of a controlled foreign corporation be taxed on GILTI/Subpart F income at corporate rates, and claim a credit for foreign corporate tax — often reducing the US tax on a UK company profits.',
    long:
      'Individuals are not normally entitled to the corporate-level foreign tax credit on a CFC income, which can make GILTI expensive. A Section 962 election lets the individual be taxed as if a corporation for that income, accessing the lower corporate rate and a deemed-paid foreign tax credit for the UK corporation tax already paid. It often reduces or eliminates the US GILTI charge for Americans with profitable UK companies, but adds complexity and a second layer of tax on later distributions.',
    category: 'Entity & Business',
    related: [
      { label: 'Section 962 election explained', href: '/resources/blog/section-962-election-explained' },
      { label: 'Form 5471', href: '/resources/glossary/form-5471' },
      { label: 'Form 5471 filing for US owners', href: '/services/us-expat-tax/form-5471' },
    ],
    sections: [
      {
        "heading": "Who can make it",
        "body": [
          "Only an individual who is a US shareholder of a controlled foreign corporation can make the election. For most of our clients that means a US citizen or green card holder who owns 10% or more of a UK limited company that is controlled by US shareholders."
        ]
      },
      {
        "heading": "What it changes",
        "body": [
          "The income the US already attributes to you from the company is taxed as if a US corporation had received it. That gives you the corporate rate, and it lets you count the UK Corporation Tax the company paid as a credit against the US charge.",
          "Without the election an individual generally cannot use the company's UK tax in this way, which is why the same profit can end up taxed in both countries."
        ]
      },
      {
        "heading": "The cost: later distributions",
        "body": [
          "The election does not make the profit tax-free for good. When the company later pays those earnings out to you, the distribution is taxed to the extent it is more than the US tax you already paid under the election. For some owners the election is partly a matter of timing, so it has to be looked at alongside your plans for dividends."
        ]
      },
      {
        "heading": "How and when it is made",
        "body": [
          "The election is made for one tax year at a time, with your US return for that year. Once made for a year it can only be withdrawn with IRS consent. Because it is yearly, it can be used in the years it helps and left out in the years it does not."
        ]
      },
      {
        "heading": "What it does not remove",
        "body": [
          "The election changes how the income is taxed. It does not remove the reporting. Form 5471 for the company is still required, and the earnings, credits and later distributions have to be tracked from year to year."
        ]
      }
    ],
    sources: [
      {
        "label": "26 U.S.C. 962: Election by individuals to be subject to tax at corporate rates",
        "href": "https://www.law.cornell.edu/uscode/text/26/962"
      }
    ],
    checked: 'December 2026',
  },
  {
    slug: 'pfic',
    term: 'PFIC',
    expansion: 'Passive Foreign Investment Company',
    short:
      'A PFIC is a foreign pooled investment — most non-US mutual funds, ETFs, and many investment-style accounts. US owners face punitive tax and complex Form 8621 reporting, which is why non-US funds (including many held in ISAs) are problematic for Americans.',
    long:
      'The PFIC rules impose a harsh default tax regime (with interest charges) and onerous Form 8621 reporting on US owners of foreign pooled investments. Because most UK funds, investment trusts, and fund-based ISAs are PFICs, Americans in the UK are frequently caught — a UK-tax-efficient ISA can be a US tax problem. Elections (QEF or mark-to-market) can soften the treatment but require information UK funds rarely provide.',
    category: 'US Tax',
    related: [
      { label: 'Why is my ISA a problem for US taxes?', href: '/resources/blog/why-is-my-isa-a-problem-for-us-taxes' },
      { label: 'Form 8621 explained', href: '/resources/forms/form-8621' },
    ],
  },
  {
    slug: 'totalization-agreement',
    term: 'Totalization Agreement',
    short:
      'The US–UK Totalization Agreement prevents you paying social security taxes to both countries on the same earnings. It assigns your social security liability to one country, generally based on where you work, evidenced by a certificate of coverage.',
    long:
      'Without coordination, a cross-border worker could owe US Social Security/Medicare and UK National Insurance on the same income. The Totalization Agreement assigns coverage to one system — generally the country where you physically work, with exceptions for detached/posted workers — and a certificate of coverage proves which applies. For the self-employed, liability usually follows the country of residence, so a US citizen self-employed in the UK typically pays UK National Insurance, not US self-employment tax.',
    category: 'Cross-Border',
    related: [
      { label: 'Self-employed in the UK: US tax obligations', href: '/resources/blog/self-employed-in-uk-us-tax-obligations' },
      { label: 'National Insurance (glossary)', href: '/resources/glossary/national-insurance' },
      { label: 'Schedule SE (glossary)', href: '/resources/glossary/schedule-se' },
      { label: 'Form 8833 (glossary)', href: '/resources/glossary/form-8833' },
      { label: 'US–UK tax treaty service', href: '/services/us-expat-tax/us-uk-tax-treaty' },
    ],
    sections: [
      {
        "heading": "If you are self-employed",
        "body": [
          "For the self-employed, cover follows where you live. A self-employed person who lives in the UK is covered by the UK system, and one who lives in the United States is covered by the US system."
        ]
      },
      {
        "heading": "The certificate of coverage",
        "body": [
          "A certificate of coverage is the proof that you are exempt from contributions in the other country. If you are covered in the UK, the certificate comes from HM Revenue and Customs and can be requested online through GOV.UK.",
          "A self-employed person relying on the exemption attaches a copy of the certificate to their US tax return every year. US employers keep the certificate on file in case the IRS asks for it."
        ]
      },
      {
        "heading": "No Form 8833 for this",
        "body": [
          "Relying on the Totalization Agreement is one of the treaty claims the IRS does not ask you to disclose on Form 8833."
        ]
      },
      {
        "heading": "Counting work in both countries toward a pension",
        "body": [
          "The agreement also helps people who have worked in both countries but not long enough in one of them to qualify for a pension there. If you have at least six US credits, which is about a year and a half of work, your UK contribution record can be counted to help you qualify for a US benefit.",
          "It works the other way too. With at least one year of UK coverage, your US credits can be counted toward the UK basic pension."
        ]
      },
      {
        "heading": "No foreign tax credit for contributions",
        "body": [
          "Social security contributions paid to a country that has an agreement with the United States cannot be claimed as a foreign tax credit or as a deduction on a US return. The UK is one of those countries, so National Insurance does not reduce your US income tax."
        ]
      }
    ],
    sources: [
      {
        "label": "US Social Security Administration: Totalization Agreement with the United Kingdom",
        "href": "https://www.ssa.gov/international/Agreement_Pamphlets/uk.html"
      },
      {
        "label": "IRS: Form 8833 and its instructions",
        "href": "https://www.irs.gov/pub/irs-pdf/f8833.pdf"
      },
      {
        "label": "IRS Publication 514: Foreign Tax Credit for Individuals",
        "href": "https://www.irs.gov/publications/p514"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'I am self-employed and live in the UK. Do I pay US self-employment tax?',
        a: 'Under the agreement, a self-employed person who lives in the UK is covered by the UK system. You pay UK National Insurance and attach a copy of your certificate of coverage to your US tax return each year to show you are exempt from US self-employment tax.',
      },
      {
        q: 'Who issues a certificate of coverage?',
        a: 'If you are covered by the UK system, HM Revenue and Customs issues it. Employers and self-employed people request it, and the request can be made online or by post.',
      },
      {
        q: 'Can I claim UK National Insurance as a foreign tax credit?',
        a: 'No. A foreign tax credit or deduction is not allowed for social security contributions paid to a country that has a social security agreement with the United States, and the UK has one.',
      },
    ],
  },
  {
    slug: 'us-uk-tax-treaty',
    term: 'US–UK Income Tax Treaty',
    short:
      'The US–UK income tax treaty allocates taxing rights over cross-border income (wages, pensions, dividends, business profits) between the two countries and provides mechanisms to relieve double taxation. It is separate from the estate and gift tax treaty.',
    long:
      'The income tax treaty sets rules for which country taxes particular income first and how relief is given, covering pensions, dividends, interest, royalties, employment, and business profits. For US citizens, the treaty saving clause preserves the US right to tax its citizens on worldwide income, which limits some treaty benefits and is why claims often require Form 8833. A separate 1978 treaty governs estate and gift tax.',
    category: 'Cross-Border',
    related: [
      { label: 'Form 8833 (glossary)', href: '/resources/glossary/form-8833' },
      { label: 'Totalization Agreement (glossary)', href: '/resources/glossary/totalization-agreement' },
      { label: 'Compare: Foreign Tax Credit vs US–UK Tax Treaty', href: '/resources/compare/foreign-tax-credit-vs-tax-treaty' },
      { label: 'US–UK tax treaty service', href: '/services/us-expat-tax/us-uk-tax-treaty' },
      { label: 'Do I pay US tax on my UK pension?', href: '/resources/blog/do-i-pay-us-tax-on-my-uk-pension' },
      { label: 'W-8BEN explained for UK residents', href: '/resources/blog/w-8ben-explained-for-uk-residents' },
    ],
  },
  {
    slug: 'saving-clause',
    term: 'Saving Clause',
    short:
      'The saving clause in the US–UK tax treaty preserves the US right to tax its citizens and residents as if much of the treaty did not exist. It is why being American limits many treaty benefits that would otherwise reduce US tax.',
    long:
      'Most US tax treaties contain a saving clause stating the US may tax its citizens and residents on worldwide income regardless of the treaty, subject to specific exceptions. In practice this means a US citizen in the UK often cannot use treaty provisions to escape US tax on items the treaty would otherwise assign to the UK — the citizenship-based US tax system reaches through. Exceptions exist, and claiming them typically requires disclosure on Form 8833.',
    category: 'Cross-Border',
    related: [
      { label: 'Form 8833 (glossary)', href: '/resources/glossary/form-8833' },
      { label: 'Is the 25% UK lump sum taxable in the US?', href: '/resources/blog/is-the-25-percent-uk-lump-sum-taxable-in-the-us' },
    ],
  },
  {
    slug: 'form-8833',
    term: 'Form 8833',
    expansion: 'Treaty-Based Return Position Disclosure',
    short:
      'Form 8833 discloses to the IRS that you are taking a tax position based on a treaty. It is required for certain treaty claims, and failing to file it when required can carry a $1,000 penalty for individuals.',
    long:
      'When a taxpayer relies on a treaty to reduce or modify their US tax in specified situations, the position must be disclosed on Form 8833. Not every treaty benefit requires it, but where it does and the form is omitted, a penalty (generally $1,000 for individuals) can apply. Because the saving clause complicates US-citizen treaty claims, Form 8833 frequently appears in cross-border returns taking less-conservative positions.',
    category: 'Cross-Border',
    related: [
      { label: 'Green card holders in the UK', href: '/who-we-help/green-card-holders-in-uk' },
      { label: 'Is the 25% UK lump sum taxable in the US?', href: '/resources/blog/is-the-25-percent-uk-lump-sum-taxable-in-the-us' },
      { label: 'The US–UK tax treaty explained', href: '/resources/blog/us-uk-tax-treaty-explained' },
      { label: 'US–UK tax treaty (glossary)', href: '/resources/glossary/us-uk-tax-treaty' },
      { label: 'Saving clause (glossary)', href: '/resources/glossary/saving-clause' },
      { label: 'Green card holder (glossary)', href: '/resources/glossary/green-card-holder' },
    ],
    sections: [
      {
        "heading": "When Form 8833 is needed",
        "body": [
          "You take a treaty-based return position when you say that a US tax treaty overrules or changes a rule in the Internal Revenue Code. When you do that, the position has to be disclosed on Form 8833, attached to your tax return, unless the IRS has waived reporting for that kind of claim."
        ]
      },
      {
        "heading": "When it is not needed",
        "body": [
          "The form's instructions waive reporting for several common claims. These include a treaty reducing or changing the tax on pensions, annuities, social security and other public pensions, on employment income, and on the income of students, trainees, teachers, artists and athletes. The effect of a Social Security Totalization Agreement is also waived.",
          "Whether a waiver covers your claim depends on exactly which treaty article you rely on and how, so it is worth checking before leaving the form off."
        ]
      },
      {
        "heading": "Dual residents and green card holders",
        "body": [
          "If you are resident in both countries under each country's own law and the treaty tie-breaker treats you as a UK resident, you can claim treaty benefits as a UK resident. For that period you file Form 1040-NR with Form 8833 attached.",
          "There is a catch for long-term green card holders. If you have held a green card in at least 8 of the last 15 tax years and claim to be resident in the other country under the treaty, you are treated as having ended your US residency. That can bring the expatriation rules into play and a Form 8854 filing."
        ]
      },
      {
        "heading": "Penalty for leaving it off",
        "body": [
          "The penalty for failing to disclose a position that should have been reported is $1,000 for each failure, or $10,000 for a C corporation."
        ]
      },
      {
        "heading": "Positions that must be disclosed",
        "body": [
          "The instructions list the claims that always need the form. They include saying that your residence is decided by a treaty and not by the Code, that a treaty changes where an item of income or a deduction comes from, that a treaty gives a credit for a foreign tax the Code would not allow, and that a treaty reduces or changes the tax on a gain from US real property."
        ]
      },
      {
        "heading": "What the form asks for",
        "body": [
          "The form asks for the treaty country and the article you rely on, the Code provision the treaty overrules or changes, and the name and US address of the payer of the income where there is one. You then explain the position, with a short summary of the facts and the nature and amount of the income involved."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Form 8833 and its instructions",
        "href": "https://www.irs.gov/pub/irs-pdf/f8833.pdf"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'Do I need Form 8833 to rely on the Totalization Agreement?',
        a: 'No. The instructions waive reporting where a Social Security Totalization Agreement reduces or changes a taxpayer\'s income.',
      },
      {
        q: 'Do I need Form 8833 if I claim UK residence under the treaty tie-breaker?',
        a: 'Yes. A claim that your residence is decided under a treaty is one of the positions the instructions say must be disclosed. A dual resident who makes that claim files Form 1040-NR with Form 8833 attached.',
      },
      {
        q: 'What is the penalty for not filing Form 8833?',
        a: '$1,000 for each failure to disclose a position that should have been reported, or $10,000 for a C corporation.',
      },
    ],
  },
  {
    slug: 'section-121-exclusion',
    term: 'Section 121 Exclusion',
    expansion: 'Main Home Sale Exclusion',
    short:
      'Section 121 lets a US taxpayer exclude up to $250,000 of gain ($500,000 for a married couple) on the sale of a main home. It applies to a foreign home but is capped — unlike UK Private Residence Relief, which can be unlimited.',
    long:
      'The Section 121 exclusion shelters gain on the sale of a main residence if you owned and used it as your main home for at least two of the five years before sale. It applies to a US citizen UK home, but the cap ($250,000 single / $500,000 married) means a large gain the UK exempts fully under Private Residence Relief can still be partly US-taxable — and if no UK tax was due, there may be no foreign tax credit to offset it.',
    category: 'Property & Estate',
    related: [
      { label: 'Selling a UK home as a US citizen', href: '/resources/blog/selling-uk-home-as-us-citizen' },
      { label: 'Section 988 and a sterling mortgage', href: '/resources/blog/section-988-mortgage-currency-gain' },
    ],
  },
  {
    slug: 'private-residence-relief',
    term: 'Private Residence Relief',
    expansion: 'PRR',
    short:
      'Private Residence Relief is a UK relief that can exempt the entire gain on your main home from UK Capital Gains Tax, with no monetary cap. Its US counterpart, the Section 121 exclusion, is capped — creating a common cross-border mismatch.',
    long:
      'PRR removes UK Capital Gains Tax on the gain from a property that has been your only or main residence throughout ownership, often exempting the whole gain. Because there is no cap, a UK main-home sale can be entirely UK-tax-free. For an American, the US Section 121 exclusion is capped, so the same sale can produce US tax above the cap with no UK tax to credit — the single most common UK-property surprise for US citizens.',
    category: 'Property & Estate',
    related: [
      { label: 'Selling a UK home as a US citizen', href: '/resources/blog/selling-uk-home-as-us-citizen' },
      { label: 'UK CGT vs US capital gains tax', href: '/resources/blog/uk-cgt-vs-us-capital-gains-tax-property' },
      { label: 'Section 988 and a sterling mortgage', href: '/resources/blog/section-988-mortgage-currency-gain' },
    ],
  },
  {
    slug: 'section-988',
    term: 'Section 988 Currency Gain',
    short:
      'Section 988 can tax the foreign-exchange gain when you repay or refinance a non-dollar mortgage. If the dollar strengthened since you borrowed, repaying a sterling mortgage can create a US-taxable gain as ordinary income — with no UK equivalent.',
    long:
      'Under Section 988, a foreign-currency mortgage is treated as a dollar liability fixed when taken out. If the dollar strengthens against the pound, you settle that dollar debt for fewer dollars and the IRS taxes the difference as ordinary income — even on a home sale otherwise covered by Section 121, and even on a simple remortgage. A currency loss on a personal-residence mortgage is generally non-deductible, making the rule one-directional against the taxpayer.',
    category: 'Property & Estate',
    related: [
      { label: 'The Section 988 mortgage currency-gain trap', href: '/resources/blog/section-988-mortgage-currency-gain' },
    ],
  },
  {
    slug: 'depreciation-recapture',
    term: 'Depreciation Recapture',
    short:
      'Depreciation recapture is US tax on the depreciation previously claimed (or claimable) on a rental property, charged at up to 25% when you sell. It applies even if the Section 121 exclusion shelters the rest of the gain.',
    long:
      'US rules require residential rental property to be depreciated, reducing taxable rental income each year. On sale, that depreciation is recaptured and taxed at up to 25%, separately from other relief. Because US rules treat depreciation as taken whether or not it was claimed, a landlord who never knowingly depreciated can still face recapture — getting neither the yearly deduction nor an escape from the charge.',
    category: 'Property & Estate',
    related: [
      { label: 'US tax on UK rental income', href: '/resources/blog/us-tax-on-uk-rental-income' },
    ],
  },
  {
    slug: 'long-term-resident-iht',
    term: 'Long-Term Resident (UK IHT)',
    short:
      'From 6 April 2025 the UK bases inheritance tax on long-term residence rather than domicile. Someone UK-resident for 10 of the previous 20 years is a long-term resident, exposed to UK inheritance tax on worldwide assets, with a 3–10 year tail after leaving.',
    long:
      'The UK replaced the domicile-based inheritance tax system with a residence-based one on 6 April 2025. A long-term resident — broadly UK-resident for 10 of the last 20 tax years — is within UK inheritance tax on worldwide assets, and a tail of between 3 and 10 years can keep that exposure running after departure. UK real estate remains within UK inheritance tax regardless of residence. The change significantly widened exposure for long-staying Americans.',
    category: 'Property & Estate',
    related: [
      { label: 'UK inheritance tax vs US estate tax', href: '/resources/blog/uk-inheritance-tax-vs-us-estate-tax' },
    ],
  },
  {
    slug: 'us-uk-estate-gift-tax-treaty',
    term: 'US–UK Estate and Gift Tax Treaty',
    short:
      'A separate treaty signed in 1978 and in force since 1979 (distinct from the income tax treaty) that allocates estate, gift, and inheritance tax rights between the US and UK using treaty-domicile tie-breakers. It survived the UK 2025 inheritance tax reforms.',
    long:
      'This treaty governs death and gift taxes, not income. It uses a treaty-specific concept of domicile to assign primary taxing rights and provide credits, preventing the same estate being fully taxed by both countries. For a US citizen who is not also a UK national, it can limit UK exposure and even shorten the post-2025 departure tail, though UK real estate generally stays within UK inheritance tax.',
    category: 'Property & Estate',
    related: [
      { label: 'The US–UK estate and gift tax treaty', href: '/resources/blog/us-uk-estate-gift-tax-treaty' },
    ],
  },
  {
    slug: 'domicile',
    term: 'Domicile',
    short:
      'Domicile is a general-law concept of your permanent home, historically central to UK tax. The UK moved inheritance tax off domicile to a residence test from 6 April 2025, though domicile still matters for the US–UK estate and gift tax treaty.',
    long:
      'Distinct from residence or nationality, domicile broadly reflects the country you regard as your permanent home. It long determined UK inheritance tax and the old non-dom income tax regime, both of which the UK reformed in 2025 in favour of residence-based tests. Domicile remains relevant for the US–UK estate and gift tax treaty, which uses its own treaty-domicile tie-breakers.',
    category: 'UK Tax',
    related: [
      { label: 'UK inheritance tax vs US estate tax', href: '/resources/blog/uk-inheritance-tax-vs-us-estate-tax' },
    ],
  },
  {
    slug: 'statutory-residence-test',
    term: 'Statutory Residence Test',
    expansion: 'SRT',
    short:
      'The Statutory Residence Test is the UK set of rules for deciding whether you are UK tax resident in a given tax year, based on days spent in the UK and connecting factors like work, home, and family ties.',
    long:
      'The SRT determines UK residence through automatic overseas tests, automatic UK tests, and a sufficient-ties test that weighs day-count against connections to the UK. Residence drives UK income tax, capital gains tax, and — since April 2025 — the inheritance tax long-term-resident clock. Because the outcome turns on precise day-counting and ties, it is easy to get wrong without care.',
    category: 'UK Tax',
    related: [
      { label: 'UK residence test calculator', href: '/resources/calculators/srt-residence' },
    ],
  },
  {
    slug: 'self-assessment',
    term: 'Self Assessment',
    short:
      'Self Assessment is the UK system for reporting income not taxed at source — including self-employment, rental, and foreign income — by filing an annual tax return with HMRC. The online deadline is 31 January following the tax year.',
    long:
      'UK taxpayers with income outside PAYE — the self-employed, landlords, higher earners, and those with foreign or investment income — report it through Self Assessment. The UK tax year runs 6 April to 5 April, and the online return and payment are due by the following 31 January. Americans in the UK often file both Self Assessment and a US return, coordinating the two via foreign tax credits.',
    category: 'UK Tax',
    related: [
      { label: 'National Insurance (glossary)', href: '/resources/glossary/national-insurance' },
      { label: 'Self Assessment service', href: '/services/uk-accounting/self-assessment' },
    ],
  },
  {
    slug: 'national-insurance',
    term: 'National Insurance',
    expansion: 'NI',
    short:
      'National Insurance is the UK social security contribution system, funding the state pension and certain benefits. For cross-border workers, the US–UK Totalization Agreement decides whether NI or US Social Security applies.',
    long:
      'NI is paid by employees, employers, and the self-employed to build entitlement to the UK state pension and some benefits. For someone working across both countries, the Totalization Agreement prevents double social-security charges by assigning liability to one system. A US citizen self-employed in the UK generally pays UK NI rather than US self-employment tax, evidenced by a certificate of coverage. Most self-employed people no longer pay Class 2 contributions; they are treated as paid once profits reach the small profits threshold.',
    category: 'UK Tax',
    related: [
      { label: 'Self-employed in the UK: US tax obligations', href: '/resources/blog/self-employed-in-uk-us-tax-obligations' },
      { label: 'Totalization Agreement (glossary)', href: '/resources/glossary/totalization-agreement' },
      { label: 'Self Assessment (glossary)', href: '/resources/glossary/self-assessment' },
      { label: 'Payroll service', href: '/services/uk-accounting/payroll' },
    ],
    sections: [
      {
        "heading": "Self-employed rates for 2026 to 2027",
        "body": [
          "If your profits are £7,105 or more, Class 2 contributions are treated as having been paid, which protects your National Insurance record without you paying them. If your profits are below £7,105 you do not have to pay anything, but you can choose to pay voluntary Class 2 contributions at £3.65 a week.",
          "Class 4 contributions are due on profits above £12,570. The rate is 6% on profits between £12,570 and £50,270, and 2% on profits above £50,270."
        ]
      },
      {
        "heading": "Proving which country you pay in",
        "body": [
          "If you work across both countries, the proof that you pay in the UK and not in the US is a certificate of coverage from HM Revenue and Customs. A self-employed American in the UK attaches a copy to their US tax return each year."
        ]
      },
      {
        "heading": "Employee and employer rates for 2026 to 2027",
        "body": [
          "Employees pay 8% on earnings between £242 and £967 a week, which is £12,570 to £50,270 a year, and 2% on earnings above that. Employers pay 15% on earnings above £96 a week, which is £5,000 a year.",
          "Eligible employers can reduce their bill with the Employment Allowance, which is £10,500 for 2026 to 2027."
        ]
      },
      {
        "heading": "National Insurance on a US tax return",
        "body": [
          "National Insurance cannot be claimed as a foreign tax credit or a deduction on a US return, because the UK has a social security agreement with the United States. UK income tax can be credited. National Insurance cannot.",
          "The years you pay in still count for something on the US side. Under the agreement, a UK contribution record can be counted to help you qualify for a US benefit once you have at least six US credits."
        ]
      }
    ],
    sources: [
      {
        "label": "GOV.UK: Self-employed National Insurance rates",
        "href": "https://www.gov.uk/self-employed-national-insurance-rates"
      },
      {
        "label": "US Social Security Administration: Totalization Agreement with the United Kingdom",
        "href": "https://www.ssa.gov/international/Agreement_Pamphlets/uk.html"
      },
      {
        "label": "GOV.UK: Rates and thresholds for employers 2026 to 2027",
        "href": "https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027"
      },
      {
        "label": "IRS Publication 514: Foreign Tax Credit for Individuals",
        "href": "https://www.irs.gov/publications/p514"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'Can I claim National Insurance as a foreign tax credit on my US return?',
        a: 'No. A foreign tax credit or deduction is not allowed for social security contributions paid to a country that has a social security agreement with the United States, and the UK has one.',
      },
      {
        q: 'Do I pay both National Insurance and US Social Security?',
        a: 'No. The US and UK have an agreement that assigns you to one system for the same work. An employee is generally covered where they work, and a self-employed person where they live. A certificate of coverage is the proof.',
      },
      {
        q: 'How much National Insurance does an employee pay in 2026 to 2027?',
        a: '8% on earnings between £12,570 and £50,270 a year and 2% on earnings above £50,270. The employer pays 15% on earnings above £5,000 a year.',
      },
    ],
  },
  {
    slug: 'corporation-tax',
    term: 'Corporation Tax',
    short:
      'UK Corporation Tax is the tax a UK limited company pays on its profits. For an American owner, the company profits may also be exposed to US tax under the CFC/GILTI rules, with the UK tax available as a credit.',
    long:
      'A UK limited company pays Corporation Tax on its trading profits, chargeable gains, and investment income. For a US-citizen owner, the same company is usually a controlled foreign corporation, so its profits can also trigger US tax under GILTI/NCTI — with the UK Corporation Tax generally creditable (especially via a Section 962 election). Coordinating the two regimes is essential to avoid surprise US tax on UK-retained profit.',
    category: 'Entity & Business',
    related: [
      { label: 'How UK corporation tax and US tax interact', href: '/resources/blog/uk-corporation-tax-and-us-tax-interact' },
      { label: 'Corporation Tax service', href: '/services/uk-accounting/corporation-tax' },
    ],
  },
  {
    slug: 'vat',
    term: 'VAT',
    expansion: 'Value Added Tax',
    short:
      'VAT is a UK consumption tax charged on most goods and services. Businesses must register once taxable turnover crosses the current registration threshold, then charge VAT and file periodic returns with HMRC.',
    long:
      'VAT is added at each stage of supply, with registered businesses collecting it on sales and reclaiming it on purchases. Registration becomes mandatory once taxable turnover exceeds the current threshold, though voluntary registration is possible. VAT is a UK matter with no US equivalent, but it is a core compliance obligation for cross-border businesses trading in the UK.',
    category: 'UK Tax',
    related: [
      { label: 'VAT returns service', href: '/services/uk-accounting/vat-returns' },
    ],
  },
  {
    slug: 'green-card-holder',
    term: 'Green Card Holder',
    short:
      'A US lawful permanent resident (green card holder) is taxed by the US on worldwide income just like a citizen, even while living in the UK — and keeps US filing and FBAR/FATCA obligations until the green card is properly relinquished.',
    long:
      'Holding a green card makes you a US tax resident regardless of where you live, with the same worldwide-income filing and foreign-account reporting duties as a citizen. Many green card holders living abroad wrongly assume the card immigration lapse ends US tax — it does not; the tax status continues until formally abandoned, which itself can trigger exit-tax considerations. The treaty tie-breaker can sometimes help, but with disclosure consequences.',
    category: 'US Tax',
    related: [
      { label: 'Green card holders in the UK', href: '/who-we-help/green-card-holders-in-uk' },
      { label: 'Who we help: US citizens in the UK', href: '/who-we-help/us-citizens-in-uk' },
      { label: 'Exit tax (glossary)', href: '/resources/glossary/exit-tax' },
      { label: 'Form 8854 (glossary)', href: '/resources/glossary/form-8854' },
      { label: 'Form 8833 (glossary)', href: '/resources/glossary/form-8833' },
      { label: 'Substantial presence test (glossary)', href: '/resources/glossary/substantial-presence-test' },
      { label: 'Who we help: UK citizens in the US', href: '/who-we-help/uk-citizens-in-us' },
    ],
    sections: [
      {
        "heading": "When US tax residence actually ends",
        "body": [
          "Your status does not change because you have moved away or simply handed the card back. It continues until you formally give it up, which is done on Form I-407, or until there is a final administrative or judicial decision that the card has been revoked or abandoned.",
          "Until then the IRS treats you as a US resident who is taxed on worldwide income."
        ]
      },
      {
        "heading": "Using the treaty while you still hold the card",
        "body": [
          "If you are resident in both countries and the treaty tie-breaker points to the UK, you can choose to be treated as a UK resident for US income tax. You then file Form 1040-NR with Form 8833 attached instead of Form 1040."
        ]
      },
      {
        "heading": "The long-term resident trap",
        "body": [
          "If you have held a green card in at least 8 of the last 15 tax years and claim treaty residence in another country, you are treated as having ended your US residency. The expatriation rules and Form 8854 then have to be considered, so this is a step to look at carefully before you take it."
        ]
      },
      {
        "heading": "When US tax residence starts",
        "body": [
          "Under the green card test, your residence starts on the first day in the calendar year that you are in the United States as a lawful permanent resident. If the card is issued while you are abroad, it starts on the first day you are physically in the United States after receiving it."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS Publication 4588: Tax guide for green card holders",
        "href": "https://www.irs.gov/pub/irs-pdf/p4588.pdf"
      },
      {
        "label": "IRS: Form 8833 and its instructions",
        "href": "https://www.irs.gov/pub/irs-pdf/f8833.pdf"
      },
      {
        "label": "IRS: Residency starting and ending dates",
        "href": "https://www.irs.gov/individuals/international-taxpayers/residency-starting-and-ending-dates"
      },
      {
        "label": "IRS: US tax residency, the green card test",
        "href": "https://www.irs.gov/individuals/international-taxpayers/us-tax-residency-green-card-test"
      }
    ],
    checked: 'December 2026',
    updated: '2026-12-11',
    faqs: [
      {
        q: 'Does moving to the UK end my US tax residence as a green card holder?',
        a: 'No. You remain a US tax resident under the green card test until you give up the status in writing to USCIS, or it is ended by USCIS or by a US federal court. Until then you are taxed on worldwide income.',
      },
      {
        q: 'Do green card holders living in the UK file an FBAR?',
        a: 'Yes. A green card holder is a US person for FBAR purposes, so the report is due when non-US accounts together go over $10,000 at any point in the year.',
      },
      {
        q: 'Can a green card holder be treated as a UK resident under the treaty?',
        a: 'Yes, if you are resident in both countries and the treaty tie-breaker points to the UK. You then file Form 1040-NR with Form 8833 attached. If you have held the card in at least 8 of the last 15 tax years, making that claim is treated as ending your US residency, which can bring the expatriation rules into play.',
      },
    ],
  },
  {
    slug: 'accidental-american',
    term: 'Accidental American',
    short:
      'An accidental American is someone who is a US citizen — usually by birth in the US or to US-citizen parents — but has lived their life elsewhere and may be unaware of US tax and reporting obligations that nonetheless apply to them.',
    long:
      'Because the US taxes by citizenship, people who acquired US citizenship at birth but never really lived there still owe US tax filing and FBAR/FATCA reporting. Many discover this only when a foreign bank asks for US tax information under FATCA. Routes back into compliance (such as the Streamlined Procedures) and, for some, renunciation with its exit-tax rules, are the typical paths considered.',
    category: 'US Tax',
    related: [
      { label: 'Accidental Americans in the UK', href: '/who-we-help/accidental-americans' },
      { label: 'Havent filed US taxes living in the UK?', href: '/resources/blog/havent-filed-us-taxes-living-in-uk' },
      { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility' },
      { label: 'Late and unfiled US tax returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
    ],
  },
  {
    slug: 'subpart-f',
    term: 'Subpart F Income',
    short:
      'Subpart F is an older US anti-deferral regime that taxes US owners currently on certain passive or mobile income of a controlled foreign corporation, regardless of distribution. It operates alongside GILTI/NCTI.',
    long:
      'Subpart F targets specific categories — mainly passive income (dividends, interest, rents, royalties) and certain related-party sales/services income — earned inside a CFC, taxing the US owner immediately. It predates GILTI and still applies; together they form the US framework for taxing a US-owned UK company profits before they are paid out.',
    category: 'Entity & Business',
    related: [
      { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471' },
      { label: 'Do US citizens report a UK limited company?', href: '/resources/blog/do-us-citizens-report-uk-limited-company' },
    ],
  },
  {
    slug: 'form-3520',
    term: 'Form 3520',
    expansion: 'Annual Return To Report Transactions With Foreign Trusts and Receipt of Certain Foreign Gifts',
    short:
      'Form 3520 reports transactions with foreign trusts and large foreign gifts or inheritances to the IRS. Some UK arrangements, including certain pensions and trusts, can trigger it, and penalties for missing it are severe.',
    long:
      'Form 3520 (with its companion 3520-A) reports a US person dealings with foreign trusts and the receipt of substantial foreign gifts or bequests. Certain UK structures — some pensions, family trusts, and large inheritances from non-US relatives — can require it. Penalties are notably harsh (often a percentage of the amount involved), so identifying a filing obligation early matters.',
    category: 'Reporting',
    related: [
      { label: 'Do I pay US tax on my UK pension?', href: '/resources/blog/do-i-pay-us-tax-on-my-uk-pension' },
      { label: 'Form 3520-A explained', href: '/resources/forms/form-3520-a' },
      { label: 'Form 3520 explained', href: '/resources/forms/form-3520' },
      { label: 'Form 3520-A', href: '/resources/glossary/form-3520-a' },
    ],
    sections: [
      {
        "heading": "Who has to file",
        "body": [
          "A US person files Form 3520 for a year in which they transfer money or property to a foreign trust, are treated as the owner of one, receive a distribution from one, or receive large gifts or inheritances from foreign persons.",
          "For gifts and inheritances from a foreign individual or a foreign estate, the form is required once the total for the year is more than $100,000. A much lower threshold, adjusted each year, applies to gifts from foreign companies and partnerships."
        ]
      },
      {
        "heading": "The gift is reported, not taxed",
        "body": [
          "A gift or inheritance from a foreign person is not income, so Form 3520 does not create a US tax bill on it. It is an information return. The risk lies in not filing it."
        ]
      },
      {
        "heading": "When and how it is filed",
        "body": [
          "Form 3520 is due on the same date as your US income tax return, including any extension of that return. It is not attached to the return. It is sent to the IRS separately, to the address in the form instructions."
        ]
      },
      {
        "heading": "Penalties",
        "body": [
          "For foreign trusts, the penalty for an unreported contribution or distribution is the greater of $10,000 or 35% of the amount. For an unreported foreign gift it is 5% of the gift for each month it goes unreported, up to 25%.",
          "The IRS can remove or reduce a penalty where there was reasonable cause for the failure."
        ]
      },
      {
        "heading": "UK pensions and other arrangements",
        "body": [
          "Some UK arrangements are treated as foreign trusts for US purposes. Revenue Procedure 2020-17 exempts certain tax-favoured pension and savings trusts from this reporting where its conditions are met. Whether a particular UK plan qualifies depends on its terms, and the exemption does not remove FBAR or Form 8938 reporting."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Gifts from foreign person",
        "href": "https://www.irs.gov/businesses/gifts-from-foreign-person"
      },
      {
        "label": "IRS: Instructions for Form 3520",
        "href": "https://www.irs.gov/instructions/i3520"
      },
      {
        "label": "IRS: International information reporting penalties",
        "href": "https://www.irs.gov/payments/international-information-reporting-penalties"
      }
    ],
    checked: 'December 2026',
  },
  {
    slug: 'exit-tax',
    term: 'Exit Tax',
    expansion: 'Expatriation Tax',
    short:
      'The US exit tax can apply when a long-term green card holder or citizen gives up that status and meets certain wealth or income thresholds. It treats worldwide assets as sold at fair market value on the day before expatriation.',
    long:
      'When a covered expatriate — broadly someone above set net-worth or tax-liability thresholds, or not certifying tax compliance — renounces citizenship or abandons a long-held green card, the US can impose a mark-to-market exit tax, deeming their worldwide assets sold the day before exit. It is a significant consideration for anyone weighing renunciation, and careful planning can affect whether and how it applies.',
    category: 'US Tax',
    related: [
      { label: 'Green card holder (glossary)', href: '/resources/glossary/green-card-holder' },
      { label: 'Who we help: dual citizens', href: '/who-we-help/dual-citizens' },
    ],
  },
  {
    slug: 'delinquent-fbar',
    term: 'Delinquent FBAR',
    expansion: 'Delinquent Report of Foreign Bank and Financial Accounts',
    short: 'An FBAR (FinCEN Form 114) that was required in a prior year but never filed by the deadline.',
    long: 'A delinquent FBAR is a FinCEN Form 114 that should have been filed for a past year but was not. Late FBARs are e-filed through the FinCEN BSA E-Filing System with a stated reason for filing late. Until mid-2026 the IRS published Delinquent FBAR Submission Procedures promising no penalty where the related income had been reported and tax paid; that page was withdrawn, and the IRS FBAR page (updated 30 July 2026) now says a late FBAR may attract a penalty depending on the facts and that late reports should be filed as soon as possible. Reasonable-cause relief and the Streamlined procedures remain available.',
    category: 'Reporting',
    related: [
      { label: 'Compare: Streamlined Filing vs Delinquent FBAR', href: '/resources/compare/streamlined-filing-vs-delinquent-fbar' },
      { label: 'FBAR', href: '/resources/glossary/fbar' },
      { label: 'Delinquent FBAR Guide', href: '/resources/guides/delinquent-fbar' },
      { label: 'Delinquent FBAR penalty estimator', href: '/resources/calculators/delinquent-fbar-penalty' },
      { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility' },
      { label: 'Late and unfiled US tax returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
    ],
  },
  {
    slug: 'willful-vs-non-willful',
    term: 'Willful vs Non-Willful',
    short: 'The distinction that determines which FBAR penalty regime and disclosure programme applies.',
    long: 'US foreign-account compliance draws a line between non-willful conduct (an inadvertent failure to file) and willful conduct (an intentional disregard of a known legal duty). Non-willful cases generally qualify for the Streamlined procedures, or for reasonable-cause relief on late FBARs, with reduced or no penalties; willful cases carry higher exposure. Classification is fact-specific.',
    category: 'Reporting',
    related: [
      { label: 'Delinquent FBAR', href: '/resources/glossary/delinquent-fbar' },
      { label: 'Streamlined Filing', href: '/resources/glossary/streamlined-filing' },
      { label: 'Delinquent FBAR penalty estimator', href: '/resources/calculators/delinquent-fbar-penalty' },
      { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility' },
    ],
  },
  {
    slug: 'reasonable-cause',
    term: 'Reasonable Cause',
    short: 'A good-faith, non-willful explanation that can support penalty relief for late filings.',
    long: 'Reasonable cause is the standard the IRS applies when deciding whether to abate penalties for a late or missed filing. It requires showing the failure was due to circumstances beyond the taxpayer control and that ordinary business care and prudence were exercised. Since the IRS removed its Delinquent FBAR Submission Procedures page in July 2026, a documented reasonable-cause position is what supports a late FBAR filed on its own.',
    category: 'Reporting',
    related: [
      { label: 'Delinquent FBAR', href: '/resources/glossary/delinquent-fbar' },
      { label: 'Delinquent FBAR penalty estimator', href: '/resources/calculators/delinquent-fbar-penalty' },
    ],
  },
  {
    slug: 'us-tax-return-1040',
    term: 'US Tax Return (Form 1040)',
    expansion: 'US Individual Income Tax Return',
    short: 'The annual federal income tax return US citizens and residents must file on worldwide income.',
    long: 'US citizens and green-card holders must file a Form 1040 reporting worldwide income every year, regardless of where they live. Those abroad typically use the foreign-earned-income exclusion or foreign tax credits to avoid double taxation, and attach information returns such as the FBAR, Form 8938, or Form 5471 as applicable.',
    category: 'US Tax',
    related: [
      { label: 'Compare: US Tax Return vs UK Tax Return', href: '/resources/compare/us-tax-return-vs-uk-tax-return' },
      { label: 'Foreign Earned Income Exclusion', href: '/resources/glossary/feie' },
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
      { label: 'Late and unfiled US tax returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
    ],
  },
  {
    slug: 'form-14653',
    term: 'Form 14653',
    expansion: 'Certification by U.S. Person Residing Outside of the United States',
    short: 'The non-willfulness certification filed under the Streamlined Foreign Offshore Procedures.',
    long: 'Form 14653 is the certification a taxpayer abroad submits with a Streamlined Foreign Offshore Procedures package, confirming under penalty of perjury that prior failures to report foreign income and file information returns were non-willful. The narrative statement of facts is the heart of the submission.',
    category: 'Reporting',
    related: [
      { label: 'Streamlined Filing', href: '/resources/glossary/streamlined-filing' },
      { label: 'Willful vs Non-Willful', href: '/resources/glossary/willful-vs-non-willful' },
      { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility' },
    ],
  },
  {
    slug: 'form-1116',
    term: 'Form 1116',
    expansion: 'Foreign Tax Credit',
    short:
      'IRS Form 1116 is how individuals claim the Foreign Tax Credit, reducing US tax by the foreign income tax already paid on the same income to avoid double taxation.',
    long:
      'Form 1116 is the form individuals use to claim the Foreign Tax Credit. Rather than excluding income, it reduces US tax dollar-for-dollar by the foreign income tax you have already paid on that income. It works within categories of income and can generate carryovers where foreign tax exceeds the US tax on that income. For Americans in a high-tax country such as the UK, the credit claimed on Form 1116 is frequently central to avoiding double taxation, and it often competes with the Foreign Earned Income Exclusion.',
    category: 'Reporting',
    related: [
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
      { label: 'FEIE vs Foreign Tax Credit', href: '/resources/compare/feie-vs-foreign-tax-credit' },
      { label: 'Form 1116 explained', href: '/resources/forms/form-1116' },
      { label: 'Foreign Tax Credit service', href: '/services/us-expat-tax/foreign-tax-credit' },
    ],
  },
  {
    slug: 'form-2555',
    term: 'Form 2555',
    expansion: 'Foreign Earned Income Exclusion',
    short:
      'IRS Form 2555 is how individuals claim the Foreign Earned Income Exclusion, removing qualifying foreign earned income from US taxation when the residence or presence tests are met.',
    long:
      'Form 2555 is the form individuals use to claim the Foreign Earned Income Exclusion. It excludes qualifying foreign earned income, such as wages and self-employment income, from US tax when you meet either the bona fide residence test or the physical presence test. Because it removes income rather than crediting tax, it tends to help most where foreign tax is low. The exclusion involves an election with lasting consequences, and it frequently needs to be weighed against the Foreign Tax Credit for people living in higher-tax countries.',
    category: 'Reporting',
    related: [
      { label: 'FEIE', href: '/resources/glossary/feie' },
      { label: 'FEIE vs Foreign Tax Credit', href: '/resources/compare/feie-vs-foreign-tax-credit' },
      { label: 'Form 2555 explained', href: '/resources/forms/form-2555' },
      { label: 'FEIE service', href: '/services/us-expat-tax/foreign-earned-income-exclusion' },
    ],
  },
  {
    slug: 'form-8621',
    term: 'Form 8621',
    expansion: 'PFIC Reporting',
    short:
      'IRS Form 8621 reports interests in a passive foreign investment company (PFIC) and records elections about how that investment is taxed under the PFIC regime.',
    long:
      'Form 8621 is the information return used to report an interest in a passive foreign investment company and to make or reflect elections about how that investment is taxed. The PFIC regime targets deferral through foreign pooled investments, and because the definition turns on the nature of the underlying income and assets, many ordinary non-US funds fall within it. This is why Americans in the UK who hold common UK investment funds so often encounter Form 8621 as part of managing a portfolio across two tax systems.',
    category: 'Reporting',
    related: [
      { label: 'PFIC', href: '/resources/glossary/pfic' },
      { label: 'Form 8621 explained', href: '/resources/forms/form-8621' },
      { label: 'FATCA', href: '/resources/glossary/fatca' },
      { label: 'US Tax Returns hub', href: '/services/us-expat-tax/us-tax-returns/hub' },
    ],
  },
  {
    slug: 'form-3520-a',
    term: 'Form 3520-A',
    expansion: 'Annual Return for a Foreign Trust',
    short:
      'IRS Form 3520-A is the annual information return for a foreign trust that has a US owner, reporting the trust\u2019s activity and pairing with Form 3520.',
    long:
      'Form 3520-A is the annual information return for a foreign trust treated as owned by a US person. It reports the trust\u2019s income, distributions, and financial position, and produces statements for the US owner and beneficiaries. Where Form 3520 looks at the arrangement from the individual\u2019s perspective, Form 3520-A looks at it from the trust\u2019s perspective. The two form a pair, and together they give the US tax system a complete annual picture of a cross-border trust with a US owner.',
    category: 'Reporting',
    related: [
      { label: 'Form 3520', href: '/resources/glossary/form-3520' },
      { label: 'Form 3520-A explained', href: '/resources/forms/form-3520-a' },
      { label: 'Form 3520 explained', href: '/resources/forms/form-3520' },
      { label: 'FATCA', href: '/resources/glossary/fatca' },
    ],
    sections: [
      {
        "heading": "Who is responsible",
        "body": [
          "The form is the trust's return, but the responsibility sits with the US owner. Each US owner has to make sure the trust files Form 3520-A and gives the required statements to its US owners and beneficiaries."
        ]
      },
      {
        "heading": "When it is due",
        "body": [
          "Form 3520-A is due by the 15th day of the 3rd month after the end of the trust's tax year, so 15 March for a calendar year trust. The trust can ask for more time on Form 7004. An extension for your own income tax return does not extend Form 3520-A."
        ]
      },
      {
        "heading": "If the trustees do not file",
        "body": [
          "Where the trust does not file, the US owner completes a substitute Form 3520-A and attaches it to their own Form 3520 by the Form 3520 due date. Doing this on time is what protects the owner from the penalty for the trust's failure."
        ]
      },
      {
        "heading": "Penalty",
        "body": [
          "The initial penalty is the greater of $10,000 or 5% of the gross value of the trust assets treated as owned by the US person at the end of the year. Further penalties can follow if the form is still missing more than 90 days after an IRS notice."
        ]
      },
      {
        "heading": "Arrangements that are exempt",
        "body": [
          "Revenue Procedure 2020-17 exempts certain tax-favoured foreign trusts from Form 3520-A where its conditions are met. These are trusts set up to provide pension, retirement, medical, disability or educational benefits. The exemption does not remove FBAR or Form 8938 reporting, and whether a particular UK arrangement qualifies depends on its terms."
        ]
      }
    ],
    sources: [
      {
        "label": "IRS: Instructions for Form 3520-A",
        "href": "https://www.irs.gov/pub/irs-pdf/i3520a.pdf"
      },
      {
        "label": "IRS: International information reporting penalties",
        "href": "https://www.irs.gov/payments/international-information-reporting-penalties"
      }
    ],
    checked: 'November 2026',
  },

  {
    slug: 'form-1040',
    term: 'Form 1040',
    expansion: 'US Individual Income Tax Return',
    short: 'Form 1040 is the standard US federal income tax return. US citizens and green card holders file it on their worldwide income every year, wherever they live — including Americans resident in the UK, who file it in addition to any UK return.',
    long: 'Form 1040 is the core annual return for US individuals. Because the US taxes citizens and green card holders on worldwide income regardless of residence, an American in the UK files Form 1040 reporting UK and US income alike, then uses reliefs — the Foreign Tax Credit (Form 1116) or the Foreign Earned Income Exclusion (Form 2555) — to prevent double taxation. Supporting schedules attach as needed: Schedule B for foreign accounts and interest, Schedule C for self-employment, Schedule D for capital gains, Schedule E for rental income. Filing Form 1040 does not usually mean paying US tax twice, but the return must still be filed even when reliefs reduce the US bill to zero.',
    category: 'US Tax',
    related: [
      { label: 'US tax returns for Americans in the UK', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
      { label: 'FEIE', href: '/resources/glossary/feie' },
      { label: 'How to file a US tax return from the UK', href: '/resources/blog/form-1040-guide-americans-living-in-uk' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-1040', 'https://en.wikipedia.org/wiki/Form_1040'],
  },
  {
    slug: 'form-1040nr',
    term: 'Form 1040-NR',
    expansion: 'US Nonresident Alien Income Tax Return',
    short: 'Form 1040-NR is the US income tax return for nonresident aliens — people who are not US citizens or green card holders and do not meet the substantial presence test. It reports only US-source income, unlike the worldwide-income Form 1040.',
    long: 'Form 1040-NR is filed by nonresident aliens with US-source income or a US trade or business. A UK resident with no US status who earns US rental income or dividends would file here. It taxes only US-source income, not worldwide income — the key difference from Form 1040. Whether someone files 1040 or 1040-NR turns on US tax residency: citizenship, green card status, or the substantial presence test. People who change status mid-year may file a dual-status return combining both.',
    category: 'US Tax',
    related: [
      { label: 'Green card holder (glossary)', href: '/resources/glossary/green-card-holder' },
      { label: 'Form 8833 (glossary)', href: '/resources/glossary/form-8833' },
      { label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'Who we help: UK citizens in the US', href: '/who-we-help/uk-citizens-in-us' },
      { label: 'W-8BEN explained for UK residents', href: '/resources/blog/w-8ben-explained-for-uk-residents' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-1040-nr'],
  },
  {
    slug: 'form-1040x',
    term: 'Form 1040-X',
    expansion: 'Amended US Individual Income Tax Return',
    short: 'Form 1040-X is used to correct a US federal return already filed — to fix errors, add missed income or reliefs, or claim a refund. Amended returns are also the mechanism for correcting back years under the Streamlined Filing Procedures.',
    long: 'Form 1040-X amends a previously filed Form 1040, showing original figures, corrected figures, and the reason for each change. Common cross-border uses include adding a missed Foreign Tax Credit or FEIE claim, correcting reported foreign income, or reflecting a treaty position. The window to amend for a refund is broadly three years from the original filing or two years from paying the tax, whichever is later. The Streamlined Filing Compliance Procedures use amended or late returns to bring several back years into compliance.',
    category: 'US Tax',
    related: [
      { label: 'Streamlined Filing', href: '/resources/glossary/streamlined-filing' },
      { label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-1040x'],
  },
  {
    slug: 'form-8858',
    term: 'Form 8858',
    expansion: 'Information Return for Foreign Disregarded Entities',
    short: 'Form 8858 reports foreign disregarded entities and foreign branches to the IRS. Americans in the UK most often meet it when a single-member UK company is treated as disregarded for US tax, or when they run an unincorporated UK business.',
    long: 'Form 8858 is an information return for US persons who own a foreign disregarded entity or operate a foreign branch. A common UK example is a single-member limited company for which a check-the-box election has been made, or a self-employed trade carried on abroad. It reports the income and balance sheet of the entity in US dollars and is filed alongside the Form 1040 of the owner. It frequently travels with Form 5471 or a check-the-box election, and missing it carries information-return penalties even when no tax is due.',
    category: 'Reporting',
    related: [
      { label: 'Check-the-box election', href: '/resources/glossary/check-the-box' },
      { label: 'Form 5471', href: '/resources/glossary/form-5471' },
      { label: 'Running a UK limited company as a US citizen', href: '/resources/blog/running-a-uk-limited-company-as-a-us-citizen' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8858'],
  },
  {
    slug: 'form-5472',
    term: 'Form 5472',
    expansion: 'Information Return of a 25% Foreign-Owned US Corporation',
    short: 'Form 5472 reports transactions between a US corporation and its 25% foreign owners or related parties. It can apply to Britons in the US who own a US company, and to certain foreign-owned US LLCs.',
    long: 'Form 5472 captures transactions between a reporting US corporation and related foreign parties — loans, sales, services, rent and similar. It applies to US corporations that are at least 25% foreign-owned, and to foreign-owned single-member US LLCs, which are treated as reporting corporations for this purpose. For a UK resident who owns a US LLC or corporation, this is a common and easily-missed obligation. Penalties for non-filing are substantial and begin per form.',
    category: 'Reporting',
    related: [
      { label: 'US LLC filings for UK owners', href: '/services/us-expat-tax/us-llc-uk-owners' },
      { label: 'Who we help: UK citizens in the US', href: '/who-we-help/uk-citizens-in-us' },
      { label: 'Business structuring', href: '/services/cross-border-advisory/business-structuring' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-5472'],
  },
  {
    slug: 'form-8865',
    term: 'Form 8865',
    expansion: 'Return of US Persons With Respect to Certain Foreign Partnerships',
    short: 'Form 8865 reports interests in foreign partnerships. Americans in the UK meet it through UK LLPs, Scottish partnerships, and some jointly-owned ventures that the US treats as partnerships.',
    long: 'Form 8865 is the partnership counterpart to Form 5471. A US person who controls a foreign partnership, or holds a 10%-or-greater interest in a US-controlled one, generally files it — reporting the income of the partnership, the share of each partner, and certain contributions or transfers. UK LLPs and other jointly-run structures are frequent triggers. Penalties are assessed on the information failure itself, independent of whether any US tax is owed.',
    category: 'Reporting',
    related: [
      { label: 'Form 5471', href: '/resources/glossary/form-5471' },
      { label: 'Business structuring', href: '/services/cross-border-advisory/business-structuring' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8865'],
  },
  {
    slug: 'form-926',
    term: 'Form 926',
    expansion: 'Return by a US Transferor of Property to a Foreign Corporation',
    short: 'Form 926 reports transfers of cash or property by a US person to a foreign corporation. Capitalising a UK limited company — putting money in to fund it — can trigger it once thresholds are met.',
    long: 'Form 926 is filed when a US person transfers property, including cash above a threshold, to a foreign corporation. For Americans in the UK the usual trigger is funding a UK limited company: injecting capital or transferring assets in can require the form even where the company is small. It sits alongside the ownership reporting on Form 5471. Because the penalty for failing to file is calculated on the value transferred, it is one to identify before moving money into a foreign company.',
    category: 'Reporting',
    related: [
      { label: 'Form 5471', href: '/resources/glossary/form-5471' },
      { label: 'Running a UK limited company as a US citizen', href: '/resources/blog/running-a-uk-limited-company-as-a-us-citizen' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-926'],
  },
  {
    slug: 'form-8992',
    term: 'Form 8992',
    expansion: 'US Shareholder Calculation of GILTI',
    short: 'Form 8992 is where a US shareholder calculates GILTI — the current US tax on the profits of a controlled foreign corporation. Americans who own UK limited companies commonly file it alongside Form 5471.',
    long: 'Form 8992 computes the Global Intangible Low-Taxed Income inclusion for a US shareholder of one or more controlled foreign corporations. For an American owning a UK company, it turns the profits of the company into a current US inclusion, subject to available deductions and credits. It works together with Form 5471 and Form 8993, and its outcome is often reduced by a Section 962 election.',
    category: 'Entity & Business',
    related: [
      { label: 'GILTI', href: '/resources/glossary/gilti' },
      { label: 'Section 962 election', href: '/resources/glossary/section-962-election' },
      { label: 'GILTI and UK companies', href: '/resources/blog/gilti-ncti-rules-americans-uk-companies' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8992'],
  },
  {
    slug: 'form-8993',
    term: 'Form 8993',
    expansion: 'Section 250 Deduction for GILTI and FDII',
    short: 'Form 8993 claims the Section 250 deduction that reduces the GILTI a US shareholder is taxed on. It is the relief side of the GILTI calculation for Americans who own UK companies.',
    long: 'Form 8993 computes the Section 250 deduction against GILTI, lowering the effective US rate on the included profits of a controlled foreign corporation. For an American with a UK limited company it partly offsets the Form 8992 inclusion. Its availability and size interact with whether a Section 962 election is made and with foreign tax credits, so the forms are best modelled together rather than in isolation.',
    category: 'Entity & Business',
    related: [
      { label: 'GILTI', href: '/resources/glossary/gilti' },
      { label: 'Form 8992', href: '/resources/glossary/form-8992' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8993'],
  },
  {
    slug: 'niit',
    term: 'NIIT',
    expansion: 'Net Investment Income Tax (Form 8960)',
    short: 'The Net Investment Income Tax is a 3.8% US tax on investment income above certain thresholds. It is a well-known trap for Americans abroad because foreign tax credits generally cannot be used against it, so it can apply even when regular US tax is fully offset.',
    long: 'The NIIT applies a 3.8% charge to net investment income — interest, dividends, capital gains, rental and similar — once modified adjusted gross income exceeds a filing-status threshold, and is reported on Form 8960. The difficulty for Americans in the UK is that the Foreign Tax Credit generally cannot offset the NIIT, so UK tax paid on the same income does not relieve it. Some practitioners take a treaty-based position to relieve it, which is contested and depends on individual facts.',
    category: 'US Tax',
    related: [
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
      { label: 'US-UK tax treaty', href: '/resources/glossary/us-uk-tax-treaty' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8960'],
  },
  {
    slug: 'itin',
    term: 'ITIN',
    expansion: 'Individual Taxpayer Identification Number',
    short: 'An ITIN is a US tax identification number for people who must file or be reported on a US return but are not eligible for a Social Security Number — for example a non-US spouse or dependent of an American in the UK.',
    long: 'The ITIN is issued by the IRS for tax purposes to individuals who need a US taxpayer number but cannot get a Social Security Number. For cross-border families it commonly arises when an American abroad wants to include a non-US spouse on a joint return or claim a dependent. It is obtained on Form W-7, usually submitted with the tax return and certified identity documents, and does not confer work authorisation or immigration status.',
    category: 'US Tax',
    related: [
      { label: 'Form 1040', href: '/resources/glossary/form-1040' },
      { label: 'Who we help: dual citizens', href: '/who-we-help/dual-citizens' },
      { label: 'W-8BEN explained for UK residents', href: '/resources/blog/w-8ben-explained-for-uk-residents' },
    ],
    sameAs: ['https://www.irs.gov/individuals/individual-taxpayer-identification-number'],
  },
  {
    slug: 'estimated-tax',
    term: 'Estimated Tax',
    expansion: 'Quarterly US Tax Payments (Form 1040-ES)',
    short: 'US estimated taxes are quarterly payments toward tax not collected through withholding — often relevant to self-employed Americans abroad and those with investment or foreign income, who can otherwise face underpayment penalties.',
    long: 'The US system expects tax to be paid across the year, either through withholding or quarterly estimated payments on Form 1040-ES. Americans abroad frequently owe estimates because UK employment has no US withholding, and because self-employment, rental, or investment income is not withheld at source. Underpaying during the year can trigger a penalty even if the return is later paid in full. Safe-harbour rules protect against the penalty, and foreign tax credits can reduce what actually needs paying.',
    category: 'US Tax',
    related: [
      { label: 'Form 1040', href: '/resources/glossary/form-1040' },
      { label: 'Self-employed in the UK: US tax obligations', href: '/resources/blog/self-employed-in-uk-us-tax-obligations' },
    ],
    sameAs: ['https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes'],
  },
  {
    slug: 'delinquent-fbar-submission',
    term: 'Delinquent FBAR Submission Procedures',
    short: 'A former IRS route (2014 to mid-2026) for taxpayers who had reported their income but missed the FBAR: late reports were e-filed with a reason for the delay and the IRS said it would not impose a penalty. The page has been withdrawn.',
    long: 'The Delinquent FBAR Submission Procedures addressed a narrow situation: US returns filed, income correctly reported, but the FBAR (FinCEN Form 114) not filed. Overdue reports were submitted through the BSA E-Filing System with a stated reason for filing late, and the IRS said it would not impose a penalty where the income from the accounts had been properly reported and tax paid. The page was removed from irs.gov in late June or early July 2026 without any IRS announcement (it now returns "Page Not Found"; the last archived live copy is dated 23 June 2026, and practitioners reported the removal from 2 July 2026). Late FBARs can still be filed the same way, and the Internal Revenue Manual (IRM 4.26.16) still directs examiners not to assert a penalty where a late report was non-willful and due to reasonable cause, but there is no longer a published safe harbour. Taxpayers with unreported income should look to the Streamlined Filing Compliance Procedures instead.',
    category: 'Reporting',
    related: [
      { label: 'Streamlined Filing', href: '/resources/glossary/streamlined-filing' },
      { label: 'FBAR', href: '/resources/glossary/fbar' },
      { label: 'Delinquent FBAR vs Streamlined', href: '/resources/blog/delinquent-fbar-vs-streamlined-filing' },
    ],
    sameAs: ['https://www.irs.gov/individuals/international-taxpayers/delinquent-fbar-submission-procedures'],
  },
  {
    slug: 'schedule-b',
    term: 'Schedule B',
    expansion: 'Interest and Ordinary Dividends (Form 1040)',
    short: 'Schedule B reports interest and dividend income on a US return, and includes the foreign-accounts question that flags FBAR and FATCA obligations. Americans in the UK often must complete it even for modest UK savings and investment income.',
    long: 'Schedule B attaches to Form 1040 to report interest and ordinary dividends. For Americans abroad its most important feature is Part III, which asks whether you have a financial interest in or signature authority over foreign accounts — the question that surfaces FBAR and FATCA reporting. UK bank interest, dividends from UK shares, and similar income belong here, converted to US dollars.',
    category: 'US Tax',
    related: [
      { label: 'Form 1040', href: '/resources/glossary/form-1040' },
      { label: 'FBAR', href: '/resources/glossary/fbar' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-schedule-b-form-1040'],
  },
  {
    slug: 'schedule-c',
    term: 'Schedule C',
    expansion: 'Profit or Loss From Business (Form 1040)',
    short: 'Schedule C reports the income and expenses of a US person self-employment or sole-proprietor business. A self-employed American in the UK typically reports the UK trade here, and the net profit also feeds self-employment tax.',
    long: 'Schedule C is where a sole proprietor or freelancer reports business income and deducts allowable expenses, producing a net profit that flows onto Form 1040. For a self-employed American in the UK, the UK business is usually reported here in US dollars. The net profit then feeds Schedule SE for self-employment tax, unless a totalization agreement assigns social-security coverage to the UK instead.',
    category: 'US Tax',
    related: [
      { label: 'Schedule SE', href: '/resources/glossary/schedule-se' },
      { label: 'Totalization Agreement', href: '/resources/glossary/totalization-agreement' },
      { label: 'Self-employed in the UK: US tax obligations', href: '/resources/blog/self-employed-in-uk-us-tax-obligations' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-schedule-c-form-1040'],
  },
  {
    slug: 'schedule-d',
    term: 'Schedule D',
    expansion: 'Capital Gains and Losses (Form 1040)',
    short: 'Schedule D reports capital gains and losses on a US return — from selling shares, funds, or property. For Americans in the UK it is where gains on UK assets are reported to the IRS, which can differ significantly from the UK CGT position.',
    long: 'Schedule D summarises capital gains and losses, usually supported by Form 8949 detail. For Americans in the UK it captures gains on UK and other assets: shares, funds, and property sales. The US and UK often measure the same gain differently — different cost bases, different reliefs, different rates, and currency movement can create a US gain where there is little UK gain or vice versa.',
    category: 'US Tax',
    related: [
      { label: 'Form 1040', href: '/resources/glossary/form-1040' },
      { label: 'Selling a UK home as a US citizen', href: '/resources/blog/selling-uk-home-as-us-citizen' },
      { label: 'UK vs US CGT estimator', href: '/resources/calculators/uk-us-cgt' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-schedule-d-form-1040'],
  },
  {
    slug: 'schedule-e',
    term: 'Schedule E',
    expansion: 'Supplemental Income and Loss (Form 1040)',
    short: 'Schedule E reports rental income, royalties, and income from partnerships and S corporations on a US return. Americans in the UK use it to report UK rental property to the IRS alongside their UK tax position.',
    long: 'Schedule E reports income and loss from rental real estate, royalties, and pass-through entities. For a US person letting UK property, the rental profit is reported here in US dollars, with US rules on allowable expenses and depreciation that differ from HMRC treatment. US tax depreciation is mandatory and has consequences on sale through depreciation recapture. Foreign tax credits generally relieve the UK tax paid.',
    category: 'US Tax',
    related: [
      { label: 'US tax on UK rental income', href: '/resources/blog/us-tax-on-uk-rental-income' },
      { label: 'Who we help: landlords', href: '/who-we-help/landlords' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-schedule-e-form-1040'],
  },
  {
    slug: 'schedule-se',
    term: 'Schedule SE',
    expansion: 'Self-Employment Tax (Form 1040)',
    short: 'Schedule SE calculates US self-employment tax — the Social Security and Medicare charge on self-employment income. Whether an American in the UK owes it often turns on the US-UK totalization agreement.',
    long: 'Schedule SE computes self-employment tax on net earnings from self-employment, funding US Social Security and Medicare. It is separate from income tax, and the Foreign Earned Income Exclusion does not reduce it. For a self-employed American in the UK, the US-UK totalization agreement usually determines which country social-security system applies: where UK National Insurance is due, a certificate of coverage can exempt the same income from US self-employment tax.',
    category: 'US Tax',
    related: [
      { label: 'Schedule C', href: '/resources/glossary/schedule-c' },
      { label: 'Totalization Agreement', href: '/resources/glossary/totalization-agreement' },
      { label: 'National Insurance', href: '/resources/glossary/national-insurance' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-schedule-se-form-1040'],
  },
  {
    slug: 'form-8854',
    term: 'Form 8854',
    expansion: 'Initial and Annual Expatriation Statement',
    short: 'Form 8854 is filed by US citizens who renounce citizenship and long-term green card holders who give up their status. It is how you certify compliance and determine whether the exit tax applies.',
    long: 'Form 8854 is the expatriation statement filed when a US citizen renounces or a long-term green card holder abandons status. It certifies five years of US tax compliance and establishes whether you are a covered expatriate — the status that triggers the exit tax, a mark-to-market charge treating worldwide assets as sold on the day before expatriation. Failing to file Form 8854 can itself cause covered-expatriate treatment regardless of the other tests.',
    category: 'US Tax',
    related: [
      { label: 'Final return and Form 8854 service', href: '/services/us-expat-tax/final-us-return-form-8854' },
      { label: 'Exit Tax', href: '/resources/glossary/exit-tax' },
      { label: 'Green Card Holder', href: '/resources/glossary/green-card-holder' },
      { label: 'Exit Tax Estimator', href: '/resources/calculators/exit-tax' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8854'],
  },
  {
    slug: 'form-8802',
    term: 'Form 8802',
    expansion: 'Application for United States Residency Certification',
    short: 'Form 8802 requests IRS certification of US tax residency (issued as Form 6166), used to claim US-UK treaty benefits and reduce foreign withholding tax on US-connected income.',
    long: 'Form 8802 is the application that produces Form 6166, an IRS letter certifying that a person or entity is a US tax resident for treaty purposes. It is used to claim reduced withholding or exemptions under the US-UK treaty — for example to lower foreign tax withheld on dividends, interest, royalties, or pension income. The application carries a user fee and can take time to process, so it is best requested well before the income arises.',
    category: 'Cross-Border',
    related: [
      { label: 'US-UK tax treaty', href: '/resources/glossary/us-uk-tax-treaty' },
      { label: 'Form 8833', href: '/resources/glossary/form-8833' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-8802'],
  },
  {
    slug: 'form-3520a',
    canonicalSlug: 'form-3520-a',
    term: 'Form 3520-A',
    expansion: 'Annual Return of a Foreign Trust With a US Owner',
    short: 'Form 3520-A is the annual information return for a foreign trust with a US owner. For Americans in the UK it can be triggered by certain UK pensions, trusts, and arrangements the IRS treats as foreign trusts.',
    long: 'Form 3520-A is filed for a foreign trust that has a US owner under the grantor-trust rules, reporting the income of the trust and providing statements to the US owner and beneficiaries. It is the companion to Form 3520, which the individual files. The IRS may treat certain UK structures — some pensions, some savings arrangements, and family trusts — as foreign trusts, pulling them into this regime with steep penalties for late or missed filing.',
    category: 'Reporting',
    related: [
      { label: 'Form 3520', href: '/resources/glossary/form-3520' },
      { label: 'Do I pay US tax on my UK pension?', href: '/resources/blog/do-i-pay-us-tax-on-my-uk-pension' },
    ],
    sameAs: ['https://www.irs.gov/forms-pubs/about-form-3520-a'],
  },
  {
    slug: 'substantial-presence-test',
    term: 'Substantial Presence Test',
    short: 'The Substantial Presence Test is the day-counting test that determines whether a non-citizen is a US tax resident. Passing it makes someone a US resident taxed on worldwide income; failing it generally means non-resident status and Form 1040-NR.',
    long: 'The Substantial Presence Test counts days of US physical presence over a three-year weighted period: all days this year, a third of last year, and a sixth of the year before, with 183 as the threshold. Meeting it makes a non-citizen a US tax resident, filing Form 1040 on worldwide income. Not meeting it generally means non-resident status and Form 1040-NR on US-source income only. A closer-connection exception or treaty tie-breaker can override the count.',
    category: 'US Tax',
    related: [
      { label: 'Green card holder (glossary)', href: '/resources/glossary/green-card-holder' },
      { label: 'Form 1040-NR', href: '/resources/glossary/form-1040nr' },
      { label: 'Who we help: UK citizens in the US', href: '/who-we-help/uk-citizens-in-us' },
    ],
    sameAs: ['https://www.irs.gov/individuals/international-taxpayers/substantial-presence-test'],
  },
  {
    slug: 'dual-status-return',
    term: 'Dual-Status Return',
    short: 'A dual-status return is filed for the year someone is a US resident for part of the year and a non-resident for the rest — typically the year of arriving in or leaving the US. It combines resident and non-resident treatment across the year.',
    long: 'A dual-status year arises when US tax residency begins or ends mid-year — commonly the year a Briton moves to the US, or the year an American or long-term resident leaves. The return applies resident rules (worldwide income) to the resident portion and non-resident rules (US-source income) to the rest, and certain elections and restrictions apply. Getting the residency start or end date right drives the whole calculation, and arrival and departure years are among the most error-prone US filings.',
    category: 'US Tax',
    related: [
      { label: 'US returns for UK residents', href: '/services/us-expat-tax/us-returns-for-uk-residents' },
      { label: 'Substantial Presence Test', href: '/resources/glossary/substantial-presence-test' },
      { label: 'Form 1040-NR', href: '/resources/glossary/form-1040nr' },
      { label: 'Who we help: UK citizens in the US', href: '/who-we-help/uk-citizens-in-us' },
    ],
    sameAs: ['https://www.irs.gov/individuals/international-taxpayers/taxation-of-dual-status-individuals'],
  },
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.slug === slug);
}

export function getAllGlossarySlugs(): string[] {
  return glossaryTerms.map((t) => t.slug);
}

/** Terms shown in listings and the sitemap: one entry per term. */
export function listedGlossaryTerms(): GlossaryTerm[] {
  return glossaryTerms.filter((t) => !t.canonicalSlug);
}

export function getListedGlossarySlugs(): string[] {
  return listedGlossaryTerms().map((t) => t.slug);
}

/**
 * Related terms for a glossary page. Takes the neighbours either side of the
 * term within its category (wrapping round), so every term is linked from
 * several others. Always taking the first few of a category left the rest with
 * one or two internal links.
 */
export function siblingGlossaryTerms(slug: string, count = 6): GlossaryTerm[] {
  const current = getGlossaryTerm(slug);
  if (!current) return [];
  const home = current.canonicalSlug ?? current.slug;
  const pool = listedGlossaryTerms()
    .filter((t) => t.category === current.category)
    .sort((a, b) => a.term.localeCompare(b.term));
  const at = pool.findIndex((t) => t.slug === home);
  const others = pool.filter((t) => t.slug !== home);
  if (others.length <= count) return others;
  const start = at < 0 ? 0 : at;
  const half = Math.floor(count / 2);
  const picked: GlossaryTerm[] = [];
  for (let i = 0; i < count; i++) {
    const offset = i < half ? i - half : i - half + 1;
    const idx = (((start + offset) % pool.length) + pool.length) % pool.length;
    const t = pool[idx];
    if (t.slug !== home && !picked.includes(t)) picked.push(t);
  }
  return picked;
}

export function glossaryByCategory(): [string, GlossaryTerm[]][] {
  const order = ['US Tax', 'UK Tax', 'Cross-Border', 'Reporting', 'Entity & Business', 'Property & Estate'];
  const groups = new Map<string, GlossaryTerm[]>();
  for (const t of listedGlossaryTerms()) {
    if (!groups.has(t.category)) groups.set(t.category, []);
    groups.get(t.category)!.push(t);
  }
  for (const list of groups.values()) list.sort((a, b) => a.term.localeCompare(b.term));
  return [...groups.entries()].sort(([a], [b]) => order.indexOf(a) - order.indexOf(b));
}
