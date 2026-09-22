import type { Experience, Profile } from "@/data/types";
import { parseIsoDate } from "@/lib/dates";

type TokenKind =
  | "keyword"
  | "identifier"
  | "property"
  | "string"
  | "number"
  | "type"
  | "punctuation"
  | "plain";

interface Token {
  kind: TokenKind;
  text: string;
}

type Line = Token[];

const INDENT = "  ";

const tokenClassName: Record<TokenKind, string> = {
  keyword: "text-code-keyword",
  identifier: "text-foreground",
  property: "text-code-property",
  string: "text-code-string",
  number: "text-code-number",
  type: "text-code-type",
  punctuation: "text-muted-foreground",
  plain: "text-foreground",
};

const token = (kind: TokenKind, text: string): Token => ({ kind, text });
const str = (value: string) => token("string", `"${value}"`);
const punct = (text: string) => token("punctuation", text);
const indent = (depth: number) => token("plain", INDENT.repeat(depth));

function field(key: string, value: Token[]): Line {
  return [indent(1), token("property", key), punct(": "), ...value, punct(",")];
}

/** Prettier-style multi-line array so the longest line stays narrow on phones. */
function arrayField(key: string, items: string[]): Line[] {
  return [
    [indent(1), token("property", key), punct(": [")],
    ...items.map((item): Line => [indent(2), str(item), punct(",")]),
    [indent(1), punct("],")],
  ];
}

function buildLines(profile: Profile, experience: Experience, identifier: string): Line[] {
  const since = parseIsoDate(experience.startDate).getUTCFullYear();
  return [
    [
      token("keyword", "const"),
      token("plain", " "),
      token("identifier", identifier),
      token("plain", " "),
      punct("= {"),
    ],
    field("role", [str(profile.role)]),
    field("company", [str(experience.companyShort)]),
    field("since", [token("number", String(since))]),
    ...arrayField("stack", profile.coreStack),
    ...arrayField(
      "building",
      experience.projects.map((project) => project.name),
    ),
    field("focus", [str("scalable, reusable UI")]),
    [punct("} "), token("keyword", "satisfies"), token("plain", " "), token("type", "Engineer"), punct(";")],
  ];
}

interface HeroVisualProps {
  profile: Profile;
  experience: Experience;
}

/** Editor-style card summarising the profile as a TypeScript object. Static markup only. */
export function HeroVisual({ profile, experience }: HeroVisualProps) {
  const identifier = profile.name.split(" ")[0].toLowerCase();
  const lines = buildLines(profile, experience, identifier);

  return (
    <div
      role="img"
      aria-label={`Code snippet summarising ${profile.name}: ${profile.role} at ${experience.companyShort} since ${parseIsoDate(experience.startDate).getUTCFullYear()}, working with ${profile.coreStack.join(", ")}.`}
      className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-card-lg lg:max-w-none"
    >
      <div className="flex items-center gap-3 border-b border-border bg-subtle px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="font-mono text-xs text-muted-foreground">{identifier}.ts</span>
      </div>

      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6">
        <code>
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="flex">
              <span className="w-8 shrink-0 pr-3 text-right text-muted-foreground/50 tabular-nums select-none">
                {lineIndex + 1}
              </span>
              <span className="whitespace-pre">
                {line.map((item, tokenIndex) => (
                  <span key={tokenIndex} className={tokenClassName[item.kind]}>
                    {item.text}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>

      <div className="flex items-center justify-between border-t border-border bg-subtle px-4 py-2 font-mono text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-success" />
          TypeScript
        </span>
        <span>UTF-8 · Ln {lines.length}, Col 1</span>
      </div>
    </div>
  );
}
