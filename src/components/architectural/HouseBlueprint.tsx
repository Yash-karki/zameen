import Crosshair from "./Crosshair";
import DimensionLine from "./DimensionLine";

export default function HouseBlueprint() {
  return (
    <svg
      viewBox="0 0 700 560"
      xmlns="http://www.w3.org/2000/svg"
      className="blueprint-svg text-white"
      role="img"
      aria-label="Architectural perspective drawing of a modern two-storey villa"
    >
      {/* Foundation */}
      <g
        data-stage="foundation"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path d="M70 442 L420 442 L630 328 L280 328 Z" />

        <path d="M70 442 V454 H420 L630 340 V328" />

        <path d="M420 442 V454" />

        <path d="M57 454 H420 L644 333" />

        <path d="M45 466 H423 L658 339" />

        <path d="M95 428 L435 428 L603 337" />

        <path d="M110 416 L450 416" />

        <path d="M280 328 L280 350" />
      </g>

      {/* Ground-floor structure */}
      <g
        data-stage="ground"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        <path d="M105 428 V275 H410 V428" />

        <path d="M410 275 L600 172 V325 L410 428" />

        <path d="M105 275 L295 172 H600" />

        <path d="M115 428 V285 H400 V428" />

        <path d="M295 172 V328" opacity="0.3" />

        <path d="M105 275 H410" />

        <path d="M105 428 H410" />

        <path d="M600 172 V325" />

        <path d="M105 428 L295 325" opacity="0.3" />
      </g>

      {/* Ground-floor slab */}
      <g
        data-stage="slab"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        <path d="M90 275 H420 L615 169 H285 Z" />

        <path d="M90 275 V287 H420 L615 181 V169" />

        <path d="M420 275 V287" />

        <path d="M90 281 H420 L615 175" />
      </g>

      {/* First floor */}
      <g
        data-stage="upper"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        <path d="M135 275 V130 H440 V264" />

        <path d="M440 130 L600 43 V177 L440 264" />

        <path d="M135 130 L295 43 H600" />

        <path d="M145 264 V140 H430 V264" />

        <path d="M295 43 V169" opacity="0.25" />

        <path d="M135 130 H440" />

        <path d="M135 264 H440" />
      </g>

      {/* Flat roof */}
      <g
        data-stage="roof"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      >
        <path d="M120 130 H450 L615 40 H285 Z" />

        <path d="M120 130 V142 H450 L615 52 V40" />

        <path d="M450 130 V142" />

        <path d="M135 122 H445 L595 40" />

        <path d="M120 136 H450 L615 46" />

        <path d="M285 40 L285 32 H615 V40" />

        <path d="M285 32 L120 122 V130" />
      </g>

      {/* Ground-floor windows and doors */}
      <g
        data-stage="openings"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        <path d="M125 300 H225 V415 H125 Z" />

        <path d="M132 307 H218 V408 H132 Z" />

        <path d="M175 307 V408" />

        <path d="M132 357 H218" />

        <path d="M245 300 H315 V428 H245 Z" />

        <path d="M252 307 H308 V428 H252 Z" />

        <path d="M280 307 V428" />

        <path d="M270 365 V380" />

        <path d="M290 365 V380" />

        <path d="M330 300 H395 V415 H330 Z" />

        <path d="M337 307 H388 V408 H337 Z" />

        <path d="M362 307 V408" />

        <path d="M337 357 H388" />

        {/* Side elevation glazing */}
        <path d="M430 286 L485 256 V380 L430 410 Z" />

        <path d="M437 290 L478 268 V375 L437 398 Z" />

        <path d="M457 279 V386" />

        <path d="M437 344 L478 322" />

        <path d="M500 248 L575 207 V331 L500 372 Z" />

        <path d="M507 252 L568 219 V326 L507 359 Z" />

        <path d="M537 235 V343" />

        <path d="M507 306 L568 273" />

        {/* Upper-floor glazing */}
        <path d="M155 154 H275 V250 H155 Z" />

        <path d="M162 161 H268 V243 H162 Z" />

        <path d="M197 161 V243" />

        <path d="M233 161 V243" />

        <path d="M162 202 H268" />

        <path d="M295 154 H420 V250 H295 Z" />

        <path d="M302 161 H413 V243 H302 Z" />

        <path d="M339 161 V243" />

        <path d="M376 161 V243" />

        <path d="M302 202 H413" />

        <path d="M458 143 L520 109 V210 L458 244 Z" />

        <path d="M465 147 L513 121 V205 L465 231 Z" />

        <path d="M489 134 V218" />

        <path d="M535 101 L583 75 V176 L535 202 Z" />

        <path d="M542 105 L576 87 V171 L542 189 Z" />
      </g>

      {/* Balcony */}
      <g
        data-stage="details"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      >
        <path d="M110 268 H440 L605 178" />

        <path d="M110 220 H440 L605 130" />

        <path d="M110 220 V268" />

        <path d="M440 220 V268" />

        <path d="M605 130 V178" />

        <path d="M110 224 H440 L605 134" />

        {Array.from({ length: 11 }, (_, index) => (
          <path
            key={`balcony-${index}`}
            d={`M${140 + index * 27} 220 V268`}
          />
        ))}

        {Array.from({ length: 5 }, (_, index) => (
          <path
            key={`side-balcony-${index}`}
            d={`M${465 + index * 27} ${206 - index * 15}
                V${254 - index * 15}`}
          />
        ))}

        {/* Entrance steps */}
        <path d="M230 428 H325 L350 441 H205 Z" />

        <path d="M205 441 V447 H350 V441" />

        <path d="M195 447 H360 V454 H195 Z" />

        {/* Roof details */}
        <path d="M180 100 L290 40 H390 L280 100 Z" />

        <path d="M180 100 V108 H280 L390 48 V40" />

        {/* Subtle glazing reflection lines */}
        <path
          d="M164 240 L230 163 M305 239 L365 163"
          opacity="0.3"
        />

        <path
          d="M135 402 L210 315 M343 400 L385 350"
          opacity="0.3"
        />

        {/* Architectural construction lines */}
        <path
          d="M135 130 V20 M440 130 V20
             M105 428 V500 M410 428 V500
             M600 43 H660 M600 325 H660"
          strokeDasharray="4 5"
          opacity="0.35"
        />
      </g>

      {/* Measurements */}
      <g data-stage="measurements">
        <DimensionLine
          x1={105}
          y1={492}
          x2={410}
          y2={492}
          label="15.20 M"
        />

        <DimensionLine
          x1={42}
          y1={428}
          x2={42}
          y2={130}
          label="8.60 M"
        />

        <DimensionLine
          x1={135}
          y1={22}
          x2={440}
          y2={22}
          label="12.40 M"
        />

        <DimensionLine
          x1={445}
          y1={485}
          x2={655}
          y2={371}
          label="10.80 M"
        />

        <Crosshair x={70} y={442} />
        <Crosshair x={420} y={442} />
        <Crosshair x={630} y={328} />
        <Crosshair x={120} y={130} />

        <text
          x="485"
          y="500"
          className="blueprint-measurement"
        >
          ELEVATION / 01
        </text>

        <text
          x="485"
          y="518"
          className="blueprint-measurement"
        >
          SCALE / 1:100
        </text>

        <text
          x="70"
          y="540"
          className="blueprint-measurement"
        >
          ARCHITECTURAL STUDY — ZAMEEN
        </text>
      </g>
    </svg>
  );
}