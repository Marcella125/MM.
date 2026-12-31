import { useId, type ReactNode } from "react";

function Sticker({ viewBox, children }: { viewBox: string; children: ReactNode }) {
  const id = useId();
  return (
    <svg viewBox={viewBox} stroke="var(--heading-navy)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="var(--off-white)">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="var(--medium-blue)" />
          <stop offset=".55" stopColor="var(--blue)" />
          <stop offset="1" stopColor="var(--blue)" />
        </linearGradient>
        <filter id={id + "-edge"} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="10" result="edge" />
          <feFlood floodColor="var(--off-white)" />
          <feComposite in2="edge" operator="in" />
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id}-edge)`} style={{ "--paint": `url(#${id})` } as React.CSSProperties}>
        {children}
      </g>
    </svg>
  );
}

export function TradeGlobe() {
  return (
    <Sticker viewBox="0 0 300 310">
      <circle cx="116" cy="115" r="103" fill="var(--sky-blue)" />
      <path fill="none" d="M114 13C47 48 48 173 117 217M120 13c68 45 66 166 0 204M31 56q83 14 172 0M14 112q100 8 203 0M28 162q85 13 173 0" />
      <path fill="none" stroke="var(--off-white)" strokeWidth="5" d="M32 89q3-12 8-18m14-23q10-12 26-19" />
      <path fill="var(--paint)" d="M52 285v-40q0-8 9-8h44v-28h54v-29h54v-36h45q10 0 10 10v131ZM105 237v48m54-76v76m54-105v105" />
      <path fill="var(--yellow)" d="M58 194Q153 164 221 94l-17-13 60-26q9-3 9 7l3 59-21-17Q172 187 63 211q-19 2-5-17Z" />
      <path stroke="var(--yellow)" strokeWidth="5" d="m221 82 42-17" />
    </Sticker>
  );
}

export function ResearchBook() {
  return (
    <Sticker viewBox="0 0 300 280">
      <path d="m260 117 15 5v58l9 6-101 65-157-26q-32-42 8-74Z" />
      <path fill="var(--yellow)" d="M33 139 220 94l64 27-95 48q-20 12-5 81L34 225q-38-5-22-56 5-16 21-30Z" />
      <path d="m256 40 1 64 22 12-111 46-123-28 8-52Z" />
      <path fill="var(--paint)" d="M41 74 144 23q10-6 22-3l108 20-106 52q-26 13-11 62L45 137Q5 128 41 74Z" />
      <path fill="none" stroke="var(--medium-blue)" strokeWidth="7" d="m48 82 92 15" />
      <path fill="none" stroke="var(--yellow)" strokeWidth="6" d="m33 157 65 11" />
      <path fill="var(--sky-blue)" d="m118 181 45 8 4 73-25-17-21 14Z" />
      <path stroke="var(--off-white)" strokeWidth="6" d="m181 125 63-31m-41 117 55-33" />
    </Sticker>
  );
}

export function KiraBot() {
  return (
    <Sticker viewBox="0 0 320 360">
      <path d="M82 239q-51 68-12 85 56 24 143 17 54-5 19-84Z" />
      <path fill="var(--paint)" stroke="none" d="M110 305a14 14 0 0 1 3-28 18 18 0 0 1 35 3 14 14 0 0 1 10 28Z" />
      <rect x="13" y="131" width="292" height="87" rx="39" fill="var(--sky-blue)" transform="rotate(7 160 175)" />
      <path d="M161 86l4-22a36 36 0 1 1 24 2l-2 22q95 7 86 103-6 81-90 78l-67-6q-86-8-72-102 9-86 117-75Z" />
      <circle cx="179" cy="39" r="18" fill="var(--paint)" stroke="none" />
      <path stroke="var(--sky-blue)" strokeWidth="6" d="m169 34 7-5" />
      <rect x="73" y="118" width="176" height="108" rx="53" fill="var(--heading-navy)" strokeWidth="6" transform="rotate(7 161 172)" />
      <path d="M100 171q20-39 37 4m46 6q21-38 38 4" fill="none" stroke="var(--yellow)" />
    </Sticker>
  );
}

export function PulseHeart() {
  return (
    <Sticker viewBox="0 0 320 290">
      <path fill="var(--yellow)" d="M156 274Q39 177 35 107C26 29 118-21 174 63 239-8 324 56 288 152Q254 213 156 274Z" />
      <path d="M71 90q9-31 39-32" fill="none" stroke="var(--off-white)" strokeWidth="15" />
      <path d="m29 143 86 8 31-51 22 98 35-56 10 18 74 8" fill="none" strokeWidth="36" />
      <path d="m29 143 86 8 31-51 22 98 35-56 10 18 74 8" fill="none" stroke="var(--off-white)" strokeWidth="13" />
    </Sticker>
  );
}

export function SportsCar() {
  return (
    <Sticker viewBox="0 0 420 250">
      <path fill="var(--paint)" d="M26 183Q9 151 45 110q25-41 74-32 77-109 232-24 70-3 55 87-4 48-44 36l-83 44q-76 28-242 3-42-7-11-41Z" />
      <g fill="var(--heading-navy)" strokeWidth="8">
        <path d="M131 86q52-67 156-36l-15 48Z" />
        <path d="m296 94 9-37q7-18 39 12l-33 30Z" />
        <ellipse cx="279" cy="172" rx="27" ry="52" transform="rotate(9 279 172)" />
        <ellipse cx="382" cy="134" rx="16" ry="39" />
        <path d="m65 208 11-28 58 5 12 24Zm94-24 43-5q10-1 16 20l-44 5Zm173-27 26-45-6 34Z" />
        <path fill="var(--off-white)" d="M161 155q26-30 73-32-20 45-73 32Zm-126-9 18-34q13 51-18 34Z" />
      </g>
      <path fill="none" stroke="var(--heading-navy)" strokeWidth="7" d="M276 204c-22 0-9-66 6-66s12 66-6 66Zm105-44c-9 0-4-51 3-51s6 51-3 51Z" />
      <path d="M297 98q11-28 33-12-1 12-33 12Z" fill="var(--medium-blue)" strokeWidth="6" />
      <path stroke="none" fill="var(--off-white)" d="M73 140q27-39 74-39-46 8-74 39ZM148 80q20-26 73-31-46 10-73 31Zm158 49q24-47 59-55-36 16-59 55Z" />
      <path stroke="var(--sky-blue)" strokeWidth="5" d="m32 201 18 5m30 10 51 2" />
    </Sticker>
  );
}

export function DripCup() {
  return (
    <Sticker viewBox="0 0 235 390">
      <path d="M47 159 66 342q2 27 53 27t52-27l20-183Z" fill="var(--off-white)" />
      <path fill="#dc9953" d="M35 213q83 21 166 0l-15 95q-70 18-136 0Z" />
      <path d="M31 130q2-22 87-22t85 22l3 14q14 5 10 31-3 17-98 17T18 175q-3-26 11-31Z" fill="var(--off-white)" />
      <ellipse cx="117" cy="132" rx="86" ry="18" fill="var(--off-white)" />
      <ellipse cx="118" cy="278" rx="30" ry="24" fill="none" strokeWidth="9" transform="rotate(-42 118 278)" />
      <path d="M98 296q23-11 38-38" fill="none" strokeWidth="8" />
      <path fill="var(--heading-navy)" stroke="var(--off-white)" strokeWidth="6" d="M98 103C111 77 75 81 81 49 84 26 125 2 119 22c-4 14-23 23-9 39 14 15 11 37-12 42Zm29 0c22-23-16-25-1-45 11-16 28-17 22-6-8 15 11 13 8 32-1 12-14 20-29 19Z" />
    </Sticker>
  );
}
