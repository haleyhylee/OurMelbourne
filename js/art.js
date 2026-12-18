// OurMelbourne: 스티커 그림 (SVG). 크레용 질감은 index.html 의 #crayon 필터가 입혀요.
// 새 그림은 여기 ART 에 넣고, 장소에 연결은 places.js 의 PLACE_ART 나 장소 줄의 그림 이름으로 해요.

const ART = {
  rotunda: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="58" r="46" fill="#CFE0EA"/>
      <ellipse cx="60" cy="104" rx="52" ry="7" fill="#B7CC98"/>
      <circle cx="14" cy="88" r="10" fill="#93B27C"/><circle cx="106" cy="90" r="8" fill="#7FA06A"/>
      <path d="M58.5 14l1.5-6 1.5 6v6h-3z" fill="#8E8576"/>
      <path d="M30 44a30 26 0 0 1 60 0z" fill="#D2CBBC"/>
      <path d="M60 18a30 26 0 0 1 30 26H60z" fill="#BEB5A4"/>
      <path d="M46 44c0-10 4-18 14-24M74 44c0-10-4-18-14-24M60 20v24" stroke="#A89F8E" stroke-width="1.6" fill="none"/>
      <rect x="26" y="44" width="68" height="6" rx="2" fill="#A89F8E"/>
      <rect x="30" y="50" width="60" height="4" fill="#968D7C"/>
      <rect x="33" y="54" width="7" height="34" rx="1.5" fill="#DCD5C7"/><rect x="47" y="54" width="7" height="34" rx="1.5" fill="#DCD5C7"/>
      <rect x="66" y="54" width="7" height="34" rx="1.5" fill="#DCD5C7"/><rect x="80" y="54" width="7" height="34" rx="1.5" fill="#DCD5C7"/>
      <rect x="37" y="54" width="3" height="34" fill="#C2B9A8"/><rect x="51" y="54" width="3" height="34" fill="#C2B9A8"/>
      <rect x="70" y="54" width="3" height="34" fill="#C2B9A8"/><rect x="84" y="54" width="3" height="34" fill="#C2B9A8"/>
      <rect x="31" y="54" width="11" height="3" fill="#A89F8E"/><rect x="45" y="54" width="11" height="3" fill="#A89F8E"/>
      <rect x="64" y="54" width="11" height="3" fill="#A89F8E"/><rect x="78" y="54" width="11" height="3" fill="#A89F8E"/>
      <rect x="26" y="88" width="68" height="5" rx="1.5" fill="#B3AA99"/>
      <rect x="20" y="93" width="80" height="6" rx="2" fill="#968D7C"/></svg>`,
  flagstaff: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="58" r="46" fill="#CFE0EA"/>
      <circle cx="24" cy="40" r="16" fill="#93B27C"/><circle cx="40" cy="30" r="14" fill="#7FA06A"/>
      <circle cx="92" cy="34" r="17" fill="#7FA06A"/><circle cx="106" cy="46" r="12" fill="#A9C28A"/>
      <rect x="38" y="40" width="4" height="46" fill="#9C8466"/><rect x="94" y="46" width="4" height="40" fill="#9C8466"/>
      <ellipse cx="60" cy="100" rx="56" ry="12" fill="#A9C28A"/>
      <path d="M18 98h84l-6-7H24z" fill="#71695F"/>
      <path d="M26 91h68l-6-7H32z" fill="#8A8176"/>
      <path d="M34 84h52l-5-6H39z" fill="#9D9488"/>
      <ellipse cx="60" cy="81" rx="13" ry="2.4" fill="#F4EEDF"/>
      <rect x="52" y="70" width="16" height="8" rx="1" fill="#C2B7A2"/>
      <rect x="54" y="38" width="12" height="32" fill="#D2C8B4"/>
      <rect x="61" y="38" width="5" height="32" fill="#B3A893"/>
      <rect x="51" y="34" width="18" height="5" rx="1" fill="#B3A893"/>
      <rect x="55" y="22" width="10" height="12" fill="#D2C8B4"/>
      <path d="M53 22h14l-7-12z" fill="#C2B7A2"/>
      <path d="M60 10l7 12h-7z" fill="#A69B86"/>
      <rect x="57.5" y="44" width="5" height="9" rx="2.5" fill="#9D9488"/></svg>`,
  carltonGardens: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="56" r="48" fill="#CFE0EA"/>
      <ellipse cx="60" cy="104" rx="56" ry="9" fill="#A9C28A"/>
      <rect x="22" y="58" width="76" height="34" fill="#E2D3B6"/>
      <rect x="22" y="56" width="76" height="4" fill="#B8A685"/>
      <rect x="46" y="44" width="28" height="48" fill="#EADCC0"/>
      <path d="M45 44h30l-15-8z" fill="#C9B795"/>
      <path d="M47 34a13 15 0 0 1 26 0z" fill="#6F8496"/>
      <path d="M60 19a13 15 0 0 1 13 15H60z" fill="#5A6E80"/>
      <rect x="46" y="33" width="28" height="4" fill="#B8A685"/>
      <rect x="58.5" y="12" width="3" height="8" fill="#6F8496"/><circle cx="60" cy="11" r="2" fill="#E9C46A"/>
      <path d="M52 76a8 9 0 0 1 16 0v16H52z" fill="#9C876A"/>
      <rect x="27" y="64" width="5" height="9" rx="2.5" fill="#8FA8BA"/><rect x="36" y="64" width="5" height="9" rx="2.5" fill="#8FA8BA"/>
      <rect x="79" y="64" width="5" height="9" rx="2.5" fill="#8FA8BA"/><rect x="88" y="64" width="5" height="9" rx="2.5" fill="#8FA8BA"/>
      <rect x="50" y="48" width="5" height="9" rx="2.5" fill="#8FA8BA"/><rect x="65" y="48" width="5" height="9" rx="2.5" fill="#8FA8BA"/>
      <rect x="9" y="40" width="5" height="58" fill="#8A6E50"/><circle cx="12" cy="34" r="18" fill="#6F955C"/><circle cx="24" cy="24" r="11" fill="#86A86E"/>
      <rect x="106" y="42" width="5" height="56" fill="#8A6E50"/><circle cx="108" cy="36" r="17" fill="#6F955C"/><circle cx="96" cy="26" r="10" fill="#86A86E"/>
      <ellipse cx="60" cy="103" rx="17" ry="4" fill="#7FB2C8"/>
      <path d="M45 101h30l-4-5H49z" fill="#FFFFFF"/>
      <rect x="57.5" y="86" width="5" height="11" fill="#F4F0E8"/>
      <ellipse cx="60" cy="86" rx="9" ry="2.6" fill="#FFFFFF"/>
      <rect x="58.5" y="78" width="3" height="8" fill="#F4F0E8"/>
      <ellipse cx="60" cy="78" rx="5" ry="1.8" fill="#FFFFFF"/>
      <path d="M54 86q-4 4-6 11M66 86q4 4 6 11" stroke="#BFDCE6" stroke-width="1.6" fill="none"/></svg>`,
  ngv: `<svg viewBox="0 0 120 120">
      <rect x="18" y="50" width="84" height="44" fill="#8E969C"/>
      <path d="M18 64h84M18 78h84" stroke="#7E868C" stroke-width="1"/>
      <path d="M30 54v40M90 54v40" stroke="#7E868C" stroke-width="1"/>
      <path d="M18 50h84l-4 4H22z" fill="#5F676D"/>
      <path d="M14 34h92l12 9H2z" fill="#6A7278"/>
      <path d="M14 34h92l2 2H12z" fill="#8A9298"/>
      <path d="M2 43h116v3H2z" fill="#5E666C"/>
      <path d="M2 46h116l-16 4H18z" fill="#40474C"/>
      <path d="M24 46h3v4h-3zM36 46h3v4h-3zM48 46h3v4h-3zM60 46h3v4h-3zM72 46h3v4h-3zM84 46h3v4h-3zM96 46h3v4h-3z" fill="#2F3539"/>
      <rect x="31" y="62" width="9" height="13" fill="#D9B98A"/><rect x="80" y="62" width="9" height="13" fill="#C98D7A"/>
      <path d="M44 94V68a16 16 0 0 1 32 0v26z" fill="#5A6268"/>
      <path d="M47 94V69a13 13 0 0 1 26 0v25z" fill="#A9D3E3"/>
      <path d="M51 94V64M55 94V59M60 94V57M65 94V59M69 94V64" stroke="#E4F3F8" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="2" y="94" width="116" height="9" rx="2" fill="#7FB2C8"/>
      <path d="M10 98q6-2 12 0t12 0M78 98q6-2 12 0t12 0" stroke="#D3E8EF" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="94" width="32" height="9" fill="#B3ADA3"/></svg>`,
  stPatricks: `<svg viewBox="0 0 120 120">
      <path d="M60 4l7 34H53z" fill="#5C626B"/>
      <path d="M60 4l7 34h-7z" fill="#4A5058"/>
      <circle cx="60" cy="4" r="1.8" fill="#E9C46A"/>
      <rect x="51" y="38" width="18" height="60" fill="#70767F"/>
      <path d="M51 38h18v4H51z" fill="#5C626B"/>
      <path d="M57 50a3 3 0 0 1 6 0v10h-6z" fill="#3E444C"/>
      <path d="M33 22l5 26h-10z" fill="#5C626B"/><path d="M87 22l5 26h-10z" fill="#5C626B"/>
      <rect x="28" y="48" width="10" height="50" fill="#70767F"/><rect x="82" y="48" width="10" height="50" fill="#70767F"/>
      <path d="M38 62l13-12v48H38zM82 62L69 50v48h13z" fill="#5C626B"/>
      <path d="M8 64l12-12 8 8v38H8z" fill="#7A8089"/><path d="M112 64l-12-12-8 8v38h20z" fill="#7A8089"/>
      <path d="M8 64l12-12 8 8" stroke="#4A5058" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M112 64l-12-12-8 8" stroke="#4A5058" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <circle cx="60" cy="70" r="6.5" fill="#3E444C"/><circle cx="60" cy="70" r="4.6" fill="#C9504B"/><path d="M60 65.4v9.2M55.4 70h9.2" stroke="#E9C46A" stroke-width="1"/>
      <path d="M13 92V76a3 3 0 0 1 6 0v16zM21 92V76a3 3 0 0 1 6 0v16zM93 92V76a3 3 0 0 1 6 0v16zM101 92V76a3 3 0 0 1 6 0v16z" fill="#A9BFD3"/>
      <path d="M30 70a3 3 0 0 1 6 0v10h-6zM84 70a3 3 0 0 1 6 0v10h-6z" fill="#A9BFD3"/>
      <path d="M55 98V86a5 5 0 0 1 10 0v12z" fill="#4A3B32"/>
      <rect x="4" y="98" width="112" height="5" rx="2" fill="#9AA0A6"/></svg>`,
  melonBingsu: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="98" rx="50" ry="10" fill="#B08A5E"/>
      <ellipse cx="60" cy="96" rx="42" ry="7" fill="#C9A274"/>
      <path d="M28 70h64l-6 22a6 6 0 0 1-6 4H40a6 6 0 0 1-6-4z" fill="#FBF8F1"/>
      <path d="M28 70h64l-1 4H29z" fill="#E7E1D6"/>
      <path d="M30 70c0-22 13-36 30-36s30 14 30 36z" fill="#F7D872"/><path d="M38 62q8-4 14 0t14 0 14 0" stroke="#EEC04E" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M24 72c2-10 10-14 18-12l-4 12z" fill="#C8E29A"/><path d="M24 72c2-10 10-14 18-12" stroke="#7FB04F" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M96 72c-2-10-10-14-18-12l4 12z" fill="#C8E29A"/><path d="M96 72c-2-10-10-14-18-12" stroke="#7FB04F" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M40 66c0-9 6-15 13-15l2 14z" fill="#D2E8A8"/><path d="M40 66c0-9 6-15 13-15" stroke="#8FBF5C" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M80 66c0-9-6-15-13-15l-2 14z" fill="#D2E8A8"/><path d="M80 66c0-9-6-15-13-15" stroke="#8FBF5C" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M50 68l4-12 6 10 6-10 4 12z" fill="#BFDD8C"/>
      <circle cx="60" cy="38" r="14" fill="#F3C845"/>
      <path d="M50 34q5-4 10 0t10 0M49 40q5-4 11 0t11 0M53 46q4-3 7 0t7 0" stroke="#E2A928" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="104" cy="84" rx="8" ry="3" fill="#E7E1D6"/><path d="M96 84v-6h16v6z" fill="#FBF8F1"/><ellipse cx="104" cy="78" rx="8" ry="2.6" fill="#F3D27A"/></svg>`,
  toteBag: `<svg viewBox="0 0 120 120">
      <path d="M38 41L57 12h4l20 29" stroke="#18213A" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M48 41L58 17h3l11 24" stroke="#1F2A44" stroke-width="4.5" fill="none" stroke-linejoin="round"/>
      <path d="M26 40h68l6 62H20z" fill="#24304D"/>
      <path d="M60 40h34l6 62H60z" fill="#1F2A44"/>
      <rect x="34" y="52" width="52" height="2.6" rx="1.3" fill="#F2DFAE"/>
      <rect x="36" y="60" width="38" height="7" rx="2" fill="#F2DFAE"/>
      <rect x="36" y="71" width="28" height="7" rx="2" fill="#F2DFAE"/>
      <rect x="36" y="82" width="36" height="7" rx="2" fill="#F2DFAE"/>
      <rect x="32" y="94" width="56" height="2.6" rx="1.3" fill="#F2DFAE"/></svg>`,
  stAliBag: `<svg viewBox="0 0 120 120">
      <path d="M36 16h48l4 6v80H32V22z" fill="#2A2725"/>
      <rect x="36" y="14" width="48" height="5" rx="1" fill="#1E1C1B"/>
      <rect x="46" y="22" width="28" height="44" fill="#EE6A2C"/>
      <rect x="52" y="27" width="16" height="2.4" rx="1" fill="#3A2218"/>
      <circle cx="60" cy="44" r="5" stroke="#C9531F" stroke-width="1.4" fill="none"/>
      <rect x="50" y="56" width="20" height="2.4" rx="1" fill="#3A2218"/><rect x="52" y="60" width="16" height="2" rx="1" fill="#3A2218"/>
      <rect x="41" y="73" width="38" height="8" rx="2" fill="#F4F1EA"/>
      <rect x="39" y="84" width="42" height="8" rx="2" fill="#F4F1EA"/>
      <rect x="56" y="96" width="8" height="2" rx="1" fill="#F4F1EA"/></svg>`,
  sevenSeedsBag: `<svg viewBox="0 0 120 120">
      <path d="M34 22h52l4 8v72H30V30z" fill="#ECE7DD"/>
      <path d="M72 30h18v72H72z" fill="#DFD9CC"/>
      <path d="M34 22l-4 8h60l-4-8z" fill="#D6CFC1"/>
      <path d="M36 44q8-2 12-8 4 3 7 1 3-6 7-9 4 5 9 9 5-1 9 3 4 2 6 3M36 49q9-2 13-7 4 3 7 1 4-5 7-7 4 5 9 8 5 0 9 3 3 1 5 2M36 54q10-1 14-5 5 2 8 0 4-4 7-5 4 4 9 6 4 1 8 2 3 1 4 2" stroke="#2F4D8A" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="45" y="62" width="30" height="3" rx="1.5" fill="#2F4D8A"/><rect x="45" y="68" width="30" height="3" rx="1.5" fill="#2F4D8A"/>
      <path d="M30 78h60v24H30z" fill="#2F4D8A"/>
      <rect x="38" y="82" width="44" height="14" rx="1.5" fill="#F7F4EE"/>
      <rect x="38" y="82" width="44" height="3.4" fill="#E2573A"/>
      <rect x="45" y="89" width="30" height="3" rx="1.5" fill="#E2573A"/></svg>`,
  jadeCup: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="90" rx="50" ry="14" fill="#6FB39A"/>
      <ellipse cx="60" cy="88" rx="42" ry="10" fill="#8CC7B0"/>
      <ellipse cx="60" cy="88" rx="22" ry="5" fill="#6FB39A"/>
      <path d="M84 56h4a11 11 0 0 1 0 22h-6" stroke="#6FB39A" stroke-width="6" fill="none"/>
      <path d="M30 50h58v14c0 16-13 24-29 24S30 80 30 64z" fill="#7DBFA6"/>
      <path d="M70 50h18v14c0 12-8 20-18 22z" fill="#6FB39A"/>
      <ellipse cx="59" cy="50" rx="29" ry="8" fill="#F3E6D2"/>
      <ellipse cx="59" cy="49" rx="22" ry="5.5" fill="#7A4B32"/>
      <path d="M45 48h2M51 46h2M57 50h2M63 47h2M69 49h2M54 52h2M66 52h1.5M48 51h1.5" stroke="#4A2E20" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  apostles: `<svg viewBox="0 0 120 120">
      <rect x="6" y="70" width="108" height="28" rx="4" fill="#8FB8C4"/>
      <path d="M14 86q8-4 16 0t16 0 16 0 16 0 16 0 16 0" stroke="#D3E2E6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M6 44c10-4 22-2 26 6v28H6z" fill="#D9A86A"/>
      <path d="M42 80V52c2-8 12-8 14 0v28z" fill="#E3B677"/>
      <path d="M66 80V40c2-10 14-10 16 0v40z" fill="#D9A86A"/>
      <path d="M92 80V58c2-6 10-6 12 0v22z" fill="#E3B677"/>
      <path d="M70 48h8M46 60h6M10 54h12" stroke="#C48F55" stroke-width="2" stroke-linecap="round"/></svg>`,
  steamTrain: `<svg viewBox="0 0 120 120">
      <circle cx="34" cy="22" r="8" fill="#E9E3D6"/><circle cx="24" cy="14" r="6" fill="#EFEADF"/><circle cx="44" cy="30" r="6" fill="#E3DCCD"/>
      <rect x="28" y="34" width="10" height="16" fill="#3E3A36"/>
      <rect x="18" y="48" width="56" height="30" rx="6" fill="#C9504B"/>
      <rect x="62" y="36" width="34" height="42" rx="4" fill="#2F4F3E"/>
      <rect x="68" y="42" width="22" height="14" rx="2" fill="#F2D98A"/>
      <rect x="12" y="76" width="90" height="6" rx="2" fill="#3E3A36"/>
      <circle cx="32" cy="88" r="9" fill="#3E3A36"/><circle cx="56" cy="88" r="9" fill="#3E3A36"/><circle cx="84" cy="88" r="9" fill="#3E3A36"/>
      <circle cx="32" cy="88" r="3" fill="#C9504B"/><circle cx="56" cy="88" r="3" fill="#C9504B"/><circle cx="84" cy="88" r="3" fill="#C9504B"/>
      <path d="M6 100h108" stroke="#9C8466" stroke-width="3" stroke-linecap="round"/></svg>`,
  hotSpring: `<svg viewBox="0 0 120 120">
      <path d="M40 22c-6 8 6 12 0 20M60 18c-6 8 6 12 0 20M80 22c-6 8 6 12 0 20" stroke="#D6CFC2" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="76" rx="50" ry="24" fill="#C9B89A"/>
      <ellipse cx="60" cy="72" rx="40" ry="16" fill="#8FC7C4"/>
      <path d="M34 72q6-4 12 0t12 0 12 0 12 0" stroke="#C3E3E0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="18" cy="70" r="7" fill="#A8B59A"/><circle cx="102" cy="76" r="8" fill="#9AA88C"/><circle cx="92" cy="62" r="5" fill="#B7C3A8"/></svg>`,
  filmReel: `<svg viewBox="0 0 120 120">
      <circle cx="50" cy="52" r="34" fill="#3E3A36"/>
      <circle cx="50" cy="52" r="6" fill="#FBF6EC"/>
      <circle cx="50" cy="32" r="8" fill="#FBF6EC"/><circle cx="50" cy="72" r="8" fill="#FBF6EC"/>
      <circle cx="30" cy="52" r="8" fill="#FBF6EC"/><circle cx="70" cy="52" r="8" fill="#FBF6EC"/>
      <path d="M70 84c14 4 26 4 40-6v14c-14 10-26 10-40 6z" fill="#E9B44C"/>
      <path d="M76 88h4M88 89h4M100 86h4" stroke="#3E3A36" stroke-width="3" stroke-linecap="round"/></svg>`,
  padlock: `<svg viewBox="0 0 120 120">
      <path d="M40 54V40a20 20 0 0 1 40 0v14" stroke="#9AA6AE" stroke-width="9" fill="none"/>
      <rect x="28" y="52" width="64" height="48" rx="8" fill="#E9B44C"/>
      <circle cx="60" cy="72" r="7" fill="#5A3A28"/><rect x="57" y="74" width="6" height="14" rx="2" fill="#5A3A28"/>
      <path d="M96 30l8-6M100 44h10M94 18l4-8" stroke="#C9504B" stroke-width="3" stroke-linecap="round"/></svg>`,
  lookout: `<svg viewBox="0 0 120 120">
      <circle cx="88" cy="44" r="10" fill="#F2C14E"/>
      <path d="M4 100c20-42 60-50 80-20l32 20z" fill="#A9C28A"/>
      <path d="M80 82c10 0 22 6 36 18H70z" fill="#A9C4CF"/>
      <rect x="40" y="58" width="22" height="5" rx="2" fill="#9C8466"/>
      <rect x="42" y="62" width="3" height="10" fill="#9C8466"/><rect x="57" y="62" width="3" height="10" fill="#9C8466"/>
      <path d="M30 70v-14" stroke="#7FA06A" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="52" r="7" fill="#7FA06A"/></svg>`,
  stateLibrary: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="103" rx="56" ry="9" fill="#9DBF78"/>
      <rect x="57" y="12" width="6" height="8" rx="1.5" fill="#6F9A86"/><circle cx="60" cy="11" r="1.8" fill="#E9C46A"/>
      <path d="M38 40a22 21 0 0 1 44 0z" fill="#86AE9A"/>
      <path d="M60 19a22 21 0 0 1 22 21H60z" fill="#729C88"/>
      <path d="M49 39c0-9 4-16 11-19M71 39c0-9-4-16-11-19M60 20v19" stroke="#5E8676" stroke-width="1.5" fill="none"/>
      <rect x="37" y="38" width="46" height="5" fill="#C9AE84"/>
      <rect x="22" y="43" width="76" height="16" fill="#CDB184"/>
      <rect x="22" y="43" width="76" height="2.4" fill="#B89A6C"/>
      <rect x="8" y="58" width="104" height="40" fill="#DCC193"/>
      <rect x="8" y="58" width="104" height="5" fill="#C5A877"/>
      <rect x="13" y="68" width="6" height="11" rx="3" fill="#A88B62"/><rect x="22" y="68" width="6" height="11" rx="3" fill="#A88B62"/>
      <rect x="13" y="84" width="6" height="9" rx="1" fill="#A88B62"/><rect x="22" y="84" width="6" height="9" rx="1" fill="#A88B62"/>
      <rect x="92" y="68" width="6" height="11" rx="3" fill="#A88B62"/><rect x="101" y="68" width="6" height="11" rx="3" fill="#A88B62"/>
      <rect x="92" y="84" width="6" height="9" rx="1" fill="#A88B62"/><rect x="101" y="84" width="6" height="9" rx="1" fill="#A88B62"/>
      <path d="M31 56L60 42l29 14z" fill="#D9BC88"/>
      <path d="M31 56L60 42l29 14z" stroke="#B89A6C" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <rect x="32" y="56" width="56" height="5" fill="#C9AE84"/>
      <rect x="33" y="61" width="54" height="34" fill="#C2A270"/>
      <rect x="35" y="61" width="5" height="34" fill="#F1E3C4"/><rect x="45" y="61" width="5" height="34" fill="#F1E3C4"/>
      <rect x="55" y="61" width="5" height="34" fill="#F1E3C4"/><rect x="65" y="61" width="5" height="34" fill="#F1E3C4"/>
      <rect x="75" y="61" width="5" height="34" fill="#F1E3C4"/><rect x="85" y="61" width="5" height="34" fill="#F1E3C4"/>
      <rect x="40.5" y="64" width="4" height="12" fill="#5E86AE"/><rect x="60.5" y="64" width="4" height="12" fill="#E9F0F3"/><rect x="80.5" y="64" width="4" height="12" fill="#5E86AE"/>
      <path d="M51 95V84a5 5 0 0 1 10 0v11z" fill="#7A5A3C"/>
      <path d="M28 98h64l-4-3H32z" fill="#B89A6C"/>
      <rect x="10" y="80" width="3" height="18" fill="#6B5A4A"/><circle cx="11.5" cy="77" r="3" fill="#6B5A4A"/>
      <rect x="107" y="78" width="3" height="20" fill="#8A6E50"/><circle cx="108" cy="72" r="10" fill="#6F955C"/><circle cx="114" cy="78" r="6" fill="#86A86E"/>
    </svg>`,
  lune: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="92" rx="44" ry="6" fill="#EFE3C8"/>
      <ellipse cx="22" cy="74" rx="14" ry="8" transform="rotate(-32 22 74)" fill="#DE8F3A"/>
      <ellipse cx="98" cy="74" rx="14" ry="8" transform="rotate(32 98 74)" fill="#DE8F3A"/>
      <ellipse cx="38" cy="62" rx="15" ry="16" transform="rotate(-18 38 62)" fill="#E9A24B"/>
      <ellipse cx="82" cy="62" rx="15" ry="16" transform="rotate(18 82 62)" fill="#E9A24B"/>
      <ellipse cx="60" cy="56" rx="18" ry="23" fill="#F2B85E"/>
      <ellipse cx="55" cy="46" rx="6" ry="9" transform="rotate(-15 55 46)" fill="#F8D48E"/>
      <ellipse cx="34" cy="55" rx="4" ry="6" transform="rotate(-25 34 55)" fill="#F4C474"/>
      <ellipse cx="78" cy="55" rx="4" ry="6" transform="rotate(10 78 55)" fill="#F4C474"/>
      <circle cx="47" cy="34" r="1.6" fill="#FBF1DA"/>
      <circle cx="66" cy="30" r="1.4" fill="#FBF1DA"/>
      <circle cx="72" cy="40" r="1.2" fill="#FBF1DA"/>
    </svg>`,
  market: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="22" y="36" width="76" height="6" rx="2" fill="#A8433F"/>
      <rect x="22" y="58" width="4" height="40" fill="#A8433F"/>
      <rect x="94" y="58" width="4" height="40" fill="#A8433F"/>
      <rect x="18" y="42" width="84" height="14" fill="#FBF1E0"/>
      <rect x="18" y="42" width="12" height="14" fill="#C9504B"/>
      <rect x="42" y="42" width="12" height="14" fill="#C9504B"/>
      <rect x="66" y="42" width="12" height="14" fill="#C9504B"/>
      <rect x="90" y="42" width="12" height="14" fill="#C9504B"/>
      <circle cx="24" cy="56" r="6" fill="#C9504B"/>
      <circle cx="36" cy="56" r="6" fill="#FBF1E0"/>
      <circle cx="48" cy="56" r="6" fill="#C9504B"/>
      <circle cx="60" cy="56" r="6" fill="#FBF1E0"/>
      <circle cx="72" cy="56" r="6" fill="#C9504B"/>
      <circle cx="84" cy="56" r="6" fill="#FBF1E0"/>
      <circle cx="96" cy="56" r="6" fill="#C9504B"/>
      <circle cx="38" cy="74" r="7" fill="#EE8A3C"/>
      <circle cx="50" cy="72" r="6" fill="#F2A64B"/>
      <circle cx="62" cy="74" r="7" fill="#D9534F"/>
      <circle cx="75" cy="73" r="6.5" fill="#9BBF5A"/>
      <circle cx="86" cy="75" r="6" fill="#B4CF6E"/>
      <rect x="28" y="78" width="64" height="20" rx="3" fill="#E2BD84"/>
      <rect x="28" y="86" width="64" height="2.5" fill="#D2A86A"/>
    </svg>`,
  flinders: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 8v10" stroke="#6B5A4A" stroke-width="1.4"/><path d="M60 8h8l-2 2.5 2 2.5h-8z" fill="#7FA6C9"/>
      <rect x="56" y="17" width="8" height="7" rx="1.5" fill="#6F9A86"/>
      <path d="M40 46a20 23 0 0 1 40 0z" fill="#7FA89A"/>
      <path d="M60 23a20 23 0 0 1 20 23H60z" fill="#6A9584"/>
      <path d="M50 44V32M60 44V24M70 44V32" stroke="#5E8676" stroke-width="1.5"/>
      <rect x="40" y="44" width="40" height="4" fill="#D99F3E"/>
      <path d="M8 50a7 8 0 0 1 14 0z" fill="#7FA89A"/><path d="M98 50a7 8 0 0 1 14 0z" fill="#7FA89A"/>
      <rect x="9" y="50" width="12" height="10" fill="#EDBE57"/><rect x="99" y="50" width="12" height="10" fill="#EDBE57"/>
      <rect x="20" y="47" width="80" height="12" fill="#E2AE52"/>
      <rect x="20" y="46" width="80" height="2.4" fill="#C9573C"/>
      <path d="M25 51.5h6M35 51.5h6M79 51.5h6M89 51.5h6" stroke="#C98A3A" stroke-width="3" stroke-linecap="round"/>
      <rect x="8" y="58" width="104" height="40" fill="#EDBE57"/>
      <path d="M34 62L60 47l26 15z" fill="#E7A94C"/>
      <path d="M34 62L60 47l26 15" stroke="#C98A3A" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <circle cx="60" cy="56.5" r="4.8" fill="#DCE9EE" stroke="#8A5A32" stroke-width="1.4"/>
      <path d="M60 54v2.6l1.8 1" stroke="#6B4A35" stroke-width="1" fill="none" stroke-linecap="round"/>
      <rect x="8" y="62" width="104" height="3" fill="#C9573C"/>
      <rect x="8" y="78" width="104" height="2.4" fill="#C9573C"/>
      <rect x="33" y="62" width="4" height="36" fill="#D99F3E"/><rect x="83" y="62" width="4" height="36" fill="#D99F3E"/>
      <rect x="15" y="67" width="6" height="9" rx="3" fill="#B9643F"/><rect x="24" y="67" width="6" height="9" rx="3" fill="#B9643F"/>
      <rect x="90" y="67" width="6" height="9" rx="3" fill="#B9643F"/><rect x="99" y="67" width="6" height="9" rx="3" fill="#B9643F"/>
      <rect x="15" y="84" width="6" height="10" rx="3" fill="#B9643F"/><rect x="24" y="84" width="6" height="10" rx="3" fill="#B9643F"/>
      <rect x="90" y="84" width="6" height="10" rx="3" fill="#B9643F"/><rect x="99" y="84" width="6" height="10" rx="3" fill="#B9643F"/>
      <rect x="45" y="66" width="30" height="8" fill="#B9643F"/>
      <path d="M48 66v8M54 66v8M60 66v8M66 66v8M72 66v8" stroke="#EDBE57" stroke-width="1.4"/>
      <path d="M42 98V88a18 16 0 0 1 36 0v10z" fill="#E7A94C"/>
      <path d="M46 98V89a14 12 0 0 1 28 0v9z" fill="#6B4A35"/>
      <path d="M46 89a14 12 0 0 1 28 0" stroke="#C98A3A" stroke-width="1.4" fill="none"/>
      <path d="M53 98V90M60 98V87M67 98V90" stroke="#8A6A4A" stroke-width="1.2"/>
      <rect x="4" y="97" width="112" height="4" rx="2" fill="#B9A27C"/>
    </svg>`,
  noodleBowl: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="66" y="16" width="5" height="54" rx="2.5" transform="rotate(28 68 43)" fill="#6B4A35"/>
      <rect x="76" y="18" width="5" height="54" rx="2.5" transform="rotate(34 78 45)" fill="#7E5A42"/>
      <ellipse cx="60" cy="60" rx="40" ry="8" fill="#F5E0B8"/>
      <path d="M30 59c5-5 9 3 14-2s9 3 14-2 9 3 14-2 9 3 14-2" stroke="#EFC36A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <circle cx="44" cy="57" r="3" fill="#8DB45A"/>
      <circle cx="70" cy="58" r="3" fill="#8DB45A"/>
      <circle cx="58" cy="55" r="2.6" fill="#D9534F"/>
      <path d="M20 61h80a40 34 0 0 1-80 0z" fill="#E26D4F"/>
      <path d="M28 72h64" stroke="#EE9174" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>
      <rect x="47" y="92" width="26" height="6" rx="3" fill="#C2553B"/>
    </svg>`,
  pasta: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="68" rx="48" ry="30" fill="#E9DCC0"/>
      <ellipse cx="60" cy="66" rx="36" ry="21" fill="#F7EEDB"/>
      <ellipse cx="60" cy="62" rx="24" ry="14" fill="#F0BF5C"/>
      <path d="M44 62c4-8 28-8 32 0M48 66c4-5 20-5 24 0M50 58c4-4 16-4 20 0" stroke="#F8D88E" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <ellipse cx="70" cy="52" rx="6" ry="3.4" transform="rotate(-30 70 52)" fill="#7FA06A"/>
      <ellipse cx="76" cy="56" rx="5" ry="3" transform="rotate(20 76 56)" fill="#93B27C"/>
      <circle cx="50" cy="56" r="3.4" fill="#E26D4F"/>
      <circle cx="58" cy="68" r="2.8" fill="#E26D4F"/>
      <rect x="94" y="30" width="4" height="40" rx="2" transform="rotate(20 96 50)" fill="#B9A88F"/>
    </svg>`,
  tomato: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="66" r="32" fill="#E8673F"/>
      <circle cx="92" cy="50" r="10" fill="#FBF7EC"/>
      <path d="M60 36l4-14 2 13 12-6-8 10 13 3-14 2 2 10-9-8-9 8 2-10-14-2 13-3-8-10 12 6z" fill="#2D4A63"/>
    </svg>`,
  coffee: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="58" cy="92" rx="40" ry="8" fill="#E9C894"/>
      <path d="M82 54h6a10 10 0 0 1 0 20h-6" stroke="#C98A4B" stroke-width="6" fill="none"/>
      <path d="M28 48h56v18c0 15-12.5 24-28 24S28 81 28 66z" fill="#C98A4B"/>
      <ellipse cx="56" cy="48" rx="28" ry="7" fill="#6B4A35"/>
      <path d="M52 47c-3-3 1-6 4-3 3-3 7 0 4 3l-4 3z" fill="#F3E0C2"/>
      <path d="M48 36c-3-4 3-6 0-11M60 34c-3-4 3-6 0-11" stroke="#DCC7A6" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`,
  books: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="22" y="80" width="78" height="16" rx="3" fill="#7FA06A"/>
      <rect x="94" y="82" width="4" height="12" fill="#F3E7CF"/>
      <rect x="28" y="64" width="66" height="16" rx="3" fill="#E9B44C"/>
      <rect x="88" y="66" width="4" height="12" fill="#F3E7CF"/>
      <rect x="18" y="48" width="74" height="16" rx="3" fill="#C9504B"/>
      <rect x="86" y="50" width="4" height="12" fill="#F3E7CF"/>
      <path d="M62 48V30l6 5 6-5v18z" fill="#6F9A73"/>
      <rect x="32" y="54" width="20" height="3" rx="1.5" fill="#E28A84"/>
    </svg>`,
  tram: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M52 28l8-10 8 10" stroke="#4A3B32" stroke-width="3" stroke-linecap="round" fill="none"/>
      <rect x="22" y="30" width="76" height="56" rx="12" fill="#4F7A5F"/>
      <rect x="22" y="64" width="76" height="10" fill="#E9B44C"/>
      <rect x="30" y="38" width="16" height="18" rx="3" fill="#FBF1E0"/>
      <rect x="52" y="38" width="16" height="18" rx="3" fill="#FBF1E0"/>
      <rect x="74" y="38" width="16" height="18" rx="3" fill="#FBF1E0"/>
      <circle cx="40" cy="88" r="7" fill="#4A3B32"/>
      <circle cx="80" cy="88" r="7" fill="#4A3B32"/>
      <rect x="12" y="94" width="96" height="4" rx="2" fill="#B9A88F"/>
    </svg>`,
  dumpling: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="16" y="64" width="88" height="30" rx="7" fill="#D9B57A"/>
      <rect x="16" y="74" width="88" height="5" fill="#C49A5E"/>
      <path d="M22 66a17 15 0 0 1 34 0z" fill="#FBF1DE"/>
      <path d="M64 66a17 15 0 0 1 34 0z" fill="#FBF1DE"/>
      <path d="M42 64a18 19 0 0 1 36 0z" fill="#FFF8EA"/>
      <path d="M52 50q8-6 16 0M30 58q9-5 18 0M72 58q9-5 18 0" stroke="#EADBC0" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`,
  burger: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M22 56a38 28 0 0 1 76 0z" fill="#E9A24B"/>
      <ellipse cx="46" cy="42" rx="3" ry="1.8" fill="#FBEBC8"/>
      <ellipse cx="62" cy="36" rx="3" ry="1.8" fill="#FBEBC8"/>
      <ellipse cx="76" cy="44" rx="3" ry="1.8" fill="#FBEBC8"/>
      <path d="M18 58h84l-6 6-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5z" fill="#9BBF5A"/>
      <path d="M24 62h72l-14 12H38z" fill="#F2C94C"/>
      <rect x="20" y="64" width="80" height="13" rx="6.5" fill="#7A4B32"/>
      <rect x="22" y="80" width="76" height="14" rx="7" fill="#E39B45"/>
    </svg>`,
  pizza: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 22L98 92Q60 104 22 92z" fill="#F2C76E"/>
      <path d="M20 88Q60 102 100 88l3 7Q60 110 17 95z" fill="#D9963F"/>
      <circle cx="60" cy="50" r="6" fill="#C9504B"/>
      <circle cx="48" cy="74" r="6.5" fill="#C9504B"/>
      <circle cx="72" cy="78" r="6" fill="#C9504B"/>
      <ellipse cx="64" cy="64" rx="4" ry="2.4" transform="rotate(-30 64 64)" fill="#7FA06A"/>
      <ellipse cx="52" cy="60" rx="3.5" ry="2" transform="rotate(25 52 60)" fill="#7FA06A"/>
    </svg>`,
  taco: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="34" cy="62" r="9" fill="#9BBF5A"/>
      <circle cx="50" cy="54" r="10" fill="#B4CF6E"/>
      <circle cx="68" cy="53" r="10" fill="#9BBF5A"/>
      <circle cx="85" cy="60" r="9" fill="#B4CF6E"/>
      <circle cx="44" cy="58" r="4" fill="#D9534F"/>
      <circle cx="62" cy="52" r="4" fill="#F2EBD8"/>
      <circle cx="78" cy="56" r="4" fill="#D9534F"/>
      <path d="M18 90a42 40 0 0 1 84 0z" fill="#F2C76E"/>
      <circle cx="40" cy="78" r="2" fill="#E3A94B"/>
      <circle cx="62" cy="72" r="2" fill="#E3A94B"/>
      <circle cx="80" cy="82" r="2" fill="#E3A94B"/>
    </svg>`,
  wine: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M40 18h40c0 30-8 46-20 46S40 48 40 18z" fill="#EFE6D3"/>
      <path d="M41.5 34h37c-2 18-9 28-18.5 28S43.5 52 41.5 34z" fill="#9E3B4A"/>
      <rect x="57" y="62" width="6" height="26" fill="#E2D6BE"/>
      <ellipse cx="60" cy="92" rx="20" ry="6" fill="#E2D6BE"/>
      <ellipse cx="50" cy="28" rx="3" ry="7" fill="#FBF7EC"/>
    </svg>`,
  cloche: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="86" rx="48" ry="10" fill="#E2D6BE"/>
      <path d="M20 82a40 40 0 0 1 80 0z" fill="#C9B07A"/>
      <path d="M34 66a28 28 0 0 1 16-18" stroke="#E2CE9F" stroke-width="5" stroke-linecap="round" fill="none"/>
      <rect x="54" y="34" width="12" height="9" rx="4" fill="#A88E5A"/>
      <rect x="16" y="80" width="88" height="6" rx="3" fill="#B39B66"/>
    </svg>`,
  cake: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="94" rx="42" ry="7" fill="#EFE3C8"/>
      <path d="M22 54L96 42v48H22z" fill="#F3D9A8"/>
      <path d="M22 66L96 58v8H22z" fill="#F4B6B6"/>
      <path d="M22 78L96 74v6H22z" fill="#F4B6B6"/>
      <path d="M22 50L96 38v6L22 56z" fill="#FFF6E8"/>
      <path d="M88 36c-2-8 4-14 9-10 3 3 1 9-4 12z" fill="#D9534F"/>
      <path d="M92 26l2-6 3 5z" fill="#7FA06A"/>
    </svg>`,
  donut: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="62" r="34" fill="#E9A24B"/>
      <path d="M60 32c16 0 30 12 30 28 0 4-4 3-6 7-3 5-8 0-12 4s-6 8-12 6-6-6-12-6-8 2-12-2-3-8-8-11c-3-2-4-4-4-6 0-12 16-20 36-20z" fill="#EE9AAE"/>
      <circle cx="60" cy="60" r="10" fill="#FBF7EC"/>
      <rect x="40" y="42" width="7" height="2.6" rx="1.3" transform="rotate(30 40 42)" fill="#FBF1DE"/>
      <rect x="72" y="44" width="7" height="2.6" rx="1.3" transform="rotate(-20 72 44)" fill="#7FA6C9"/>
      <rect x="78" y="62" width="7" height="2.6" rx="1.3" transform="rotate(50 78 62)" fill="#FBF1DE"/>
      <rect x="38" y="64" width="7" height="2.6" rx="1.3" transform="rotate(-40 38 64)" fill="#9BBF5A"/>
      <rect x="58" y="38" width="7" height="2.6" rx="1.3" fill="#F2C94C"/>
    </svg>`,
  gelato: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M42 62h36L60 106z" fill="#E2B56E"/>
      <path d="M48 70l18 14M54 66l16 12M66 66L50 82" stroke="#CC9A50" stroke-width="2" fill="none"/>
      <circle cx="50" cy="56" r="14" fill="#B7D3A0"/>
      <circle cx="70" cy="56" r="14" fill="#F4C2C2"/>
      <circle cx="60" cy="38" r="15" fill="#F7E3B8"/>
      <circle cx="54" cy="34" r="3" fill="#FFF8EA"/>
    </svg>`,
  teapot: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M84 56c10-6 16-12 18-20l4 2c-2 12-8 22-20 28z" fill="#8FB3A3"/>
      <path d="M30 54c-12 0-14 20 2 22" stroke="#8FB3A3" stroke-width="6" fill="none"/>
      <ellipse cx="58" cy="68" rx="30" ry="26" fill="#9DBCA8"/>
      <rect x="34" y="90" width="48" height="6" rx="3" fill="#86A894"/>
      <path d="M42 46a16 9 0 0 1 32 0z" fill="#86A894"/>
      <circle cx="58" cy="34" r="5" fill="#86A894"/>
      <path d="M40 66h36" stroke="#C4D8CA" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
    </svg>`,
  tree: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="100" rx="54" ry="8" fill="#CFDCAE"/>
      <path d="M54 98q2-18 0-34q-6-6-14-8M58 70q6-8 16-10M56 64q-2-10 4-16" stroke="#8B6B4E" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 98q4-20 2-36h8q-2 18 4 36z" fill="#8B6B4E"/>
      <circle cx="36" cy="54" r="17" fill="#8DB27A"/><circle cx="84" cy="52" r="18" fill="#8DB27A"/><circle cx="60" cy="34" r="22" fill="#9CC088"/>
      <circle cx="46" cy="36" r="14" fill="#A9C994"/><circle cx="76" cy="34" r="15" fill="#A9C994"/><circle cx="60" cy="54" r="16" fill="#9CC088"/>
      <circle cx="54" cy="26" r="7" fill="#BAD5A4"/><circle cx="80" cy="44" r="6" fill="#BAD5A4"/><circle cx="34" cy="48" r="5" fill="#BAD5A4"/>
      <path d="M28 64q4 4 10 2M72 62q6 4 14 0M50 66q6 3 12 0" stroke="#7A9E68" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M66 90l26-6l10 8l-26 6z" fill="#E9A2A0"/><path d="M72 88.6l22-5M75 92l22-5M79 89l6 6M86 87.4l6 6" stroke="#FBF6EC" stroke-width="1.2"/>
      <rect x="16" y="82" width="26" height="4" rx="1.5" fill="#B88A5E"/><rect x="16" y="76" width="26" height="3" rx="1.5" fill="#B88A5E"/><path d="M19 86v8M39 86v8" stroke="#8B6B4E" stroke-width="2"/>
      <g fill="#F2C94C"><circle cx="100" cy="98" r="1.6"/><circle cx="12" cy="98" r="1.6"/></g><g fill="#FBF6EC"><circle cx="106" cy="96" r="1.4"/><circle cx="48" cy="102" r="1.4"/></g>
    </svg>`,
  beach: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="86" cy="30" r="12" fill="#F2C14E"/>
      <rect x="10" y="62" width="100" height="18" rx="4" fill="#A9C4CF"/>
      <path d="M18 70q6-4 12 0t12 0 12 0 12 0 12 0 12 0" stroke="#D3E2E6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M8 98q52-26 104 0z" fill="#F0DDB2"/>
      <rect x="45" y="46" width="3" height="44" transform="rotate(-12 46 68)" fill="#9C8466"/>
      <path d="M22 50a26 18 0 0 1 50-10z" fill="#E26D4F"/>
      <path d="M38 42a26 18 0 0 1 18-8l-2 9z" fill="#FBF1DE"/>
    </svg>`,
  graffiti: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="12" y="22" width="96" height="76" rx="4" fill="#E9DFC9"/>
      <circle cx="40" cy="48" r="15" fill="#E26D4F"/>
      <rect x="35" y="58" width="5" height="18" rx="2.5" fill="#E26D4F"/>
      <circle cx="72" cy="44" r="12" fill="#7FA6C9"/>
      <rect x="76" y="50" width="4" height="22" rx="2" fill="#7FA6C9"/>
      <path d="M54 70c6-10 18-10 26 0s20 4 22-4v20H54z" fill="#F2C94C"/>
      <path d="M22 86c8-6 14 4 22-2" stroke="#9BBF5A" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`,
  arcade: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="16" y="40" width="88" height="58" fill="#EADBC0"/>
      <path d="M30 98V64a30 30 0 0 1 60 0v34z" fill="#B8CEBE"/>
      <path d="M60 34v64M30 72h60M38 50l44 0" stroke="#EADBC0" stroke-width="3"/>
      <path d="M16 40h88L60 18z" fill="#D9C3A0"/>
      <rect x="40" y="86" width="40" height="12" fill="#C9B38C"/>
      <rect x="40" y="86" width="10" height="6" fill="#EADBC0"/>
      <rect x="60" y="86" width="10" height="6" fill="#EADBC0"/>
      <rect x="50" y="92" width="10" height="6" fill="#EADBC0"/>
      <rect x="70" y="92" width="10" height="6" fill="#EADBC0"/>
    </svg>`,
  church: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 10l12 34H48z" fill="#B9A47E"/>
      <rect x="48" y="44" width="24" height="54" fill="#D9C39A"/>
      <path d="M22 56l14-14 14 14z" fill="#B9A47E"/>
      <path d="M70 56l14-14 14 14z" fill="#B9A47E"/>
      <rect x="22" y="56" width="28" height="42" fill="#E6D3AE"/>
      <rect x="70" y="56" width="28" height="42" fill="#E6D3AE"/>
      <circle cx="60" cy="58" r="7" fill="#C9504B"/>
      <path d="M54 98V80a6 6 0 0 1 12 0v18z" fill="#8A6A4A"/>
      <rect x="31" y="66" width="10" height="16" rx="5" fill="#9DBCA8"/>
      <rect x="79" y="66" width="10" height="16" rx="5" fill="#9DBCA8"/>
    </svg>`,
  stadium: `
    <svg viewBox="0 0 120 120" aria-hidden="true"><g transform="translate(0 16)">
      <rect x="18" y="22" width="3" height="40" fill="#B9A88F"/>
      <rect x="99" y="22" width="3" height="40" fill="#B9A88F"/>
      <rect x="14" y="18" width="11" height="6" rx="2" fill="#F2C94C"/>
      <rect x="95" y="18" width="11" height="6" rx="2" fill="#F2C94C"/>
      <ellipse cx="60" cy="72" rx="50" ry="26" fill="#E2D6BE"/>
      <ellipse cx="60" cy="74" rx="38" ry="17" fill="#9BBF5A"/>
      <ellipse cx="60" cy="74" rx="10" ry="5" fill="#C8DB98"/>
      </g>
    </svg>`,
  tower: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="20" y="62" width="18" height="36" fill="#D8CDB6"/>
      <rect x="82" y="54" width="20" height="44" fill="#D8CDB6"/>
      <rect x="48" y="14" width="24" height="84" fill="#7F96A8"/>
      <rect x="48" y="14" width="24" height="12" fill="#E9B44C"/>
      <rect x="60" y="30" width="12" height="68" fill="#6E8597"/>
      <rect x="52" y="78" width="4" height="20" fill="#C9504B"/>
      <rect x="10" y="97" width="100" height="4" rx="2" fill="#E2D6BE"/>
    </svg>`,
  museum: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M12 44L60 18l48 26z" fill="#D9C39A"/>
      <rect x="16" y="44" width="88" height="8" fill="#E6D3AE"/>
      <rect x="22" y="54" width="8" height="36" fill="#F3E7CF"/>
      <rect x="40" y="54" width="8" height="36" fill="#F3E7CF"/>
      <rect x="72" y="54" width="8" height="36" fill="#F3E7CF"/>
      <rect x="90" y="54" width="8" height="36" fill="#F3E7CF"/>
      <path d="M54 90V70a6 6 0 0 1 12 0v20z" fill="#8A6A4A"/>
      <rect x="12" y="90" width="96" height="8" fill="#D9C39A"/>
    </svg>`,
  bridge: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="6" y="70" width="108" height="28" rx="4" fill="#A9C4CF"/>
      <path d="M18 88q8-4 16 0t16 0 16 0 16 0 16 0" stroke="#D3E2E6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M6 52h108v14H6z" fill="#C98A4B"/>
      <path d="M14 66v26a16 16 0 0 1 32 0V66zM46 66v26a14 14 0 0 1 28 0V66zM74 66v26a16 16 0 0 1 32 0V66z" fill="#B9643F"/>
      <rect x="6" y="46" width="108" height="6" rx="2" fill="#8A6A4A"/>
    </svg>`,
  wheel: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="52" r="34" fill="#F4C2C2"/>
      <circle cx="60" cy="52" r="26" fill="#FBF7EC"/>
      <path d="M60 18v68M26 52h68M36 28l48 48M84 28L36 76" stroke="#F4C2C2" stroke-width="3"/>
      <circle cx="60" cy="52" r="6" fill="#E26D4F"/>
      <circle cx="60" cy="18" r="5" fill="#7FA6C9"/>
      <circle cx="94" cy="52" r="5" fill="#F2C94C"/>
      <circle cx="26" cy="52" r="5" fill="#9BBF5A"/>
      <circle cx="60" cy="86" r="5" fill="#E26D4F"/>
      <path d="M44 100l16-48 16 48z" fill="#C98A4B"/>
    </svg>`,
  ramen: `<svg viewBox="0 0 120 120">
      <rect x="70" y="14" width="5" height="52" rx="2.5" transform="rotate(30 72 40)" fill="#6B4A35"/>
      <ellipse cx="60" cy="58" rx="42" ry="9" fill="#F3DDB0"/>
      <circle cx="44" cy="56" r="8" fill="#FBF3E2"/><circle cx="44" cy="56" r="4" fill="#F2B53C"/>
      <path d="M60 52h18v8H60z" fill="#C98463"/>
      <ellipse cx="80" cy="56" rx="5" ry="3" fill="#7FA06A"/>
      <path d="M18 60h84a42 36 0 0 1-84 0z" fill="#2F3E4E"/>
      <path d="M30 72h60" stroke="#C9504B" stroke-width="3" stroke-dasharray="6 6"/>
      <rect x="46" y="94" width="28" height="6" rx="3" fill="#24313E"/></svg>`,
  sushi: `<svg viewBox="0 0 120 120">
      <rect x="10" y="78" width="100" height="10" rx="4" fill="#B98B5C"/>
      <rect x="18" y="88" width="10" height="8" fill="#A07548"/><rect x="92" y="88" width="10" height="8" fill="#A07548"/>
      <rect x="20" y="58" width="36" height="20" rx="9" fill="#FFFFFD" stroke="#DCD2C1" stroke-width="1.6"/>
      <path d="M27 70h4M36 73h4M45 69h4" stroke="#E6DED0" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M18 60c4-12 36-12 40 0-8 6-32 6-40 0z" fill="#F08C6A"/>
      <path d="M26 56l4 6M36 54l4 7M46 55l4 6" stroke="#FBD3C2" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="64" y="56" width="36" height="22" rx="10" fill="#FFFFFD" stroke="#DCD2C1" stroke-width="1.6"/>
      <path d="M70 70h4M90 73h4" stroke="#E6DED0" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M62 60c4-12 38-12 40 0-8 6-32 6-40 0z" fill="#F7C9C0"/>
      <rect x="78" y="54" width="8" height="24" fill="#2F3E4E"/></svg>`,
  curry: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="74" rx="48" ry="26" fill="#EEE4D0"/>
      <ellipse cx="60" cy="70" rx="38" ry="18" fill="#E39C3E"/>
      <circle cx="48" cy="66" r="6" fill="#C9673A"/><circle cx="68" cy="72" r="6" fill="#C9673A"/><circle cx="74" cy="62" r="4.5" fill="#F2C96B"/>
      <ellipse cx="56" cy="76" rx="5" ry="3" fill="#7FA06A"/>
      <path d="M86 30c14 4 20 14 18 26-10-2-18-10-18-26z" fill="#F1E2C0"/>
      <path d="M90 36l6 6M92 46l7 3" stroke="#D9BE88" stroke-width="2"/></svg>`,
  souvlaki: `<svg viewBox="0 0 120 120">
      <path d="M28 96L60 22l32 74z" fill="#F4E1B8"/>
      <path d="M44 72c6-10 26-10 32 0" fill="#9BBF5A"/>
      <path d="M42 66c8-12 28-12 36 0l-4 8H46z" fill="#B9764A"/>
      <circle cx="52" cy="62" r="4" fill="#E26D4F"/><circle cx="66" cy="60" r="4" fill="#FBF6EC"/>
      <path d="M28 96l32-36 32 36z" fill="#F0D4A0"/>
      <rect x="40" y="84" width="40" height="12" fill="#FBF1E0"/>
      <path d="M44 88h32" stroke="#7FA6C9" stroke-width="3"/></svg>`,
  duck: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="88" rx="48" ry="12" fill="#EEE4D0"/>
      <ellipse cx="58" cy="70" rx="34" ry="20" fill="#B9592F"/>
      <circle cx="86" cy="50" r="12" fill="#B9592F"/>
      <path d="M96 50l14 3-14 4z" fill="#E9A24B"/>
      <circle cx="89" cy="47" r="1.8" fill="#2F2A28"/>
      <path d="M40 62c8-6 24-6 32 0" stroke="#D98455" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
  lobsterRoll: `<svg viewBox="0 0 120 120">
      <path d="M14 70c0-10 8-16 18-16h56c10 0 18 6 18 16v6c0 10-8 16-18 16H32c-10 0-18-6-18-16z" fill="#E9B56A"/>
      <path d="M22 60c6-12 70-12 76 0z" fill="#F3D9A0"/>
      <circle cx="36" cy="56" r="9" fill="#EE7F5E"/><circle cx="54" cy="52" r="10" fill="#F28C6A"/><circle cx="72" cy="52" r="10" fill="#EE7F5E"/><circle cx="88" cy="56" r="8" fill="#F28C6A"/>
      <circle cx="46" cy="48" r="2" fill="#7FA06A"/><circle cx="66" cy="46" r="2" fill="#7FA06A"/><circle cx="82" cy="49" r="2" fill="#7FA06A"/></svg>`,
  steak: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="76" rx="50" ry="24" fill="#EEE4D0"/>
      <path d="M30 70c0-14 18-20 34-18s28 8 26 20-20 16-36 14-24-4-24-16z" fill="#8A4A32"/>
      <path d="M40 66l30-8M42 76l34-8" stroke="#6E3825" stroke-width="3" stroke-linecap="round"/>
      <circle cx="96" cy="68" r="5" fill="#E26D4F"/><circle cx="92" cy="80" r="4" fill="#9BBF5A"/>
      <rect x="94" y="22" width="4" height="40" rx="2" transform="rotate(20 96 42)" fill="#B9A88F"/></svg>`,
  cocktail: `<svg viewBox="0 0 120 120">
      <path d="M28 26h64L60 62z" fill="#F2B1A6"/>
      <path d="M28 26h64l-6 6H34z" fill="#F7D0C8"/>
      <rect x="58" y="60" width="4" height="30" fill="#E2D6BE"/>
      <ellipse cx="60" cy="92" rx="18" ry="5" fill="#E2D6BE"/>
      <circle cx="78" cy="22" r="9" fill="#F2C94C"/><circle cx="78" cy="22" r="5" fill="#F7DE87"/>
      <path d="M50 40l-14-24" stroke="#C9504B" stroke-width="2.5"/><circle cx="50" cy="40" r="4" fill="#C9504B"/></svg>`,
  paella: `<svg viewBox="0 0 120 120">
      <rect x="4" y="66" width="20" height="6" rx="3" fill="#3E3A36"/><rect x="96" y="66" width="20" height="6" rx="3" fill="#3E3A36"/>
      <ellipse cx="60" cy="70" rx="44" ry="22" fill="#3E3A36"/>
      <ellipse cx="60" cy="68" rx="38" ry="17" fill="#F2B53C"/>
      <path d="M40 62c6-4 10 4 14 0M64 74c6-4 10 4 14 0" stroke="#E26D4F" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="72" cy="60" r="4" fill="#9BBF5A"/><circle cx="46" cy="74" r="4" fill="#9BBF5A"/>
      <path d="M80 66l10-6 2 6z" fill="#F7E7A0"/></svg>`,
  pancakes: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="94" rx="46" ry="8" fill="#EEE4D0"/>
      <rect x="24" y="76" width="72" height="14" rx="7" fill="#E3A04E"/>
      <rect x="26" y="64" width="68" height="14" rx="7" fill="#EBB062"/>
      <rect x="24" y="52" width="72" height="14" rx="7" fill="#E3A04E"/>
      <path d="M30 52c10-4 50-4 60 0-4 8-8 2-10 12-3-8-8-4-12 2-2-8-8-6-10 0-4-10-12-4-16-2-2-6-6-8-12-12z" fill="#F7D488"/>
      <circle cx="50" cy="44" r="6" fill="#5A6FA8"/><circle cx="62" cy="42" r="6" fill="#6A7FB8"/><circle cx="72" cy="46" r="5" fill="#5A6FA8"/></svg>`,
  bagel: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="74" rx="42" ry="26" fill="#D59A55"/>
      <ellipse cx="60" cy="66" rx="42" ry="10" fill="#9BBF5A"/>
      <ellipse cx="60" cy="62" rx="40" ry="9" fill="#F28C7A"/>
      <path d="M18 58c0-16 20-26 42-26s42 10 42 26c-12 4-72 4-84 0z" fill="#E3A866"/>
      <ellipse cx="60" cy="46" rx="10" ry="4" fill="#C98A4B"/>
      <circle cx="40" cy="44" r="1.6" fill="#FBF3E2"/><circle cx="78" cy="42" r="1.6" fill="#FBF3E2"/><circle cx="58" cy="38" r="1.6" fill="#FBF3E2"/></svg>`,
  avoToast: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="94" rx="46" ry="8" fill="#EEE4D0"/>
      <path d="M26 90V50c0-16 12-24 34-24s34 8 34 24v40z" fill="#D9A15E"/>
      <path d="M32 86V52c0-12 10-20 28-20s28 8 28 20v34z" fill="#F1D7A2"/>
      <ellipse cx="60" cy="62" rx="24" ry="18" fill="#A8C46A"/>
      <ellipse cx="54" cy="58" rx="8" ry="5" fill="#C4D98A"/>
      <circle cx="66" cy="70" r="7" fill="#FBF6EC"/><circle cx="66" cy="70" r="3.5" fill="#F2B53C"/>
      <circle cx="44" cy="70" r="1.5" fill="#C9504B"/><circle cx="72" cy="56" r="1.5" fill="#C9504B"/></svg>`,
  skillet: `<svg viewBox="0 0 120 120">
      <rect x="84" y="56" width="32" height="8" rx="4" fill="#3E3A36"/>
      <circle cx="52" cy="62" r="40" fill="#3E3A36"/>
      <circle cx="52" cy="62" r="33" fill="#D9573F"/>
      <circle cx="40" cy="54" r="10" fill="#FBF6EC"/><circle cx="40" cy="54" r="5" fill="#F2B53C"/>
      <circle cx="62" cy="72" r="10" fill="#FBF6EC"/><circle cx="62" cy="72" r="5" fill="#F2B53C"/>
      <circle cx="62" cy="48" r="3" fill="#9BBF5A"/><circle cx="38" cy="74" r="3" fill="#9BBF5A"/></svg>`,
  takeaway: `<svg viewBox="0 0 120 120">
      <path d="M36 34h48l-7 66H43z" fill="#F4EEE2"/>
      <path d="M40 58h40l-2 22H42z" fill="#C98A4B"/>
      <rect x="32" y="24" width="56" height="12" rx="5" fill="#4A3B32"/>
      <rect x="40" y="18" width="40" height="8" rx="4" fill="#5C4A3E"/></svg>`,
  espresso: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="90" rx="36" ry="9" fill="#E9DFC9"/>
      <path d="M80 62h4a8 8 0 0 1 0 16h-4" stroke="#C9504B" stroke-width="5" fill="none"/>
      <path d="M36 54h46v14c0 12-10 20-23 20s-23-8-23-20z" fill="#C9504B"/>
      <ellipse cx="59" cy="54" rx="23" ry="5" fill="#5A3A28"/>
      <ellipse cx="55" cy="53" rx="8" ry="2" fill="#C99A6A"/>
      <path d="M50 42c-3-4 3-6 0-11M62 40c-3-4 3-6 0-11" stroke="#DCC7A6" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
  beans: `<svg viewBox="0 0 120 120">
      <path d="M32 30h56l6 66H26z" fill="#C9A77A"/>
      <path d="M32 30l8-10h40l8 10z" fill="#B89366"/>
      <rect x="40" y="50" width="40" height="28" rx="4" fill="#FBF3E2"/>
      <ellipse cx="54" cy="64" rx="5" ry="7" transform="rotate(-20 54 64)" fill="#6B4A35"/>
      <ellipse cx="66" cy="64" rx="5" ry="7" transform="rotate(20 66 64)" fill="#6B4A35"/>
      <ellipse cx="20" cy="98" rx="5" ry="7" transform="rotate(-40 20 98)" fill="#6B4A35"/>
      <ellipse cx="102" cy="100" rx="5" ry="7" transform="rotate(30 102 100)" fill="#7E5A42"/></svg>`,
  pourOver: `<svg viewBox="0 0 120 120">
      <path d="M32 26h56L66 58H54z" fill="#F4EEE2"/>
      <rect x="28" y="22" width="64" height="7" rx="3" fill="#E2D6BE"/>
      <path d="M38 64h44v26c0 6-4 10-10 10H48c-6 0-10-4-10-10z" fill="#C9DDE3"/>
      <path d="M38 80h44v10c0 6-4 10-10 10H48c-6 0-10-4-10-10z" fill="#8A5A3B"/>
      <rect x="56" y="58" width="8" height="8" fill="#E2D6BE"/></svg>`,
  hotChoc: `<svg viewBox="0 0 120 120">
      <path d="M86 52h6a12 12 0 0 1 0 24h-6" stroke="#5E8F8A" stroke-width="7" fill="none"/>
      <path d="M28 40h60v40c0 12-10 20-22 20H50c-12 0-22-8-22-20z" fill="#6FA39C"/>
      <ellipse cx="58" cy="40" rx="30" ry="7" fill="#5C3524"/>
      <circle cx="48" cy="36" r="7" fill="#FBF6EC"/><circle cx="62" cy="34" r="8" fill="#FFFDF6"/><circle cx="72" cy="38" r="6" fill="#F7E7E1"/>
      <rect x="34" y="60" width="48" height="4" fill="#8FC0B8"/></svg>`,
  matcha: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="96" rx="40" ry="7" fill="#E9DFC9"/>
      <path d="M22 50h76c0 26-16 44-38 44S22 76 22 50z" fill="#E7DCC6"/>
      <ellipse cx="60" cy="50" rx="38" ry="9" fill="#8DB45A"/>
      <path d="M44 48c6-4 12 4 18 0s12 4 18 0" stroke="#B6D38A" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M30 66c10 6 50 6 60 0" stroke="#D7C8A9" stroke-width="3" fill="none"/></svg>`,
  cannoli: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="92" rx="44" ry="8" fill="#EEE4D0"/>
      <rect x="26" y="52" width="68" height="28" rx="14" transform="rotate(-12 60 66)" fill="#D9A15E"/>
      <ellipse cx="28" cy="72" rx="9" ry="14" transform="rotate(-12 28 72)" fill="#FBF3E2"/>
      <ellipse cx="92" cy="58" rx="9" ry="14" transform="rotate(-12 92 58)" fill="#FBF3E2"/>
      <circle cx="24" cy="70" r="2" fill="#7FA06A"/><circle cx="94" cy="56" r="2" fill="#7FA06A"/>
      <path d="M44 60l4 14M60 56l4 14M76 52l4 14" stroke="#C48A48" stroke-width="2.4"/></svg>`,
  fedSquare: `<svg viewBox="0 0 120 120">
      <path d="M4 96c20-6 92-8 112-2v8H4z" fill="#C98A6A"/>
      <path d="M10 98c18-3 40-4 60-3M40 101c20-2 46-2 70 0" stroke="#B5765A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M6 92V52l28-6v46z" fill="#5E8F7E"/>
      <path d="M6 52l28-6v10L6 62zM6 70l28-5v9L6 79z" fill="#7FAE9C"/>
      <path d="M12 54v36M20 52v38M28 50v40" stroke="#4E7C6C" stroke-width="1"/>
      <path d="M34 92V44l26-20 30 6 24 22v40z" fill="#9AA2A6"/>
      <path d="M34 44l26-20 4 22zM60 24l30 6-14 18zM64 46l12 2 14-18 4 26zM90 30l24 22-20 4zM34 44l30 2-8 22zM56 68l8-22 12 2-4 26zM76 48l18 8-6 20zM94 56l20-4v20zM34 92V44l22 24-6 24z" fill="#B7BEC1"/>
      <path d="M64 46l12 2-4 26-16-6zM94 56l20 16-12 10zM50 92l6-24 16 6-4 18z" fill="#D9C3A0"/>
      <path d="M60 24l4 22M34 44l30 2 12 2 18 8 20-4M64 46l-8 22 16 6M76 48l-4 26 16 2M94 56l-6 20 26-4M56 68l-6 24" stroke="#7E878B" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
      <path d="M60 24l4 22-30-2zM76 48l18 8-6 20zM34 92l16-24 6 0-6 24z" fill="#7E878B"/>
      <path d="M90 30l24 22-20 4zM42 58l8-6 4 10z" fill="#E6D3B0"/>
      <path d="M74 64l6-4 3 7zM98 62l6 2-3 5z" fill="#B9643F"/>
      <path d="M22 88a7 3 0 0 1 14 0z" fill="#3E3A36"/><rect x="28.5" y="88" width="1.2" height="7" fill="#3E3A36"/>
      <path d="M74 90a7 3 0 0 1 14 0z" fill="#3E3A36"/><rect x="80.5" y="90" width="1.2" height="6" fill="#3E3A36"/>
      <path d="M44 97l4-5h4l-2 5zM92 98l4-5h4l-2 5z" fill="#E9B44C"/></svg>`,
  // 퍼핑 빌리: 빨간 테두리의 검은 증기기관차 + 다리 걸치고 타는 객차, 나무 트레슬 다리 위
  puffingBilly: `<svg viewBox="0 0 120 120">
      <circle cx="16" cy="22" r="6.5" fill="#ECE7DD"/><circle cx="9" cy="13" r="5" fill="#ECE7DD"/><circle cx="20" cy="10" r="4" fill="#F3EFE7"/>
      <path d="M2 82H118" stroke="#8B5E3C" stroke-width="4"/>
      <path d="M8 84V110M32 84V110M56 84V110M80 84V110M104 84V110" stroke="#8B5E3C" stroke-width="3"/>
      <path d="M8 84L32 97L56 84L80 97L104 84M8 110L32 97L56 110L80 97L104 110M104 84L118 92M104 110L118 102" stroke="#A9774E" stroke-width="2" fill="none"/>
      <path d="M8 79L14 70V79z" fill="#8E3B2A"/>
      <rect x="12" y="63" width="6" height="9" rx="1" fill="#C9504B"/>
      <rect x="16" y="48" width="42" height="18" rx="8" fill="#2F2F33"/>
      <path d="M28 48v18M42 48v18" stroke="#D4A84A" stroke-width="1.6"/>
      <path d="M20.5 48V35h-2l2.5-7h9l2.5 7h-2V48z" fill="#2F2F33"/><rect x="19" y="27" width="13" height="2.5" rx="1" fill="#C9504B"/>
      <path d="M35 48a5.5 5.5 0 0 1 11 0z" fill="#D4A84A"/>
      <rect x="56" y="38" width="22" height="28" rx="2" fill="#2F2F33"/>
      <rect x="53" y="34" width="28" height="5" rx="2" fill="#C9504B"/>
      <rect x="61" y="43" width="12" height="9" rx="2" fill="#F2D58A"/>
      <rect x="13" y="65" width="67" height="4" fill="#C9504B"/>
      <circle cx="30" cy="72" r="7" fill="#2F2F33"/><circle cx="48" cy="72" r="7" fill="#2F2F33"/><circle cx="66" cy="73" r="6" fill="#2F2F33"/>
      <circle cx="30" cy="72" r="2.6" fill="#C9504B"/><circle cx="48" cy="72" r="2.6" fill="#C9504B"/><circle cx="66" cy="73" r="2.3" fill="#C9504B"/>
      <path d="M30 72H66" stroke="#9AA0A6" stroke-width="1.6"/>
      <rect x="82" y="40" width="38" height="5" rx="2" fill="#8E3B2A"/>
      <path d="M85 45V63M101 45V63M117 45V63" stroke="#8E3B2A" stroke-width="2.2"/>
      <rect x="82" y="62" width="38" height="8" rx="1.5" fill="#8E3B2A"/>
      <circle cx="92" cy="57" r="3" fill="#E8B98F"/><circle cx="108" cy="57" r="3" fill="#E8B98F"/>
      <path d="M90 70v6M94 70v6M106 70v6M110 70v6" stroke="#5A6E8C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M89 76.5h3M93 76.5h3M105 76.5h3M109 76.5h3" stroke="#4A3B32" stroke-width="2" stroke-linecap="round"/>
      <circle cx="90" cy="76" r="1" fill="none"/><circle cx="98" cy="75" r="4.5" fill="#2F2F33"/><circle cx="113" cy="75" r="4.5" fill="#2F2F33"/></svg>`,
  // 세인트 폴 대성당: 가운데가 제일 높은 뾰족탑 셋, 줄무늬 돌벽, 장미창
  stPauls: `<svg viewBox="0 0 120 120">
      <path d="M60 4L68.5 34H51.5z" fill="#8F8272"/><path d="M30 18L37.5 42H22.5z" fill="#8F8272"/><path d="M90 18L97.5 42H82.5z" fill="#8F8272"/><path d="M51 34l-2-6 3 6zM69 34l2-6-3 6zM22 42l-2-5 3 5zM38 42l2-5-3 5zM82 42l-2-5 3 5zM98 42l2-5-3 5z" fill="#8F8272"/>
      <rect x="52" y="34" width="16" height="30" fill="#D8C39A"/>
      <rect x="23" y="42" width="14" height="58" fill="#D8C39A"/><rect x="83" y="42" width="14" height="58" fill="#D8C39A"/>
      <path d="M37 64L60 48L83 64V100H37z" fill="#E3D1AA"/>
      <path d="M23 54h14M23 66h14M23 78h14M23 90h14M83 54h14M83 66h14M83 78h14M83 90h14M52 44h16M52 54h16M37 78h46M37 90h46" stroke="#B79E74" stroke-width="2"/>
      <path d="M27 52v-4a3 3 0 0 1 6 0v4zM87 52v-4a3 3 0 0 1 6 0v4zM56.5 44v-4a3.5 3.5 0 0 1 7 0v4z" fill="#6E7F8F"/>
      <circle cx="60" cy="66" r="8" fill="#6E7F8F"/><circle cx="60" cy="66" r="3" fill="#E9B44C"/>
      <path d="M60 58v16M52 66h16M54.5 60.5l11 11M65.5 60.5l-11 11" stroke="#C9504B" stroke-width="1.2"/>
      <path d="M53 100V86a7 7 0 0 1 14 0v14z" fill="#6B4A35"/>
      <path d="M27 100v-9a3 3 0 0 1 6 0v9zM87 100v-9a3 3 0 0 1 6 0v9z" fill="#6B4A35"/>
      <rect x="16" y="99" width="88" height="5" rx="2" fill="#C7B48E"/>
      <ellipse cx="60" cy="106" rx="50" ry="3.5" fill="#E6D8BC"/></svg>`,
  // 피츠로이 가든: 담쟁이 덮인 쿡 선장의 오두막 + 큰 느릅나무 + 꽃밭 길
  fitzroyGardens: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="98" rx="56" ry="12" fill="#BFD39A"/>
      <rect x="14" y="54" width="6" height="40" fill="#8B6A4E"/><circle cx="17" cy="40" r="15" fill="#7DAE6A"/><circle cx="8" cy="50" r="9" fill="#8CC07A"/><circle cx="26" cy="50" r="10" fill="#6E9F5E"/>
      <rect x="99" y="54" width="6" height="40" fill="#8B6A4E"/><circle cx="102" cy="38" r="16" fill="#6E9F5E"/><circle cx="111" cy="50" r="9" fill="#7DAE6A"/><circle cx="93" cy="50" r="10" fill="#8CC07A"/>
      <path d="M34 60L60 40L86 60z" fill="#7A5A44"/>
      <rect x="42" y="38" width="6" height="12" fill="#9C8C78"/><rect x="72" y="38" width="6" height="12" fill="#9C8C78"/>
      <rect x="38" y="60" width="44" height="30" fill="#B9AA92"/>
      <path d="M38 66h44M38 72h44M38 78h44M38 84h44" stroke="#A3937A" stroke-width="1.2"/>
      <path d="M38 60c4 6 0 12 4 18s-2 8 0 12h-4zM82 60c-5 5 0 10-4 16s3 9 0 14h4z" fill="#6E9F5E"/>
      <rect x="45" y="66" width="8" height="8" fill="#F3E7CF"/><rect x="67" y="66" width="8" height="8" fill="#F3E7CF"/>
      <path d="M45 70h8M49 66v8M67 70h8M71 66v8" stroke="#8B6A4E" stroke-width="1"/>
      <rect x="56" y="74" width="9" height="16" fill="#6B4A35"/>
      <path d="M60.5 90C58 96 50 100 46 110H75C70 100 62 96 60.5 90z" fill="#E9DCC0"/>
      <circle cx="34" cy="96" r="2.4" fill="#E77FA0"/><circle cx="39" cy="99" r="2.4" fill="#F2C94C"/><circle cx="30" cy="101" r="2.4" fill="#C9504B"/>
      <circle cx="86" cy="96" r="2.4" fill="#F2C94C"/><circle cx="82" cy="100" r="2.4" fill="#E77FA0"/><circle cx="90" cy="101" r="2.4" fill="#9C7FC9"/></svg>`,
  // O3 사우스뱅크: 카페 + 코워킹. 펜던트 조명 아래 노트북, 라떼, 작은 화분
  o3Southbank: `<svg viewBox="0 0 120 120">
      <path d="M60 6V20" stroke="#6B4A35" stroke-width="1.6"/>
      <path d="M48 30a12 10 0 0 1 24 0z" fill="#E9A23B"/><ellipse cx="60" cy="30.5" rx="5" ry="2" fill="#FBE7B0"/>
      <path d="M44 40L52 32H68L76 40" fill="#FBF1D2" opacity="0.55"/>
      <rect x="36" y="44" width="40" height="27" rx="3" fill="#5A6470"/>
      <rect x="39.5" y="47.5" width="33" height="20" rx="1.5" fill="#BFE0E3"/>
      <path d="M43 53h16M43 57.5h22M43 62h12" stroke="#FBF6EC" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 72h52l-4 5H34z" fill="#8A929C"/>
      <rect x="84" y="61" width="13" height="15" rx="3" fill="#FBF6EC"/><path d="M97 64.5q5 0 5 4t-5 4" stroke="#FBF6EC" stroke-width="2.4" fill="none"/>
      <ellipse cx="90.5" cy="62" rx="6" ry="2" fill="#B98552"/><path d="M88.5 61.6q2-1.4 4 0q-2 1.4-4 0z" fill="#F3E2C6"/>
      <path d="M18 76h10l-1.5 -11h-7z" fill="#C9785A"/>
      <path d="M23 65c-6-3-8-10-5-14 3 3 5 8 5 14zM23 65c1-8 5-13 10-13 0 6-4 11-10 13zM23 65c-1-6 0-12 2-16 2 4 2 10-2 16z" fill="#7DAE6A"/>
      <rect x="12" y="76" width="96" height="7" rx="2" fill="#C4925E"/>
      <path d="M20 83v20M100 83v20" stroke="#9C6B42" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="106" rx="46" ry="4" fill="#E6D8BC"/></svg>`,
  // 호지어 레인: 양쪽 벽이 그래피티로 꽉 찬 좁은 골목 + 블루스톤 바닥
  latte: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="96" rx="34" ry="7" fill="#E9D3AE"/><ellipse cx="60" cy="94" rx="26" ry="4.5" fill="#F4E4C6"/>
      <path d="M40 30H80L76 92H44z" fill="#EEF2F1"/>
      <path d="M44.6 74H75.4L74.2 92H45.8z" fill="#8A5A3B"/><path d="M42.6 46H77.4L75.4 74H44.6z" fill="#E6CDA8"/>
      <path d="M41.6 38H78.4L77.4 46H42.6z" fill="#F8EEDD"/>
      <ellipse cx="60" cy="31" rx="20" ry="5" fill="#F8EEDD"/>
      <path d="M60 28.2c-5 0-7 1.6-7 2.8s2 2.8 7 2.8M60 29.4c-3 0-4.4 .8-4.4 1.6s1.4 1.6 4.4 1.6M60 28v6.4" stroke="#B9855A" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M40 30H80" stroke="#D6DEDC" stroke-width="1.4"/><path d="M45 36l2 52" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <path d="M80 92l14-4" stroke="#B9A487" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="95.5" cy="87.4" rx="3" ry="1.8" fill="#B9A487"/></svg>`,
  magic: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="94" rx="30" ry="6.5" fill="#E9D3AE"/><ellipse cx="58" cy="92.5" rx="22" ry="4" fill="#F4E4C6"/>
      <path d="M43 52H73L70.5 92H45.5z" fill="#EEF2F1"/>
      <path d="M44.6 76H71.4L70.5 92H45.5z" fill="#6E4329"/><path d="M43.8 62H72.2L71.4 76H44.6z" fill="#D9B48C"/>
      <ellipse cx="58" cy="53" rx="15" ry="3.8" fill="#F5E8D2"/><ellipse cx="58" cy="53" rx="6" ry="1.6" fill="#C9935F"/>
      <path d="M43 52H73" stroke="#D6DEDC" stroke-width="1.3"/><path d="M47 57l1.6 32" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <rect x="80" y="83" width="8" height="8" rx="1.5" fill="#FBF6EC" stroke="#E0D3BC" stroke-width="1"/><rect x="85" y="77" width="7" height="7" rx="1.4" fill="#FBF6EC" stroke="#E0D3BC" stroke-width="1"/>
      <path d="M84 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM34 38l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4zM74 26l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#F2C94C"/></svg>`,
  cappuccino: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="92" rx="42" ry="8" fill="#E9D3AE"/><ellipse cx="58" cy="90" rx="32" ry="5" fill="#F4E4C6"/>
      <path d="M84 58h5a10 10 0 0 1 0 20h-5" stroke="#8FB5A3" stroke-width="5.5" fill="none"/>
      <path d="M30 54h56v14c0 13-12.5 20-28 20S30 81 30 68z" fill="#9FC3B1"/>
      <path d="M30 54q0-14 28-16q28 2 28 16z" fill="#FBF3E4"/>
      <ellipse cx="58" cy="54" rx="28" ry="5" fill="#F6EAD5"/>
      <g fill="#8A5A3B"><circle cx="50" cy="46" r="1.2"/><circle cx="56" cy="43" r="1.4"/><circle cx="63" cy="45" r="1.2"/><circle cx="68" cy="49" r="1"/><circle cx="45" cy="51" r="1"/><circle cx="59" cy="49" r="1.1"/><circle cx="53" cy="51" r="0.9"/><circle cx="66" cy="53" r="0.9"/></g>
      <path d="M36 64h44" stroke="#B8D4C6" stroke-width="2" stroke-linecap="round"/></svg>`,
  flatWhite: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="92" rx="40" ry="8" fill="#E9D3AE"/><ellipse cx="58" cy="90" rx="30" ry="5" fill="#F4E4C6"/>
      <path d="M84 56h5a9 9 0 0 1 0 18h-5" stroke="#E8DCC8" stroke-width="5.5" fill="none"/>
      <path d="M30 50h56v16c0 13-12.5 21-28 21S30 79 30 66z" fill="#F1E8D8"/>
      <ellipse cx="58" cy="50" rx="28" ry="10" fill="#B07A4C"/>
      <path d="M58 57c-7 0-9-3-9-4.6 0-1.4 3-2.4 9-2.4s9 1 9 2.4C67 54 65 57 58 57z" fill="#F8EEDD"/>
      <path d="M58 49.4c-5 0-6.6-2-6.6-3.2 0-1 2.2-1.8 6.6-1.8s6.6.8 6.6 1.8c0 1.2-1.6 3.2-6.6 3.2z" fill="#F8EEDD"/>
      <path d="M58 43.4c-3.4 0-4.4-1.4-4.4-2.2 0-.7 1.4-1.2 4.4-1.2s4.4.5 4.4 1.2c0 .8-1 2.2-4.4 2.2z" fill="#F8EEDD"/>
      <path d="M58 40v18" stroke="#B07A4C" stroke-width="1"/>
      <path d="M34 62q24 8 48 0" stroke="#E2D3BB" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  longBlack: `<svg viewBox="0 0 120 120">
      <ellipse cx="54" cy="92" rx="38" ry="7.5" fill="#E9D3AE"/><ellipse cx="54" cy="90" rx="28" ry="4.6" fill="#F4E4C6"/>
      <path d="M78 58h5a9 9 0 0 1 0 18h-5" stroke="#E9E4DB" stroke-width="5.5" fill="none"/>
      <path d="M28 52h52v14c0 13-11.6 20-26 20S28 79 28 66z" fill="#F6F2EA"/>
      <ellipse cx="54" cy="52" rx="26" ry="6.5" fill="#B67A40"/><ellipse cx="54" cy="52.6" rx="20" ry="4.4" fill="#4A2C1B"/>
      <path d="M47 51.4q3-1.6 7-.6" stroke="#8A5530" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M46 40c-3-4 3-6 0-11M56 38c-3-4 3-6 0-11" stroke="#DCC7A6" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M90 62h14l-1.6 26h-10.8z" fill="#E3EEF2"/><path d="M90.6 70h12.8l-1 18h-10.8z" fill="#C8DFE8"/><path d="M93 66l.8 18" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  bubbleTea: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="28" ry="5" fill="#E9D3AE"/>
      <path d="M66 6L62 40" stroke="#E98AA4" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 40q20-18 40 0z" fill="#F4F1EC" opacity=".95"/><rect x="37" y="38" width="46" height="6" rx="3" fill="#E7E1D6"/>
      <path d="M39 44H81L76 98H44z" fill="#F7F2EA"/>
      <path d="M40 52H80L76 98H44z" fill="#D9B48A"/>
      <path d="M40.6 52H79.4" stroke="#E9CCA6" stroke-width="2.4"/>
      <g fill="#3E2A20"><circle cx="49" cy="92" r="3.4"/><circle cx="56" cy="94" r="3.4"/><circle cx="63" cy="92.5" r="3.4"/><circle cx="70" cy="93.5" r="3.4"/><circle cx="52.5" cy="86" r="3.4"/><circle cx="60" cy="87" r="3.4"/><circle cx="67.5" cy="86.5" r="3.4"/><circle cx="56" cy="80.5" r="3.2"/><circle cx="64" cy="81" r="3.2"/></g>
      <g fill="#6B4A3A" opacity=".55"><circle cx="48" cy="91" r="1"/><circle cx="59" cy="86" r="1"/><circle cx="66.5" cy="85.5" r="1"/></g>
      <path d="M62 44l-2 46" stroke="#E98AA4" stroke-width="6" stroke-linecap="round" opacity=".55"/>
      <circle cx="60" cy="66" r="7" fill="#FBF6EC" opacity=".9"/><path d="M56.6 65.4q3.4 3 6.8 0" stroke="#B07A4C" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <circle cx="57.4" cy="63.4" r=".9" fill="#B07A4C"/><circle cx="62.6" cy="63.4" r=".9" fill="#B07A4C"/></svg>`,
  giftShop: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <rect x="16" y="20" width="4" height="82" rx="1.5" fill="#B88A5E"/><rect x="100" y="20" width="4" height="82" rx="1.5" fill="#B88A5E"/>
      <rect x="14" y="54" width="92" height="5" rx="1.5" fill="#C99A6B"/><rect x="14" y="96" width="92" height="5" rx="1.5" fill="#C99A6B"/>
      <path d="M26 54V40h12v14z" fill="#F3E3C4"/><rect x="25" y="37" width="14" height="4" rx="1" fill="#E7C99A"/><path d="M32 37v-4" stroke="#5A4636" stroke-width="1"/><path d="M32 33q-2-3 0-6q2 3 0 6z" fill="#F2C94C"/>
      <path d="M48 54q-4-8 0-14h8q4 6 0 14z" fill="#9FC3B1"/><path d="M52 40V28M52 30q-6-2-7 2M52 33q6-3 8 0" stroke="#5E8A62" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="47" cy="30" r="3" fill="#E77FA0"/><circle cx="58" cy="31" r="3" fill="#F2C94C"/>
      <rect x="66" y="36" width="14" height="18" rx="1.5" fill="#FBF6EC" stroke="#E0D3BC" stroke-width="1"/><path d="M69 41h8M69 44h6M69 47h7" stroke="#C9A27C" stroke-width="1"/>
      <rect x="84" y="44" width="12" height="10" rx="1" fill="#E9A46C"/><path d="M84 47.5h12M90 44v10" stroke="#C85A46" stroke-width="1.4"/>
      <rect x="24" y="82" width="18" height="14" rx="2" fill="#D98A7A"/><path d="M27 82v-5a6 6 0 0 1 12 0v5" stroke="#8A5A3B" stroke-width="1.4" fill="none"/>
      <circle cx="56" cy="88" r="8" fill="#F4E4C6"/><circle cx="56" cy="88" r="4.5" fill="#E9C894"/>
      <path d="M72 96V80q6-4 12 0v16z" fill="#7FA6C2"/><path d="M72 86h12" stroke="#FBF6EC" stroke-width="1.4"/>
      <path d="M90 96l3-12h6l3 12z" fill="#F2C94C"/><path d="M94 84v-4h4v4" stroke="#B88A5E" stroke-width="1.2" fill="none"/>
      <path d="M60 12h22v8H60l-4-4z" fill="#FBF6EC" stroke="#D3BE95" stroke-width="1"/><circle cx="60" cy="16" r="1.2" fill="#B88A5E"/><path d="M42 10l18 6" stroke="#B88A5E" stroke-width=".8"/></svg>`,
  vintageRack: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M18 100V22M102 100V22M14 22h92" stroke="#6B5A4A" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 100h14M94 100h14" stroke="#6B5A4A" stroke-width="3" stroke-linecap="round"/>
      <g stroke="#8E8378" stroke-width="1.4" fill="none"><path d="M33 22v4l-9 6M33 26l9 6M54 22v4l-9 6M54 26l9 6M74 22v4l-9 6M74 26l9 6M92 22v4l-8 6M92 26l8 6"/></g>
      <path d="M24 32h18l3 44H21z" fill="#C86A4D"/><path d="M33 32v44" stroke="#A8553C" stroke-width="1.2"/><g fill="#F2C94C"><circle cx="31" cy="42" r="1.2"/><circle cx="31" cy="52" r="1.2"/><circle cx="31" cy="62" r="1.2"/></g>
      <path d="M45 32h18l-2 14 6 32H41l6-32z" fill="#9FC3B1"/><g fill="#FBF6EC"><circle cx="49" cy="58" r="2"/><circle cx="56" cy="64" r="2"/><circle cx="51" cy="70" r="2"/><circle cx="58" cy="54" r="2"/></g>
      <path d="M65 32h18v36H65z" fill="#F3E3C4"/><path d="M65 32l9 8 9-8" stroke="#D3BE95" stroke-width="1.4" fill="none"/><path d="M74 40v28" stroke="#E0D3BC" stroke-width="1"/>
      <path d="M84 32h16l3 30H81z" fill="#5E7A9A"/><path d="M84 40h16M83.5 48h17M83 56h18" stroke="#7D97B4" stroke-width="1.4"/>
      <path d="M83 64l6 4" stroke="#B88A5E" stroke-width=".9"/><rect x="88" y="66" width="8" height="5" rx="1" fill="#FBF6EC" stroke="#B88A5E" stroke-width=".8" transform="rotate(20 92 68)"/>
      <path d="M40 100V88h7v8h6v4zM58 100V88h7v8h6v4z" fill="#8A5A3B"/></svg>`,
  perfume: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="44" ry="5" fill="#E6DAC4"/>
      <rect x="26" y="52" width="30" height="46" rx="8" fill="#F4D8DE" opacity=".95"/><rect x="29" y="62" width="24" height="33" rx="6" fill="#E9AFBD"/>
      <rect x="35" y="42" width="12" height="11" rx="2" fill="#D9B060"/><rect x="38" y="36" width="6" height="7" rx="1.5" fill="#C99A3E"/>
      <path d="M44 39q10-6 14 4" stroke="#B88A5E" stroke-width="1.2" fill="none"/><ellipse cx="60" cy="46" rx="5" ry="6.5" fill="#E77FA0"/><path d="M60 52.5l-1 6M61 52.5l1.4 6" stroke="#C85A7A" stroke-width="1"/>
      <rect x="32" y="70" width="18" height="9" rx="1.5" fill="#FBF6EC"/><path d="M35 74.5h12" stroke="#C9A27C" stroke-width="1.2"/>
      <path d="M68 98V58q0-6 6-6h10q6 0 6 6v40z" fill="#DDE8EE"/><path d="M70 98V70h18v28z" fill="#B9D3E2"/>
      <rect x="73" y="44" width="12" height="8" rx="1.5" fill="#3E3A36"/>
      <rect x="94" y="80" width="14" height="18" rx="3" fill="#F2DDA8"/><rect x="97" y="74" width="8" height="6" rx="1.5" fill="#5E8A62"/>
      <path d="M18 34q4-6 0-12M24 30q4-6 0-12M96 60q4-6 0-12" stroke="#E9AFBD" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M100 30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#F2C94C"/></svg>`,
  leather: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="102" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M40 40q0-16 16-16t16 16" stroke="#8A5530" stroke-width="5" fill="none"/>
      <path d="M22 44h68l-6 54H28z" fill="#B87245"/><path d="M26 50h60l-5 44H31z" stroke="#E9C894" stroke-width="1.3" stroke-dasharray="3 2.4" fill="none"/>
      <path d="M22 44h68l-2 14H24z" fill="#A5633A"/><rect x="50" y="54" width="12" height="9" rx="2" fill="#D9B060"/><rect x="53" y="57" width="6" height="3" rx="1" fill="#A5633A"/>
      <path d="M96 98l12-40" stroke="#C9A27C" stroke-width="3.4" stroke-linecap="round"/><rect x="102" y="44" width="14" height="16" rx="3" fill="#8A6A4E" transform="rotate(18 109 52)"/>
      <path d="M14 98l8-22" stroke="#9AA0A6" stroke-width="1.8" stroke-linecap="round"/><path d="M12 72l7 5 4-6" stroke="#6B4A3A" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M22 76q4 10-4 16q-6 4-2 8" stroke="#E9C894" stroke-width="1.2" fill="none"/></svg>`,
  woodwork: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="102" rx="48" ry="5" fill="#E6DAC4"/>
      <ellipse cx="44" cy="52" rx="24" ry="7" fill="#D9A96E"/><path d="M20 52v4q24 10 48 0v-4" fill="#C08C55"/>
      <path d="M26 58L20 100M62 58l6 42M36 60l-3 40M52 60l3 40" stroke="#B07A45" stroke-width="4" stroke-linecap="round"/>
      <path d="M23 82h42" stroke="#B07A45" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 50q4-2 8 0M34 53q6 1 10 0" stroke="#C08C55" stroke-width="1" fill="none"/>
      <path d="M76 86h34l-3 10H79z" fill="#B88A5E"/><path d="M80 86l4-10h12l2 10z" fill="#8A6A4E"/><circle cx="90" cy="80" r="3.4" fill="#C85A46"/>
      <path d="M72 96q6-8 4-14q-4 4-2 8M100 72q8-2 10 4q-4-2-6 2M76 72q-6-6 0-10q2 6 6 4" stroke="#E9C894" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M84 30l20 20M86 28l20 20" stroke="#9AA0A6" stroke-width="2.4"/><path d="M80 26l8-4 4 4-8 4z" fill="#8A5530"/>
      <path d="M88 34l1.6 1.6M92 38l1.6 1.6M96 42l1.6 1.6" stroke="#6B7178" stroke-width="1.2"/></svg>`,
  vinyl: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <circle cx="78" cy="44" r="26" fill="#2E2B29"/><circle cx="78" cy="44" r="20" fill="none" stroke="#45413D" stroke-width="1"/><circle cx="78" cy="44" r="14" fill="none" stroke="#45413D" stroke-width="1"/>
      <circle cx="78" cy="44" r="8" fill="#E77FA0"/><circle cx="78" cy="44" r="1.6" fill="#FBF6EC"/><path d="M64 30q6-6 14-6" stroke="#6B6560" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <rect x="18" y="38" width="30" height="34" rx="1.5" fill="#F2C94C" transform="rotate(-8 33 55)"/><circle cx="33" cy="55" r="8" fill="#C85A46" transform="rotate(-8 33 55)"/>
      <rect x="16" y="64" width="88" height="36" rx="2" fill="#C99A6B"/><path d="M16 74h88" stroke="#B88A5E" stroke-width="1.4"/>
      <g><rect x="22" y="56" width="5" height="20" fill="#7FA6C2"/><rect x="28" y="54" width="5" height="22" fill="#E9A46C"/><rect x="34" y="57" width="5" height="19" fill="#5E8A62"/><rect x="40" y="55" width="5" height="21" fill="#F4E4C6"/>
        <rect x="46" y="53" width="5" height="23" fill="#9C7FC9"/><rect x="52" y="56" width="5" height="20" fill="#E77FA0"/><rect x="58" y="54" width="5" height="22" fill="#3E3A36"/><rect x="64" y="57" width="5" height="19" fill="#F2C94C"/>
        <rect x="70" y="55" width="5" height="21" fill="#9FC3B1"/><rect x="76" y="56" width="5" height="20" fill="#C86A4D"/><rect x="82" y="54" width="5" height="22" fill="#7FA6C2"/><rect x="88" y="57" width="5" height="19" fill="#E9C894"/><rect x="94" y="55" width="5" height="21" fill="#5E7A9A"/></g>
      <rect x="16" y="76" width="88" height="24" rx="2" fill="#D9A96E"/><rect x="48" y="84" width="24" height="8" rx="1.5" fill="#FBF6EC"/><path d="M52 88h16" stroke="#B88A5E" stroke-width="1.2"/></svg>`,
  pottery: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="48" ry="5.5" fill="#E6DAC4"/>
      <path d="M26 98q-10-18 0-36q-4-8 2-12h12q6 4 2 12q10 18 0 36z" fill="#7FA6C2"/><path d="M22 74q12 4 24 0" stroke="#B9D3E2" stroke-width="2.4" fill="none"/>
      <ellipse cx="34" cy="50" rx="7" ry="2" fill="#5E7A9A"/>
      <path d="M54 98V66q0-4 4-4h18q4 0 4 4v32z" fill="#F1E8D8"/><path d="M54 80h26" stroke="#C86A4D" stroke-width="2.4"/><path d="M80 70h4a6 6 0 0 1 0 12h-4" stroke="#F1E8D8" stroke-width="4" fill="none"/>
      <ellipse cx="67" cy="62.5" rx="13" ry="2.6" fill="#E2D3BB"/>
      <path d="M84 92q0 8 12 8t12-8z" fill="#C9935F"/><path d="M84 92h24" stroke="#9FC3B1" stroke-width="3" stroke-linecap="round"/>
      <path d="M92 60q-6 10 0 20h8q6-10 0-20z" fill="#E9AFBD"/><path d="M93 60h6" stroke="#C85A7A" stroke-width="2" stroke-linecap="round"/><path d="M96 60V48M96 52q-5-3-6 1" stroke="#5E8A62" stroke-width="1.4" fill="none"/>
      <circle cx="96" cy="46" r="2.6" fill="#F2C94C"/><circle cx="91" cy="51" r="2" fill="#FBF6EC"/></svg>`,
  florist: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="102" rx="44" ry="5" fill="#E6DAC4"/>
      <path d="M36 64h48l-6 36H42z" fill="#9AA6B0"/><path d="M36 64h48v6H36z" fill="#B3BEC6"/><path d="M40 82h40" stroke="#B3BEC6" stroke-width="1.6"/>
      <path d="M50 64L42 34M56 64l-2-34M62 64l4-36M68 64l10-30M58 64l14-22M54 64L34 44" stroke="#5E8A62" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="38" cy="44" rx="6" ry="4" fill="#7FA97A" transform="rotate(-30 38 44)"/><ellipse cx="74" cy="46" rx="6" ry="3.6" fill="#7FA97A" transform="rotate(30 74 46)"/>
      <g fill="#E77FA0"><circle cx="42" cy="32" r="5"/><circle cx="38" cy="29" r="3.4"/><circle cx="46" cy="28" r="3.4"/></g><circle cx="42" cy="31" r="2.2" fill="#F2C94C"/>
      <g fill="#F2C94C"><circle cx="54" cy="26" r="6"/></g><circle cx="54" cy="26" r="2.6" fill="#C99A3E"/>
      <path d="M66 22q-6 0-6 6t6 6t6-6t-6-6z" fill="#F4F1EC"/><path d="M60 28h12M66 22v12" stroke="#E0D3BC" stroke-width="1"/>
      <g fill="#C86A4D"><circle cx="78" cy="32" r="5.4"/></g><path d="M75 31q3-3 6 0" stroke="#A8553C" stroke-width="1" fill="none"/>
      <g fill="#9C7FC9"><circle cx="34" cy="42" r="2.6"/><circle cx="31" cy="46" r="2.4"/></g>
      <path d="M72 42l8-2" stroke="#5E8A62" stroke-width="1.6"/><circle cx="82" cy="39" r="3.6" fill="#E9AFBD"/>
      <rect x="88" y="78" width="16" height="12" rx="1.5" fill="#FBF6EC" stroke="#D3BE95" stroke-width="1" transform="rotate(-6 96 84)"/><path d="M84 66l10 12" stroke="#B88A5E" stroke-width="1"/></svg>`,
  storefront: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="16" y="22" width="88" height="80" fill="#F1E2C6"/><rect x="14" y="18" width="92" height="8" rx="1.5" fill="#B88A5E"/>
      <rect x="34" y="28" width="52" height="12" rx="2" fill="#FBF6EC" stroke="#D3BE95" stroke-width="1"/><path d="M42 34h36" stroke="#B07A4C" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 44h96l-4 12H16z" fill="#E9A46C"/><path d="M24 44l-2 12M36 44l-1 12M48 44v12M60 44v12M72 44v12M84 44l1 12M96 44l2 12" stroke="#FBF1D2" stroke-width="5"/>
      <path d="M16 56q4 4 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0" stroke="#E9A46C" stroke-width="2" fill="none"/>
      <rect x="22" y="62" width="44" height="32" rx="2" fill="#BFD7E3"/><path d="M22 84h44" stroke="#D9A96E" stroke-width="3"/>
      <rect x="27" y="72" width="8" height="12" rx="1" fill="#E77FA0"/><circle cx="44" cy="78" r="5" fill="#F2C94C"/><path d="M53 84V74h8v10z" fill="#9FC3B1"/>
      <path d="M26 66l8 10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <rect x="74" y="62" width="22" height="40" rx="2" fill="#6B8A7A"/><rect x="78" y="66" width="14" height="16" rx="1" fill="#BFD7E3"/><circle cx="91" cy="84" r="1.5" fill="#F2C94C"/>
      <path d="M84 72h6v4h-6z" fill="#FBF6EC"/><path d="M98 102q-2-8 3-12q5 4 3 12z" fill="#7FA97A"/><rect x="97" y="98" width="8" height="5" rx="1" fill="#C86A4D"/></svg>`,
  convoy: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="52" ry="5" fill="#E6DAC4"/>
      <path d="M14 44L60 52V100L14 94z" fill="#E9E4DA"/><path d="M60 52L106 44V94L60 100z" fill="#F6F3EC"/>
      <path d="M14 40L60 48V54L14 46z" fill="#DCD5C8"/><path d="M60 48L106 40V46L60 54z" fill="#EAE5DB"/>
      <path d="M52 44L60 38L68 44V50L60 48L52 50z" fill="#F6F3EC"/>
      <path d="M48 50.5L60 52.6L72 50.5V58L60 60L48 58z" fill="#3E3A36"/>
      <path d="M51 55h3M55.5 55h2.5M59.5 55.5h2.5M63.5 55h2.5M67.5 54.5h2" stroke="#FBF6EC" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M20 56l8 1.4v6L20 62zM34 58.4l8 1.4v6l-8-1.4zM78 59.8l8-1.4v6l-8 1.4zM92 57.4l8-1.4v6l-8 1.4z" fill="#BFD7E3"/>
      <path d="M8 62L60 71L112 62Q113 68 108 70L60 79L12 70Q7 68 8 62z" fill="#7E8C86"/>
      <path d="M8 62L60 71L112 62" stroke="#A8B5AE" stroke-width="2" fill="none"/>
      <path d="M16 64v5M24 65.4v5M32 66.8v5M40 68.2v5M48 69.6v5M72 69.6v5M80 68.2v5M88 66.8v5M96 65.4v5M104 64v5" stroke="#66736D" stroke-width="1.2"/>
      <path d="M60 71v8" stroke="#66736D" stroke-width="1.4"/>
      <path d="M14 70V95M37 74V98M60 79V101M83 74V98M106 70V95" stroke="#5B5550" stroke-width="1.6"/>
      <path d="M18 76l15 2.6v13L18 89.4zM41 80l15 2.6v13L41 93.4z" fill="#F7E3A8"/>
      <path d="M64 82.6l15-2.6v13l-15 2.6z" fill="#F7E3A8"/><path d="M89 78l12-2v20l-12 2z" fill="#4F5A54"/>
      <path d="M25.5 77.3v13M48.5 81.3v13M71.5 81.3v13" stroke="#E9E4DA" stroke-width="1.2"/>
      <path d="M4 100L60 108L116 100L116 104L60 112L4 104z" fill="#D8B88A"/>
      <path d="M18 102l1.5 4M32 104l1.5 4M88 104l-1.5 4M102 102l-1.5 4" stroke="#B88A5E" stroke-width="1"/>
      <path d="M20 86Q26 80 32 86z" fill="#FBF6EC"/><path d="M26 86v12" stroke="#8B6B4E" stroke-width="1.2"/><rect x="22" y="96" width="8" height="2" rx="1" fill="#B88A5E"/>
      <path d="M88 86Q94 80 100 86z" fill="#FBF6EC"/><path d="M94 86v14" stroke="#8B6B4E" stroke-width="1.2"/><rect x="90" y="98" width="8" height="2" rx="1" fill="#B88A5E"/>
      <path d="M6 98q-2-8 3-12q5 4 3 12z" fill="#7FA97A"/><rect x="5" y="96" width="8" height="5" rx="1" fill="#C9B79A"/>
      <path d="M110 98q-2-8 3-12q5 4 3 12z" fill="#7FA97A"/><rect x="109" y="96" width="8" height="5" rx="1" fill="#C9B79A"/>
      <path d="M66 99c1-3 3-3 4 0" stroke="#B07A4C" stroke-width="1.2" fill="none"/><path d="M64.5 99h7l-1 3h-5z" fill="#FBF6EC"/></svg>`,
  restaurant: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M60 0v14" stroke="#3E3A36" stroke-width="1.2"/><path d="M50 22q0-8 10-8t10 8z" fill="#C9573C"/><ellipse cx="60" cy="23" rx="7" ry="2" fill="#F7E3A8"/>
      <path d="M53 25l-6 16h26l-6-16z" fill="#FBF1D2" opacity=".5"/>
      <path d="M14 66q0-8 6-8v42M106 66q0-8-6-8v42" stroke="#8B5A3C" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M14 80h12M94 80h12" stroke="#8B5A3C" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="66" rx="40" ry="9" fill="#FBF6EC"/>
      <path d="M20 66v22q8 6 14 0q8 6 14 0q6 6 12 0q6 6 12 0q8 6 14 0q6 6 14 0V66" fill="#FBF6EC"/>
      <path d="M20 66q40 16 80 0" stroke="#E6D8BE" stroke-width="1.4" fill="none"/><path d="M38 72v14M60 75v14M82 72v14" stroke="#EDE2CD" stroke-width="1.4"/>
      <path d="M56 100h8l-2-12h-4z" fill="#8B5A3C"/>
      <ellipse cx="46" cy="64" rx="11" ry="3.4" fill="#FFFFFF" stroke="#D9CDB7" stroke-width="1"/>
      <path d="M37 63q9-16 18 0z" fill="#C9CED4"/><circle cx="46" cy="49" r="2" fill="#9EA6AE"/><path d="M41 56q2-3 5-4" stroke="#FFFFFF" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M72 48h8q0 9-4 10q-4-1-4-10z" fill="#E9DDE0" opacity=".85"/><path d="M72.5 52h7q-.5 5-3.5 5.5q-3-.5-3.5-5.5z" fill="#8E2F3A"/><path d="M76 58v6M73 64.5h6" stroke="#C9CED4" stroke-width="1.4"/>
      <rect x="86" y="52" width="4" height="12" rx="1" fill="#FBF6EC" stroke="#E6D8BE" stroke-width=".8"/><path d="M88 52q-2-3 0-6q2 3 0 6z" fill="#F2B544"/>
      <path d="M28 59v6M26 59v3q2 1 4 0v-3" stroke="#9EA6AE" stroke-width="1.2" fill="none"/><path d="M63 59v6" stroke="#9EA6AE" stroke-width="1.4"/></svg>`,
  musicShop: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="12" y="14" width="96" height="88" rx="3" fill="#EADBC2"/><path d="M12 30h96M12 58h96" stroke="#D9C6A6" stroke-width="1.2"/>
      <path d="M26 18v6M58 18v6M90 18v6" stroke="#5B5550" stroke-width="2" stroke-linecap="round"/>
      <path d="M23 24h6l-1 16h-4z" fill="#5B3A29"/><circle cx="26" cy="46" r="7" fill="#C9573C"/><circle cx="26" cy="56" r="9" fill="#C9573C"/><circle cx="26" cy="49" r="2.2" fill="#3E2A20"/><rect x="22" y="57" width="8" height="2.4" rx="1" fill="#3E2A20"/>
      <path d="M55 24h6l-1 18h-4z" fill="#2F2C29"/><path d="M50 44q8-6 16 0q2 6-2 9q4 4 1 9q-7 5-14 0q-3-5 1-9q-4-3-2-9z" fill="#F2C94C"/><path d="M54 50h8v8h-8z" fill="#FBF6EC"/><path d="M55 52h6M55 55h6" stroke="#2F2C29" stroke-width="1"/>
      <path d="M87 24h6l-1 14h-4z" fill="#8B5A3C"/><ellipse cx="90" cy="48" rx="8" ry="9" fill="#9FC3B1"/><ellipse cx="90" cy="54" rx="9.5" ry="7" fill="#9FC3B1"/><circle cx="90" cy="47" r="2.4" fill="#3E2A20"/><path d="M90 24v24" stroke="#E0D9CE" stroke-width=".6"/>
      <rect x="18" y="72" width="28" height="30" rx="3" fill="#3E3A36"/><circle cx="32" cy="88" r="9" fill="#5B5550"/><circle cx="32" cy="88" r="4" fill="#3E3A36"/><path d="M22 76h20" stroke="#D9A96E" stroke-width="2"/><circle cx="24" cy="76" r="1" fill="#F2C94C"/>
      <rect x="52" y="78" width="52" height="8" rx="1.5" fill="#FBF6EC" stroke="#3E3A36" stroke-width="1.4"/>
      <path d="M57 78v5M62 78v5M70 78v5M75 78v5M80 78v5M88 78v5M93 78v5M98 78v5" stroke="#3E3A36" stroke-width="2"/>
      <path d="M58 86v16M98 86v16M58 94h40" stroke="#5B5550" stroke-width="1.6"/>
      <path d="M70 66v-8l6-2v8" stroke="#C9573C" stroke-width="1.6" fill="none"/><circle cx="68.5" cy="66" r="2" fill="#C9573C"/><circle cx="74.5" cy="64" r="2" fill="#C9573C"/></svg>`,
  djDeck: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M30 8L10 60h14zM60 4L52 60h16zM90 8L96 60h14z" fill="#F2C94C" opacity=".22"/>
      <circle cx="30" cy="8" r="3" fill="#E77FA0"/><circle cx="60" cy="4" r="3" fill="#7FB3D5"/><circle cx="90" cy="8" r="3" fill="#9FD4A0"/>
      <path d="M8 66h104l-6 8H14z" fill="#3E3A36"/><rect x="14" y="74" width="92" height="28" fill="#5B5550"/>
      <path d="M20 80h80" stroke="#7E7570" stroke-width="1.2"/><circle cx="60" cy="90" r="5" fill="#E77FA0" opacity=".8"/><path d="M40 92h10M70 92h10" stroke="#7E7570" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="32" cy="62" rx="20" ry="6" fill="#C9CED4"/><ellipse cx="32" cy="60" rx="17" ry="5" fill="#2F2C29"/><ellipse cx="32" cy="60" rx="5" ry="1.6" fill="#C9573C"/>
      <ellipse cx="88" cy="62" rx="20" ry="6" fill="#C9CED4"/><ellipse cx="88" cy="60" rx="17" ry="5" fill="#2F2C29"/><ellipse cx="88" cy="60" rx="5" ry="1.6" fill="#F2C94C"/>
      <path d="M48 56l-8 4M104 56l-8 4" stroke="#9EA6AE" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="52" y="54" width="16" height="9" rx="1.5" fill="#3E3A36"/><path d="M56 56v5M60 56v5M64 56v5" stroke="#9EA6AE" stroke-width="1"/><circle cx="56" cy="57" r="1" fill="#9FD4A0"/><circle cx="64" cy="59" r="1" fill="#E77FA0"/>
      <path d="M48 46q12-14 24 0" stroke="#3E3A36" stroke-width="3" fill="none"/><rect x="44" y="44" width="7" height="10" rx="3" fill="#3E3A36"/><rect x="69" y="44" width="7" height="10" rx="3" fill="#3E3A36"/>
      <path d="M18 30q2-4 4 0v6M24 22v8" stroke="#E77FA0" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="16.5" cy="36" r="2" fill="#E77FA0"/><circle cx="22.5" cy="30" r="2" fill="#E77FA0"/>
      <path d="M98 24v10" stroke="#7FB3D5" stroke-width="1.6"/><circle cx="96.5" cy="34" r="2" fill="#7FB3D5"/><path d="M98 24l5 2" stroke="#7FB3D5" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  club: `<svg viewBox="0 0 120 120">
      <path d="M60 0v16" stroke="#9EA6AE" stroke-width="1.2"/>
      <path d="M50 30L14 74h18zM70 30l36 44H88zM55 36L44 80h10zM65 36l11 44H66z" fill="#F2C94C" opacity=".18"/>
      <circle cx="60" cy="28" r="12" fill="#C9CED4"/>
      <path d="M48.5 24h23M48 30h24M50 35.5h20M54 17v22M60 16v24M66 17v22" stroke="#E7EAEE" stroke-width="1.2"/>
      <rect x="52" y="20" width="4" height="3" fill="#FFFFFF"/><rect x="62" y="31" width="3" height="3" fill="#7FB3D5"/><rect x="57" y="31" width="3" height="3" fill="#E77FA0"/><rect x="66" y="22" width="3" height="3" fill="#F2C94C"/>
      <path d="M12 84L28 76H92L108 84z" fill="#3E3A36"/>
      <path d="M8 84h104l4 18H4z" fill="#3E3A36"/>
      <path d="M10 84h20l-2 9H8zM50 84h20v9H50zM90 84h20l2 9H92zM30 93h20v9H28zM70 93h20l2 9H70zM4 102" fill="#E77FA0" opacity=".85"/>
      <path d="M30 84h20v9H28zM70 84h20l2 9H70zM8 93h20l-1 9H5zM50 93h20v9H50zM92 93h20l3 9H93z" fill="#7FB3D5" opacity=".85"/>
      <path d="M28 76h20v8H30zM72 76h20l-2 8H70z" fill="#F2C94C" opacity=".7"/><path d="M48 76h24v8H50z" fill="#9FD4A0" opacity=".7"/>
      <path d="M20 46q2-4 4 0v8M88 40v10l6-2v-10z" stroke="#E77FA0" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="18.5" cy="54" r="2" fill="#E77FA0"/>
      <circle cx="86.5" cy="50" r="2" fill="#7FB3D5"/><circle cx="92.5" cy="48" r="2" fill="#7FB3D5"/><path d="M88 40v10M94 38v10" stroke="#7FB3D5" stroke-width="1.6"/>
      <path d="M14 14l2 4l4 1l-4 1l-2 4l-2-4l-4-1l4-1zM104 16l1.5 3l3 1l-3 1l-1.5 3l-1.5-3l-3-1l3-1z" fill="#F2C94C"/></svg>`,
  potteryWheel: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M14 34h40M66 34h40" stroke="#B88A5E" stroke-width="3" stroke-linecap="round"/>
      <path d="M18 34q-1-8 3-10h4q4 2 3 10z" fill="#C98F6A"/><path d="M32 34v-9h8v9z" fill="#9FB8C9"/><path d="M44 34q0-6 4-6t4 6z" fill="#E9DFC9"/>
      <path d="M70 34q-2-9 4-12q6 3 4 12z" fill="#D9A96E"/><path d="M84 34v-7h10v7z" fill="#E9DFC9"/><path d="M98 34q-2-6 3-8q5 2 3 8z" fill="#B5836A"/>
      <ellipse cx="60" cy="92" rx="34" ry="8" fill="#9EA6AE"/><path d="M26 92v8q34 14 68 0v-8" fill="#7E868D"/>
      <ellipse cx="60" cy="90" rx="30" ry="6.5" fill="#C9CED4"/>
      <ellipse cx="60" cy="84" rx="15" ry="4" fill="#B5836A"/><path d="M60 72q-12 0-14 4q-4 8 2 12q12 4 24 0q6-4 2-12q-2-4-14-4z" fill="#C98F6A"/>
      <ellipse cx="60" cy="71" rx="9" ry="2.8" fill="#A8705A"/><path d="M48 80q12 3 24 0" stroke="#E0B293" stroke-width="1.4" fill="none"/>
      <path d="M22 84q-4-8 4-14M98 84q4-8-4-14M28 100q32 10 64 0" stroke="#B5A48C" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/>
      <ellipse cx="92" cy="80" rx="5" ry="3" fill="#E8C66A"/><path d="M47 77q-2 4 1 8M73 77q2 4-1 8" stroke="#E0B293" stroke-width="1.2" fill="none"/>
      <path d="M100 104v-12h12v12z" fill="#8FB3C4"/><path d="M100 94h12" stroke="#BFD7E3" stroke-width="2"/><path d="M104 92q-2-8 4-10" stroke="#B88A5E" stroke-width="1.6" fill="none"/>
      <path d="M8 104l8-10M14 104l2-6" stroke="#8B6B4E" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  theatre: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="50" ry="5" fill="#E6DAC4"/>
      <rect x="8" y="10" width="104" height="10" rx="2" fill="#C9A24A"/><path d="M8 20q13 10 26 0q13 10 26 0q13 10 26 0q13 10 26 0z" fill="#A8323A"/>
      <path d="M8 20h16q-2 30 6 66q-4 4-22 4z" fill="#B23A3F"/><path d="M112 20H96q2 30-6 66q4 4 22 4z" fill="#B23A3F"/>
      <path d="M14 26q-2 30 2 60M20 24q0 34 4 62M106 26q2 30-2 60M100 24q0 34-4 62" stroke="#8E2A30" stroke-width="1.4" fill="none"/>
      <circle cx="26" cy="62" r="2.4" fill="#C9A24A"/><circle cx="94" cy="62" r="2.4" fill="#C9A24A"/>
      <path d="M44 28h32L84 88H36z" fill="#F7E3A8" opacity=".45"/>
      <path d="M4 88h112l-4 14H8z" fill="#8B5A3C"/><path d="M4 88h112" stroke="#C9A24A" stroke-width="2"/><path d="M20 94h80" stroke="#A8704C" stroke-width="1"/>
      <path d="M46 58q7-4 14 0q0 10-7 12q-7-2-7-12z" fill="#FBF6EC"/><path d="M49 61.5q1.5-1 3 0M54.5 61.5q1.5-1 3 0" stroke="#3E3A36" stroke-width="1.2" fill="none"/><path d="M50 65.5q3 3 6 0" stroke="#3E3A36" stroke-width="1.2" fill="none"/>
      <path d="M60 64q7-4 14 0q0 10-7 12q-7-2-7-12z" fill="#F2C94C"/><path d="M63 67.5q1.5 1 3 0M68.5 67.5q1.5 1 3 0" stroke="#3E3A36" stroke-width="1.2" fill="none"/><path d="M64 73q3-3 6 0" stroke="#3E3A36" stroke-width="1.2" fill="none"/>
      <path d="M53 70q-2 6-6 8M67 76q2 4 6 6" stroke="#C9573C" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,
  stadiumBig: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#E6DAC4"/>
      <path d="M16 46v-28M104 46v-28" stroke="#9EA6AE" stroke-width="2"/><rect x="10" y="12" width="12" height="7" rx="1" fill="#F7E3A8" stroke="#9EA6AE" stroke-width="1"/><rect x="98" y="12" width="12" height="7" rx="1" fill="#F7E3A8" stroke="#9EA6AE" stroke-width="1"/>
      <path d="M16 19L4 40M104 19l12 21" stroke="#FBF1D2" stroke-width="6" opacity=".35"/>
      <ellipse cx="60" cy="72" rx="54" ry="26" fill="#C9CED4"/><path d="M6 72v14q54 34 108 0V72" fill="#9EA6AE"/>
      <ellipse cx="60" cy="72" rx="48" ry="21" fill="#E7EAEE"/>
      <path d="M14 72q46-34 92 0M20 70q40-28 80 0" stroke="#D3D7DC" stroke-width="1.4" fill="none"/>
      <path d="M18 74q42 26 84 0" stroke="#D3D7DC" stroke-width="1.4" fill="none"/>
      <g fill="#E77FA0"><circle cx="30" cy="62" r="1.3"/><circle cx="44" cy="56" r="1.3"/><circle cx="70" cy="55" r="1.3"/><circle cx="90" cy="61" r="1.3"/><circle cx="36" cy="86" r="1.3"/><circle cx="80" cy="88" r="1.3"/></g>
      <g fill="#7FB3D5"><circle cx="36" cy="59" r="1.3"/><circle cx="58" cy="54" r="1.3"/><circle cx="82" cy="57" r="1.3"/><circle cx="26" cy="80" r="1.3"/><circle cx="60" cy="91" r="1.3"/><circle cx="94" cy="82" r="1.3"/></g>
      <ellipse cx="60" cy="73" rx="34" ry="12" fill="#8DBF6A"/><ellipse cx="60" cy="73" rx="26" ry="8.5" fill="none" stroke="#A9D18A" stroke-width="2"/>
      <path d="M57 69h6v8h-6z" fill="#C9B47A"/><ellipse cx="60" cy="73" rx="34" ry="12" fill="none" stroke="#FBF6EC" stroke-width="1"/>
      <path d="M60 28v18M60 28l10 3l-10 3" stroke="#5B5550" stroke-width="1.2" fill="#C9573C"/><path d="M60 28l10 3l-10 3z" fill="#C9573C"/></svg>`,
  playground: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="52" ry="6" fill="#DDE9C6"/>
      <path d="M8 100L22 30M44 100L30 30M18 30h20" stroke="#C9573C" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M22 36v40M34 36v40" stroke="#9EA6AE" stroke-width="1.2"/><rect x="18" y="76" width="20" height="4" rx="1.5" fill="#F2C94C"/>
      <path d="M66 100V40M84 100V40" stroke="#7FB3D5" stroke-width="3.4" stroke-linecap="round"/><path d="M62 40l13-12l13 12z" fill="#F2C94C"/>
      <rect x="64" y="58" width="22" height="4" rx="1" fill="#D9A96E"/><path d="M69 62v38M81 62v38" stroke="#D9A96E" stroke-width="0"/>
      <path d="M70 64v36M80 64v36M70 70h10M70 78h10M70 86h10M70 94h10" stroke="#B88A5E" stroke-width="2"/>
      <path d="M86 58q14 6 18 20q4 14 12 20" stroke="#E77FA0" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M86 58q14 6 18 20q4 14 12 20" stroke="#F4A9BF" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="44" cy="102" rx="10" ry="3" fill="#EAD9A8"/><path d="M40 101q2-4 4-1M47 100l2-3" stroke="#C9573C" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="56" cy="98" r="3.4" fill="#7FB3D5"/><path d="M53 97q3-1.5 6.6 0" stroke="#FBF6EC" stroke-width="1"/></svg>`,
  themePark: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="52" ry="5" fill="#E6DAC4"/>
      <path d="M6 100Q20 20 40 60Q52 86 64 50Q74 20 92 34" stroke="#C9573C" stroke-width="3" fill="none"/>
      <path d="M8 96Q21 26 40 64Q52 90 64 54Q74 26 90 38" stroke="#C9573C" stroke-width="1.4" fill="none"/>
      <path d="M14 100V62M24 100V40M34 100V52M46 100V76M58 100V66M68 100V40M80 100V30" stroke="#D9A96E" stroke-width="1.6"/>
      <path d="M14 70l10-12M24 70l10 8M58 80l10-14" stroke="#E6CBA0" stroke-width="1"/>
      <rect x="62" y="40" width="8" height="5" rx="1.5" fill="#F2C94C" transform="rotate(-62 66 42)"/><rect x="66" y="31" width="8" height="5" rx="1.5" fill="#7FB3D5" transform="rotate(-50 70 33)"/>
      <path d="M80 70l14-14l14 14z" fill="#E77FA0"/><path d="M87 70l7-14l7 14z" fill="#FBF6EC"/><path d="M94 56v-6" stroke="#5B5550" stroke-width="1.2"/><path d="M94 50l5 1.5l-5 1.5z" fill="#F2C94C"/>
      <path d="M80 70q3.5 4 7 0q3.5 4 7 0q3.5 4 7 0q3.5 4 7 0" fill="#F2C94C"/>
      <path d="M84 72v26M94 72v26M104 72v26" stroke="#C9A24A" stroke-width="1.4"/>
      <path d="M81 84h6l-1 5h-4zM91 80h6l-1 5h-4zM101 86h6l-1 5h-4z" fill="#9FC3B1"/>
      <rect x="78" y="98" width="32" height="4" rx="1.5" fill="#B88A5E"/>
      <circle cx="48" cy="20" r="4" fill="#7FB3D5"/><path d="M48 24l-1 10" stroke="#9EA6AE" stroke-width=".8"/><circle cx="56" cy="16" r="3.6" fill="#E77FA0"/><path d="M56 19.6l1 12" stroke="#9EA6AE" stroke-width=".8"/></svg>`,
  babaBudan: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="36" ry="5" fill="#E6DAC4"/>
      <path d="M32 34h56l-4 50H36z" fill="#3A2218"/><path d="M38 84h44l-2 16H40z" fill="#4A2C20" opacity=".9"/>
      <path d="M40 40v42M48 40v42M56 40v42M64 40v42M72 40v42M80 40v42M44 86v12M52 86v12M60 86v12M68 86v12M76 86v12" stroke="#5E3B2C" stroke-width="1.2"/>
      <path d="M32 34h56l-4 50H36zM38 84h44l-2 16H40z" fill="none" stroke="#D9D3C8" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M31 34q0-8 8-8h42q8 0 8 8q0 6-8 6q-6 0-8 4q-2 6-6 6q-4 0-5-6q-2-4-8-4H39q-8 0-8-6z" fill="#F2E6CC"/>
      <path d="M36 32q10-3 22-2" stroke="#FBF6EC" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M54 30l6-8l8 2l2 8l-8 4z" fill="#E7EEF2" stroke="#C9D2DA" stroke-width="1"/>
      <path d="M40 28l6-3l3 4l-6 2z" fill="#E2B85A"/><g fill="#E8C46A"><circle cx="74" cy="28" r="1.8"/><circle cx="78" cy="31" r="1.4"/><circle cx="70" cy="32" r="1.2"/><circle cx="50" cy="31" r="1.2"/></g></svg>`,
  codeBlack: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M22 100V44q0-28 38-28t38 28v56z" fill="#3B3A3A"/><path d="M30 100V46q0-22 30-22t30 22v54z" fill="#4A4846"/>
      <path d="M60 24v40" stroke="#3E3A36" stroke-width="1"/><path d="M52 32h16" stroke="#5B5550" stroke-width="1"/>
      <path d="M60 24v12" stroke="#9EA6AE" stroke-width="1"/><path d="M54 40q0-5 6-5t6 5z" fill="#2B2928"/><ellipse cx="60" cy="41" rx="4" ry="1.4" fill="#F7E3A8"/>
      <path d="M55 43l-4 12h18l-4-12z" fill="#F7E3A8" opacity=".25"/>
      <rect x="14" y="86" width="92" height="8" rx="1.5" fill="#2F2C29"/>
      <ellipse cx="60" cy="84" rx="22" ry="4" fill="#FBF6EC"/>
      <path d="M44 62h32l-3 20H47z" fill="#2B2928"/><path d="M76 66q9 0 7 7q-2 5-9 5" stroke="#2B2928" stroke-width="3.4" fill="none"/>
      <ellipse cx="60" cy="62.6" rx="15.5" ry="3" fill="#B88A5E"/><path d="M56 62.4q4-2.6 8 0q-4 2.4-8 0z" fill="#F2E3C6"/>
      <rect x="55" y="70" width="10" height="5" rx="1" fill="#FBF6EC"/><path d="M57 72.5h6" stroke="#2B2928" stroke-width="1"/>
      <path d="M53 56q-2-3 0-6M61 54q-2-3 0-6M67 56q-2-3 0-6" stroke="#C9B79A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M92 86q-2-8 3-12q5 4 3 12z" fill="#7FA97A"/><rect x="91" y="82" width="8" height="5" rx="1" fill="#FBF6EC"/></svg>`,
  auctionRooms: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="46" ry="5" fill="#E6DAC4"/>
      <rect x="14" y="88" width="34" height="10" rx="2" fill="#8B5A3C"/><rect x="18" y="84" width="26" height="6" rx="2" fill="#A8704C"/>
      <path d="M56 40L30 70" stroke="#8B5A3C" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="26" width="26" height="14" rx="3" fill="#A8704C" transform="rotate(42 57 33)"/><rect x="47" y="25" width="4" height="16" rx="1" fill="#C9A24A" transform="rotate(42 57 33)"/><rect x="63" y="25" width="4" height="16" rx="1" fill="#C9A24A" transform="rotate(42 57 33)"/>
      <path d="M16 74l-5-3M22 70l-2-5M12 82h-5" stroke="#C9A24A" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M64 70h30l-3 22H67z" fill="#FBF6EC"/><path d="M94 74q9 0 7 7q-2 6-9 6" stroke="#FBF6EC" stroke-width="3.4" fill="none"/>
      <ellipse cx="79" cy="70.6" rx="15" ry="2.8" fill="#7A4E34"/><path d="M75.5 70.4q3.5-2.4 7 0q-3.5 2.2-7 0z" fill="#F2E3C6"/>
      <ellipse cx="80" cy="94" rx="22" ry="3.2" fill="#F2EEE7"/>
      <path d="M74 64q-2-3 0-6M84 64q-2-3 0-6" stroke="#C9B79A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M84 30l18-4l2 12l-18 4z" fill="#F2C94C"/><circle cx="87.5" cy="33.5" r="1.4" fill="#FBF6EC"/><path d="M87 32q-6-6-12-2" stroke="#B88A5E" stroke-width="1" fill="none"/>
      <path d="M91 33.5l8-1.8M92 37l6-1.3" stroke="#8B5A3C" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  sourdough: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <rect x="10" y="86" width="96" height="12" rx="5" fill="#C9A57A"/><path d="M106 92h8" stroke="#C9A57A" stroke-width="5" stroke-linecap="round"/><path d="M18 92h80" stroke="#B88E62" stroke-width="1"/>
      <path d="M18 86q-2-36 38-38q40 2 38 38z" fill="#C98A4E"/>
      <path d="M24 80q-2-26 32-28q32 2 30 28" fill="none" stroke="#B5763E" stroke-width="1"/>
      <path d="M38 58q14 12 34-4" stroke="#F2DDB5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 58q14 12 34-4" stroke="#E8C690" stroke-width="1.4" fill="none"/>
      <path d="M34 70q6 4 12 0M64 72q6 4 12 0" stroke="#E6B27A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g fill="#FBF6EC" opacity=".8"><circle cx="40" cy="54" r="1.2"/><circle cx="52" cy="50" r="1"/><circle cx="66" cy="51" r="1.2"/><circle cx="78" cy="58" r="1"/><circle cx="46" cy="62" r=".9"/></g>
      <path d="M94 86q-2-16 4-20h6q4 4 2 20z" fill="#F2E3C6" stroke="#C98A4E" stroke-width="2.4" stroke-linejoin="round"/>
      <g fill="#E3CDA4"><circle cx="99" cy="74" r="1"/><circle cx="102" cy="79" r=".9"/><circle cx="98" cy="81" r=".8"/></g></svg>`,
  kayaToast: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <ellipse cx="44" cy="90" rx="36" ry="9" fill="#FBF6EC" stroke="#D9CDB7" stroke-width="1"/>
      <path d="M18 86L46 58L58 86z" fill="#E8B977"/><path d="M22 84L46 62L54 84z" fill="#F7E1B4"/><path d="M24 80l22-14l4 14z" fill="#8DBF6A"/><rect x="30" y="74" width="12" height="4" rx="1" fill="#F6EFC8"/>
      <path d="M36 88L60 64L70 88z" fill="#E8B977"/><path d="M40 86L60 68L66 86z" fill="#F7E1B4"/><path d="M42 82l18-12l3 12z" fill="#8DBF6A"/><rect x="47" y="77" width="11" height="4" rx="1" fill="#F6EFC8"/>
      <path d="M78 56h22l-3 30H81z" fill="#E7EAEE" opacity=".9"/><path d="M79.4 64h19.2l-2 22H81.4z" fill="#8A5A38"/><path d="M80 64h18" stroke="#D9A96E" stroke-width="1.6"/>
      <ellipse cx="89" cy="88" rx="16" ry="3.4" fill="#FBF6EC" stroke="#D9CDB7" stroke-width="1"/>
      <path d="M86 50q-2-3 0-6M92 50q-2-3 0-6" stroke="#C9B79A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M84 30h20l-2 12H86z" fill="#FBF6EC" stroke="#D9CDB7" stroke-width="1"/><ellipse cx="90" cy="31" rx="4" ry="2.2" fill="#F2B544"/><ellipse cx="97" cy="32" rx="3" ry="1.8" fill="#FBF1D2"/></svg>`,
  padThai: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <ellipse cx="60" cy="82" rx="46" ry="16" fill="#FBF6EC" stroke="#D9CDB7" stroke-width="1.2"/><ellipse cx="60" cy="82" rx="36" ry="11" fill="none" stroke="#E77FA0" stroke-width="1" opacity=".5"/>
      <path d="M28 80q4-18 32-20q28 2 32 20q-32 10-64 0z" fill="#E8A35A"/>
      <path d="M32 78q8-8 16 0t16 0t16 0M34 72q8-8 16 0t16 0t16 0M40 66q8-6 14 0t14 0t12 0" stroke="#F2C27A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M44 70q-6 2-6-4q2-4 6-2" stroke="#F08A6A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 66q6-2 8 3q-2 4-6 2" stroke="#F08A6A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M54 62q2-4 6-2M58 72l3-3M48 76l3 2M70 76l2-3" stroke="#6E9E5E" stroke-width="1.8" stroke-linecap="round"/>
      <g fill="#D9B07A"><circle cx="56" cy="68" r="1.4"/><circle cx="62" cy="74" r="1.3"/><circle cx="52" cy="73" r="1.2"/><circle cx="68" cy="71" r="1.3"/></g>
      <path d="M84 70l10-4a6 6 0 0 1-2 10z" fill="#A6CC6A"/><path d="M86 70.6l7-2.6" stroke="#E2F0C4" stroke-width="1"/>
      <path d="M82 40l26 30M88 36l24 32" stroke="#8B5A3C" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  friedChicken: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M18 66h84l-8 34H26z" fill="#C9573C"/><path d="M22 72h76M24 82h72M26 92h68M34 66l2 34M50 66v34M66 66v34M82 66l-2 34" stroke="#E98A70" stroke-width="2"/>
      <path d="M16 66h88" stroke="#A8402E" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 66q-6-16 8-22q14-2 14 12q-2 10-10 10z" fill="#D9963E"/><path d="M30 54q4-2 6 2M38 50q3 0 4 3M34 60q3-1 5 1" stroke="#B5762A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M46 66q-4-22 14-24q16 2 12 24z" fill="#E0A44A"/><path d="M52 50q4-2 6 1M62 48q3 1 4 4M56 58q3-1 6 1" stroke="#B5762A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M70 66q4-14 14-16l8-10q4 0 4 4q2 2-2 4l-6 8q2 10-8 12z" fill="#D9963E"/><path d="M92 40q-4-2-6 1M96 45q1-4-2-5" stroke="#FBF1D2" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 56q3-1 5 1" stroke="#B5762A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <rect x="98" y="86" width="12" height="12" rx="2" fill="#FBF6EC" stroke="#D9CDB7" stroke-width="1"/><rect x="100.5" y="88.5" width="4" height="4" rx=".8" fill="#F6EFC8"/><rect x="104" y="92" width="4" height="4" rx=".8" fill="#F6EFC8"/></svg>`,

  kbbq: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <path d="M44 30q-4-6 0-12M60 26q-4-6 0-12M76 30q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="74" rx="44" ry="20" fill="#5B5550"/><ellipse cx="60" cy="70" rx="40" ry="17" fill="#3E3A36"/>
      <path d="M26 66h68M22 72h76M26 78h68M38 56v30M50 54v34M62 54v34M74 54v34M86 56v30" stroke="#6E6862" stroke-width="1.4"/>
      <rect x="30" y="58" width="26" height="7" rx="2.5" fill="#E8A08A" transform="rotate(-8 43 61)"/><path d="M32 61h22" stroke="#FBEDE6" stroke-width="1.6" transform="rotate(-8 43 61)"/>
      <rect x="34" y="72" width="26" height="7" rx="2.5" fill="#C9744E" transform="rotate(6 47 75)"/><path d="M36 75h22" stroke="#F3D3C0" stroke-width="1.6" transform="rotate(6 47 75)"/>
      <rect x="62" y="62" width="26" height="7" rx="2.5" fill="#B5603E" transform="rotate(-4 75 65)"/><path d="M64 65h22" stroke="#EFC7B0" stroke-width="1.6" transform="rotate(-4 75 65)"/>
      <circle cx="72" cy="78" r="3" fill="#F6EFC8"/><circle cx="80" cy="76" r="2.6" fill="#F6EFC8"/>
      <path d="M8 94q8-16 22-8q-6 12-22 8z" fill="#8DBF6A"/><path d="M10 92q8-4 16-5" stroke="#B8DA94" stroke-width="1" fill="none"/>
      <path d="M96 36l10 30M102 34l6 32" stroke="#9EA6AE" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bibimbap: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <rect x="14" y="88" width="92" height="10" rx="3" fill="#B88A5E"/>
      <path d="M18 62q0 30 42 30t42-30z" fill="#3E3A36"/><ellipse cx="60" cy="62" rx="42" ry="12" fill="#4A4642"/>
      <ellipse cx="60" cy="61" rx="37" ry="9.5" fill="#FBF6EC"/>
      <path d="M60 61L28 58q6-6 20-7.6z" fill="#E98A3C"/><path d="M60 61L48 51.4q12-1.4 24 0z" fill="#7FA97A"/><path d="M60 61L72 51.4q14 1.6 20 6.6z" fill="#8E4A3A"/>
      <path d="M60 61L92 58q2 6-10 9z" fill="#F2C94C"/><path d="M60 61L82 67q-10 3-22 3z" fill="#D9573F"/><path d="M60 61L60 70q-14 0-24-3z" fill="#3E5A3A"/><path d="M60 61L36 67q-12-3-8-9z" fill="#F6EFC8"/>
      <ellipse cx="60" cy="60" rx="9" ry="4.6" fill="#FFFFFF"/><ellipse cx="60" cy="59.6" rx="3.6" ry="2.4" fill="#F2B544"/>
      <path d="M96 30l-14 34" stroke="#C9CED4" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="98" cy="26" rx="4" ry="6" fill="#C9CED4" transform="rotate(22 98 26)"/>
      <path d="M46 46q-2-3 0-6M60 44q-2-3 0-6M74 46q-2-3 0-6" stroke="#D3CABB" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
  fishChips: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M14 60h92l-10 40H24z" fill="#FBF6EC"/><path d="M14 60h92" stroke="#7FB3D5" stroke-width="4"/><path d="M20 70h80" stroke="#7FB3D5" stroke-width="1.4" stroke-dasharray="4 3"/>
      <g fill="#F2C94C" stroke="#D9A43A" stroke-width=".8"><rect x="58" y="34" width="5" height="28" rx="1.5" transform="rotate(8 60 48)"/><rect x="64" y="30" width="5" height="32" rx="1.5" transform="rotate(-6 66 46)"/><rect x="70" y="36" width="5" height="26" rx="1.5" transform="rotate(12 72 49)"/><rect x="76" y="32" width="5" height="30" rx="1.5" transform="rotate(-2 78 47)"/><rect x="82" y="38" width="5" height="24" rx="1.5" transform="rotate(14 84 50)"/></g>
      <path d="M18 58q4-22 26-22q12 2 16 10l8-6v18l-8-4q-6 6-18 6z" fill="#D9963E"/>
      <path d="M26 48q4-2 7 0M34 52q4-2 7 0M30 44q3-1 5 0M42 46q3-2 6 0" stroke="#B5762A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M92 56l14-8a8 8 0 0 1-4 14z" fill="#F2DC6A"/><path d="M94 56l9-5" stroke="#FBF6C8" stroke-width="1"/>
      <path d="M40 84h40" stroke="#E6DAC4" stroke-width="1.4"/></svg>`,
  banhMi: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="102" rx="50" ry="5" fill="#E6DAC4"/>
      <path d="M8 74q0-14 52-20q52 6 52 20q-52 18-104 0z" fill="#E0A458"/>
      <path d="M12 72q4 12 48 12t48-12" fill="#D08A3E"/>
      <path d="M14 70q46-6 92 0" stroke="#F6EFC8" stroke-width="4" fill="none"/>
      <path d="M18 66q8-6 14 0t14 0t14 0t14 0t14 0t12 0" stroke="#E98A3C" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M20 62l4-6M34 60l2-6M50 58l3-6M66 58l2-6M80 60l4-6M94 62l3-5" stroke="#6E9E5E" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M26 66h10M56 66h10M84 66h8" stroke="#D86A6A" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 80l6-8M50 82l6-9M72 82l6-9M92 78l5-7" stroke="#C6803A" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M66 98l-6-14h46l-6 14z" fill="#FBF6EC" opacity=".95"/><path d="M68 92h30" stroke="#C9573C" stroke-width="1.6"/>
      <path d="M100 32q-2 8 4 14q-8 2-10-6q2-6 6-8z" fill="#7FA97A"/><path d="M103 44q-6-6-4-12" stroke="#5E8A62" stroke-width="1" fill="none"/></svg>`,
  hotpot: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M42 30q-4-6 0-12M60 26q-4-6 0-12M78 30q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="30" y="86" width="60" height="16" rx="3" fill="#5B5550"/><circle cx="76" cy="94" r="3" fill="#C9573C"/><path d="M38 94h20" stroke="#7E7570" stroke-width="2" stroke-linecap="round"/>
      <path d="M14 56q0 30 46 30t46-30z" fill="#C9CED4"/><path d="M8 56h12M100 56h12" stroke="#9EA6AE" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="56" rx="46" ry="14" fill="#9EA6AE"/><ellipse cx="60" cy="56" rx="42" ry="11.5" fill="#C9433A"/>
      <path d="M60 44.5q-14 6 0 11.5q14 5.5 0 11.5q42-1 42-11.5t-42-11.5z" fill="#F4ECDA"/>
      <path d="M60 44.5q-14 6 0 11.5q14 5.5 0 11.5" stroke="#9EA6AE" stroke-width="2" fill="none"/>
      <g fill="#F2C94C"><circle cx="34" cy="54" r="2.4"/><circle cx="44" cy="60" r="2"/></g><path d="M28 58q4-3 8 0M40 50q3-2 6 0" stroke="#7FA97A" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="76" cy="52" r="3" fill="#D9B07A"/><circle cx="86" cy="58" r="2.6" fill="#FBF6EC" stroke="#D9CDB7" stroke-width=".8"/><path d="M80 60q3-2 6 0M90 52q2 3 0 5" stroke="#8DBF6A" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <g fill="#7A2A25"><circle cx="30" cy="60" r=".9"/><circle cx="38" cy="56" r=".9"/><circle cx="48" cy="54" r=".9"/></g></svg>`,
  meatPie: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M20 66h80l-8 30H28z" fill="#FBF6EC"/><path d="M22 72q4 4 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0" stroke="#E0D6C4" stroke-width="1.4" fill="none"/>
      <path d="M24 70l6 26M34 70l3 26M46 70l1 26M58 70v26M70 70l-1 26M82 70l-3 26M94 70l-6 26" stroke="#ECE4D4" stroke-width="1"/>
      <ellipse cx="60" cy="64" rx="40" ry="12" fill="#D9963E"/><ellipse cx="60" cy="62" rx="36" ry="10" fill="#E8B067"/>
      <path d="M26 64q4 4 8 1t8 1t8 1t8 1t8 1t8 1t8 1t8-1" stroke="#C9803A" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M40 58q6-6 10 0t10 0t10 0t10 0" stroke="#C9433A" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M42 57q5-4 8 0" stroke="#E56A5E" stroke-width="1.2" fill="none"/>
      <path d="M44 40q-2-3 0-6M60 38q-2-3 0-6M76 40q-2-3 0-6" stroke="#D3CABB" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
  poke: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M14 60q0 36 46 36t46-36z" fill="#7FB3D5"/><path d="M20 74q40 12 80 0" stroke="#A9CDE6" stroke-width="2" fill="none"/>
      <ellipse cx="60" cy="60" rx="46" ry="12" fill="#9CC6E3"/><ellipse cx="60" cy="60" rx="42" ry="9.6" fill="#FBF8F2"/>
      <g fill="#F08A6A" stroke="#F7B9A4" stroke-width=".8"><rect x="26" y="52" width="9" height="8" rx="2"/><rect x="34" y="56" width="9" height="8" rx="2"/><rect x="28" y="60" width="8" height="6" rx="2"/></g>
      <path d="M50 52q8-6 16 0q-8 6-16 0z" fill="#9CC46A"/><path d="M58 54q8-6 16 0q-8 6-16 0z" fill="#B5D67F"/><path d="M52 52.6q6-2 12 0" stroke="#E2F0C4" stroke-width="1" fill="none"/>
      <g fill="#8DBF6A"><circle cx="80" cy="56" r="2.4"/><circle cx="85" cy="58" r="2.4"/><circle cx="82" cy="61" r="2.4"/><circle cx="88" cy="62" r="2.2"/></g>
      <path d="M44 64q4-2 8 0t8 0t8 0" stroke="#E98A3C" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M70 64h12" stroke="#3E5A3A" stroke-width="3" stroke-linecap="round"/>
      <g fill="#3E3A36"><circle cx="40" cy="54" r=".7"/><circle cx="56" cy="62" r=".7"/><circle cx="74" cy="58" r=".7"/><circle cx="64" cy="66" r=".7"/></g>
      <path d="M98 30l-16 26" stroke="#8B5A3C" stroke-width="2.2" stroke-linecap="round"/><path d="M104 32l-16 26" stroke="#8B5A3C" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  photoSpot: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="54" y="24" width="52" height="62" rx="2" fill="#FFFFFF" transform="rotate(8 80 55)"/>
      <g transform="rotate(8 80 55)"><rect x="59" y="29" width="42" height="40" fill="#BFD7E3"/><path d="M59 60l12-12l10 10l8-6l12 10v7H59z" fill="#8DBF6A"/><circle cx="92" cy="38" r="4.4" fill="#F2B544"/><path d="M66 78h22" stroke="#E0D9CE" stroke-width="2" stroke-linecap="round"/></g>
      <rect x="12" y="50" width="58" height="44" rx="7" fill="#F2EEE7"/><rect x="12" y="50" width="58" height="12" rx="6" fill="#E9A46C"/><rect x="12" y="56" width="58" height="6" fill="#E9A46C"/>
      <rect x="18" y="86" width="46" height="4" rx="1.5" fill="#3E3A36"/>
      <circle cx="41" cy="72" r="13" fill="#3E3A36"/><circle cx="41" cy="72" r="9" fill="#5B6B7A"/><circle cx="41" cy="72" r="4.6" fill="#2B2928"/><circle cx="38" cy="69" r="2" fill="#FFFFFF" opacity=".7"/>
      <rect x="56" y="54" width="8" height="5" rx="1" fill="#FBF6EC"/><circle cx="20" cy="56" r="2.6" fill="#C9433A"/>
      <path d="M22 32l2 5l5 1l-5 1l-2 5l-2-5l-5-1l5-1zM104 98l1.4 3l3 1l-3 1l-1.4 3l-1.4-3l-3-1l3-1z" fill="#F2C94C"/>
      <path d="M80 96q2-6 6-2q4-4 6 2q-1 4-6 7q-5-3-6-7z" fill="#E77FA0"/></svg>`,
  karaoke: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="34" y="12" width="76" height="50" rx="4" fill="#3E3A36"/><rect x="38" y="16" width="68" height="42" rx="2" fill="#5B5A9E"/>
      <path d="M38 50l14-12l12 10l10-8l14 10l18-8v16H38z" fill="#7B7ACB"/>
      <rect x="46" y="40" width="52" height="6" rx="2" fill="#2F2C29" opacity=".55"/><path d="M50 43h30" stroke="#F2C94C" stroke-width="2.2" stroke-linecap="round"/><path d="M80 43h14" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M66 22v10l6-2V20z" stroke="#F4A9BF" stroke-width="1.6" fill="none"/><circle cx="64.6" cy="32" r="2" fill="#F4A9BF"/><circle cx="70.6" cy="30" r="2" fill="#F4A9BF"/>
      <path d="M72 62v8M64 70h16" stroke="#3E3A36" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 56l-14 38" stroke="#3E3A36" stroke-width="6" stroke-linecap="round"/>
      <circle cx="32" cy="50" r="9" fill="#C9CED4"/><path d="M25 46h14M24 50h16M25 54h14M28 43v14M32 41v18M36 43v14" stroke="#9EA6AE" stroke-width="1"/>
      <path d="M24 58l2 2M16 94q-6 6 8 6q30 0 40-6" stroke="#5B5550" stroke-width="1.4" fill="none"/>
      <circle cx="94" cy="88" r="12" fill="none" stroke="#D9A96E" stroke-width="4"/><g fill="#C9A24A"><circle cx="94" cy="76" r="2.4"/><circle cx="106" cy="88" r="2.4"/><circle cx="94" cy="100" r="2.4"/><circle cx="82" cy="88" r="2.4"/></g>
      <path d="M8 20l2 4l4 1l-4 1l-2 4l-2-4l-4-1l4-1z" fill="#F2C94C"/><path d="M14 36v8l5-1.6v-8" stroke="#E77FA0" stroke-width="1.6" fill="none"/><circle cx="12.6" cy="44" r="1.8" fill="#E77FA0"/></svg>`,
  xmasTree: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="46" ry="5" fill="#E6DAC4"/>
      <rect x="54" y="90" width="12" height="12" fill="#8B5A3C"/>
      <path d="M60 18L30 52h12L22 74h14L14 96h92L84 74h14L78 52h12z" fill="#4F8A5B"/>
      <path d="M60 18L46 44h28zM60 40L36 66h48zM60 62L28 90h64z" fill="#5E9E6A" opacity=".55"/>
      <path d="M40 50q20 8 40 0M30 72q30 12 60 0M22 94q38 10 76 0" stroke="#F2C94C" stroke-width="1.2" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>
      <path d="M40 50q20 8 40 0M30 72q30 12 60 0" stroke="#FBF1D2" stroke-width=".8" fill="none"/>
      <g><circle cx="52" cy="40" r="3" fill="#C9433A"/><circle cx="68" cy="46" r="3" fill="#7FB3D5"/><circle cx="44" cy="62" r="3.2" fill="#F2C94C"/><circle cx="76" cy="64" r="3.2" fill="#C9433A"/><circle cx="60" cy="58" r="3" fill="#E77FA0"/><circle cx="34" cy="84" r="3.4" fill="#7FB3D5"/><circle cx="56" cy="80" r="3.4" fill="#C9433A"/><circle cx="84" cy="86" r="3.4" fill="#F2C94C"/><circle cx="70" cy="80" r="3" fill="#FBF6EC"/></g>
      <path d="M60 6l3 7l7.6.6l-5.8 4.8l1.8 7.4L60 22l-6.6 3.8l1.8-7.4l-5.8-4.8l7.6-.6z" fill="#F2C94C"/>
      <rect x="24" y="92" width="18" height="12" rx="1.5" fill="#C9433A"/><path d="M33 92v12M24 98h18" stroke="#F2C94C" stroke-width="2"/>
      <rect x="78" y="94" width="20" height="10" rx="1.5" fill="#7FB3D5"/><path d="M88 94v10" stroke="#FBF6EC" stroke-width="2"/><path d="M84 92q4 4 4 2q0 2 4-2" stroke="#FBF6EC" stroke-width="1.6" fill="none"/></svg>`,
  sunset: `<svg viewBox="0 0 120 120">
      <rect x="6" y="16" width="108" height="86" rx="6" fill="#F7D9A8"/>
      <path d="M6 22q0-6 6-6h96q6 0 6 6v14H6z" fill="#E9A2A0"/><rect x="6" y="34" width="108" height="16" fill="#F2B98A"/>
      <circle cx="60" cy="68" r="20" fill="#F08A4C"/><circle cx="60" cy="68" r="14" fill="#F6A55A"/>
      <path d="M6 68h108v28q0 6-6 6H12q-6 0-6-6z" fill="#6F8FB0"/>
      <path d="M40 74h40M46 80h28M52 86h16M56 92h8" stroke="#F6A55A" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M14 82h12M90 88h16M96 78h10" stroke="#9AB4CC" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M90 64v-20l-10 18z" fill="#FBF6EC"/><path d="M92 46v18l8-2z" fill="#F2EEE7"/><path d="M80 66h22l-3 4H84z" fill="#5B5550"/>
      <path d="M24 30q3-3 6 0q3-3 6 0M42 40q2-2 4 0q2-2 4 0" stroke="#7A4E54" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M6 68h20l-4-6h-8z" fill="#7A6A6A" opacity=".55"/>
      <ellipse cx="60" cy="106" rx="48" ry="4" fill="#E6DAC4"/></svg>`,
  yarraBridge: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="52" ry="5" fill="#E6DAC4"/>
      <rect x="16" y="30" width="10" height="34" fill="#BFC8D2"/><rect x="28" y="20" width="12" height="44" fill="#A9B6C4"/><rect x="42" y="36" width="9" height="28" fill="#C9D2DB"/>
      <rect x="66" y="26" width="11" height="38" fill="#B3BFCB"/><path d="M84 64V12l6-6l6 6v52z" fill="#9EADBD"/><rect x="99" y="34" width="10" height="30" fill="#C2CCD6"/>
      <path d="M31 26h6M31 32h6M31 38h6M69 32h5M69 38h5M88 20h4M88 28h4M88 36h4" stroke="#E7EDF2" stroke-width="1.6"/>
      <path d="M4 74h112v24q0 6-6 6H10q-6 0-6-6z" fill="#7FA8C6"/>
      <path d="M4 62h112v8H4z" fill="#C9B79A"/><path d="M4 62h112" stroke="#B5A386" stroke-width="2"/>
      <path d="M4 70h112v8q-6 0-8 2q-10-12-22 0q-12-12-24 0h0q-12-12-24 0q-12-12-22 0q-4-2-12-2z" fill="#D9C8A8"/>
      <path d="M14 80q10-10 22 0M38 80q12-10 24 0M62 80q12-10 22 0M86 80q10-8 20 0" stroke="#B5A386" stroke-width="1.4" fill="none"/>
      <path d="M14 88q10 4 22 0M38 88q12 4 24 0M62 88q12 4 22 0M86 88q10 4 20 0" stroke="#A9C6DC" stroke-width="1.4" fill="none"/>
      <path d="M22 62V50M50 62V50M78 62V50M106 62V50" stroke="#3E3A36" stroke-width="1.6"/>
      <g fill="#F7E3A8"><circle cx="22" cy="48" r="2.4"/><circle cx="50" cy="48" r="2.4"/><circle cx="78" cy="48" r="2.4"/><circle cx="106" cy="48" r="2.4"/></g>
      <path d="M70 98h24l-3 3H74z" fill="#C9573C"/><path d="M74 96l-6 6M90 96l6 6" stroke="#8B5A3C" stroke-width="1.2"/><path d="M22 96h20" stroke="#A9C6DC" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  blockArcade: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#E6DAC4"/>
      <path d="M8 14L112 14L76 34L44 34z" fill="#CFE2EA"/>
      <path d="M12.3 18.4Q60 11.1 107.7 18.4" stroke="#6B5A4A" stroke-width="1.5" fill="none"/>
      <path d="M23.1 24.4Q60 18.9 96.9 24.4" stroke="#6B5A4A" stroke-width="1.3" fill="none"/>
      <path d="M33.9 30.4Q60 26.7 86.1 30.4" stroke="#6B5A4A" stroke-width="1" fill="none"/>
      <path d="M60 14V34" stroke="#6B5A4A" stroke-width="1"/>
      <path d="M8 14L44 34L44 74L8 100z" fill="#EFE2C8"/>
      <path d="M112 14L76 34L76 74L112 100z" fill="#EFE2C8"/>
      <path d="M8 32L44 40" stroke="#5B3A29" stroke-width="2.2"/>
      <path d="M112 32L76 40" stroke="#5B3A29" stroke-width="2.2"/>
      <path d="M10.2 34.3L21 35.8L21 39.3L10.2 37.8z" fill="#5B3A29"/>
      <path d="M10.2 92.7L10.2 41.3Q15.6 37.5 21 42.8L21 86.4z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1.4"/>
      <path d="M15.6 40L15.6 89.6" stroke="#5B3A29" stroke-width="1"/>
      <circle cx="12.9" cy="86.7" r="2" fill="#E77FA0"/><circle cx="18.3" cy="87.2" r="1.8" fill="#9FC3B1"/>
      <path d="M23.8 36.2L31.8 37.3L31.8 40.8L23.8 39.7z" fill="#7A4E34"/>
      <path d="M23.8 84.8L23.8 43.2Q27.8 39.2 31.8 44.3L31.8 80.1z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1.1"/>
      <path d="M27.8 41.8L27.8 82.5" stroke="#5B3A29" stroke-width="0.8"/>
      <path d="M33.9 37.6L39.7 38.4L39.7 41.9L33.9 41.1z" fill="#5B3A29"/>
      <path d="M33.9 78.9L33.9 44.6Q36.8 40.5 39.7 45.4L39.7 75.5z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1"/>
      <path d="M36.8 43L36.8 77.2" stroke="#5B3A29" stroke-width="0.6"/>
      <path d="M109.8 34.3L99 35.8L99 39.3L109.8 37.8z" fill="#5B3A29"/>
      <path d="M109.8 92.7L109.8 41.3Q104.4 37.5 99 42.8L99 86.4z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1.4"/>
      <path d="M104.4 40L104.4 89.6" stroke="#5B3A29" stroke-width="1"/>
      <circle cx="107.1" cy="86.7" r="2" fill="#E77FA0"/><circle cx="101.7" cy="87.2" r="1.8" fill="#9FC3B1"/>
      <path d="M96.2 36.2L88.2 37.3L88.2 40.8L96.2 39.7z" fill="#7A4E34"/>
      <path d="M96.2 84.8L96.2 43.2Q92.2 39.2 88.2 44.3L88.2 80.1z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1.1"/>
      <path d="M92.2 41.8L92.2 82.4" stroke="#5B3A29" stroke-width="0.8"/>
      <path d="M86.1 37.6L80.3 38.4L80.3 41.9L86.1 41.1z" fill="#5B3A29"/>
      <path d="M86.1 78.9L86.1 44.6Q83.2 40.5 80.3 45.4L80.3 75.5z" fill="#F6E8C4" stroke="#5B3A29" stroke-width="1"/>
      <path d="M83.2 43L83.2 77.2" stroke="#5B3A29" stroke-width="0.6"/>
      <rect x="44" y="34" width="32" height="40" fill="#FBF1D2"/>
      <path d="M46 74V48Q60 34 74 48V74" fill="#F4E7C8" stroke="#8B6B4E" stroke-width="1.2"/>
      <path d="M50 74V54Q60 44 70 54V74" fill="#EFE2C8"/><path d="M60 46V74" stroke="#C9B79A" stroke-width=".8"/>
      <path d="M52 40h16" stroke="#C9A24A" stroke-width="1.4"/><circle cx="60" cy="38" r="2.2" fill="#C9A24A"/>
      <circle cx="56" cy="70" r="1.6" fill="#7A6A6A"/><path d="M56 71.6v2.4" stroke="#7A6A6A" stroke-width="1.6"/><circle cx="63" cy="69.5" r="1.4" fill="#C9573C"/><path d="M63 71v3" stroke="#C9573C" stroke-width="1.4"/>
      <path d="M8 100L112 100L76 74L44 74z" fill="#EFE6D6"/>
      <path d="M24.6 100L49.1 74" stroke="#B8543C" stroke-width="2.2"/>
      <path d="M95.4 100L70.9 74" stroke="#B8543C" stroke-width="2.2"/>
      <path d="M60 100L81 96.9L60 93.7L39 96.9z" fill="#B8543C"/>
      <path d="M60 98.4L68.4 96.9L60 95.3L51.6 96.9z" fill="#F2C94C"/>
      <path d="M39.2 100L42.5 96.9L42.7 93.7L39.3 96.9z" fill="#C9A57A"/>
      <path d="M80.8 100L77.5 96.9L77.3 93.7L80.7 96.9z" fill="#C9A57A"/>
      <path d="M8 93.7L103.3 93.7" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 93.7L77.4 90.9L60 88.2L42.6 90.9z" fill="#3E3A36"/>
      <path d="M60 92.3L66.9 90.9L60 89.6L53.1 90.9z" fill="#EFE6D6"/>
      <path d="M42.7 93.7L45.8 90.9L45.7 88.2L42.6 90.9z" fill="#C9A57A"/>
      <path d="M77.3 93.7L74.2 90.9L74.3 88.2L77.4 90.9z" fill="#C9A57A"/>
      <path d="M16.7 88.2L95.6 88.2" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 88.2L74.3 85.8L60 83.5L45.7 85.8z" fill="#B8543C"/>
      <path d="M60 87L65.7 85.8L60 84.7L54.3 85.8z" fill="#F2C94C"/>
      <path d="M45.7 88.2L48.6 85.8L48.3 83.5L45.4 85.8z" fill="#C9A57A"/>
      <path d="M74.3 88.2L71.4 85.8L71.7 83.5L74.6 85.8z" fill="#C9A57A"/>
      <path d="M24.4 83.5L89.1 83.5" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 83.5L71.7 81.6L60 79.7L48.3 81.6z" fill="#3E3A36"/>
      <path d="M60 82.5L64.7 81.6L60 80.6L55.3 81.6z" fill="#EFE6D6"/>
      <path d="M48.3 83.5L51 81.6L50.5 79.7L47.8 81.6z" fill="#C9A57A"/>
      <path d="M71.7 83.5L69 81.6L69.5 79.7L72.2 81.6z" fill="#C9A57A"/>
      <path d="M30.9 79.7L83.8 79.7" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 79.7L69.6 78.2L60 76.7L50.4 78.2z" fill="#B8543C"/>
      <path d="M60 78.9L63.8 78.2L60 77.5L56.2 78.2z" fill="#F2C94C"/>
      <path d="M50.5 79.7L52.9 78.2L52.1 76.7L49.7 78.2z" fill="#C9A57A"/>
      <path d="M69.5 79.7L67.1 78.2L67.9 76.7L70.3 78.2z" fill="#C9A57A"/>
      <path d="M36.2 76.7L79.8 76.7" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 76.7L68.1 75.8L60 74.8L51.9 75.8z" fill="#3E3A36"/>
      <path d="M60 76.2L63.2 75.8L60 75.3L56.8 75.8z" fill="#EFE6D6"/>
      <path d="M52.1 76.7L54.2 75.8L53.2 74.8L51 75.8z" fill="#C9A57A"/>
      <path d="M67.9 76.7L65.8 75.8L66.8 74.8L69 75.8z" fill="#C9A57A"/>
      <path d="M40.2 74.8L77.1 74.8" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M60 74.8L67.3 74.4L60 74L52.7 74.4z" fill="#B8543C"/>
      <path d="M60 74.6L62.9 74.4L60 74.2L57.1 74.4z" fill="#F2C94C"/>
      <path d="M53.2 74.8L55 74.4L53.6 74L51.8 74.4z" fill="#C9A57A"/>
      <path d="M66.8 74.8L65 74.4L66.4 74L68.2 74.4z" fill="#C9A57A"/>
      <path d="M42.9 74L76 74" stroke="#D9C8A8" stroke-width=".6"/>
      <path d="M28 14V26.8" stroke="#5B5550" stroke-width=".8"/><circle cx="28" cy="30" r="3.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M92 14V26.8" stroke="#5B5550" stroke-width=".8"/><circle cx="92" cy="30" r="3.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M48 22V35.8" stroke="#5B5550" stroke-width=".8"/><circle cx="48" cy="38" r="2.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M72 22V35.8" stroke="#5B5550" stroke-width=".8"/><circle cx="72" cy="38" r="2.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M3 102V8h114v94zM11 100V30Q11 12 60 12Q109 12 109 30V100z" fill="#E3CFAE" fill-rule="evenodd"/>
      <path d="M11 100V30Q11 12 60 12Q109 12 109 30V100" fill="none" stroke="#8B6B4E" stroke-width="1.6"/>
      <path d="M3 8h114" stroke="#B88A5E" stroke-width="3"/><path d="M48 8l12-6l12 6" fill="#E3CFAE" stroke="#B88A5E" stroke-width="1.4"/>
      <path d="M5 40h4M5 60h4M5 80h4M111 40h4M111 60h4M111 80h4" stroke="#C9B08A" stroke-width="1.4"/>
      <rect x="3" y="100" width="114" height="3" fill="#B88A5E"/></svg>`,
  royalArcade: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#E6DAC4"/>
      <path d="M8 14L112 14L80 30L40 30z" fill="#D6E6EE"/>
      <path d="M11.8 17.9Q60 10.6 108.2 17.9" stroke="#6B5A4A" stroke-width="1.5" fill="none"/>
      <path d="M21.4 22.7Q60 17.2 98.6 22.7" stroke="#6B5A4A" stroke-width="1.3" fill="none"/>
      <path d="M31 27.5Q60 23.8 89 27.5" stroke="#6B5A4A" stroke-width="1" fill="none"/>
      <path d="M60 14V30" stroke="#6B5A4A" stroke-width="1"/>
      <path d="M8 14L40 30L40 76L8 100z" fill="#F5F0E6"/>
      <path d="M112 14L80 30L80 76L112 100z" fill="#F5F0E6"/>
      <path d="M8 32L40 36" stroke="#3E5A48" stroke-width="2.2"/>
      <path d="M112 32L80 36" stroke="#3E5A48" stroke-width="2.2"/>
      <path d="M9.9 34.1L19.5 34.4L19.5 37.9L9.9 37.6z" fill="#3E5A48"/>
      <path d="M9.9 92.9L9.9 41.1Q14.7 36.7 19.5 41.4L19.5 87.2z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1.4"/>
      <path d="M14.7 39.2L14.7 90" stroke="#3E5A48" stroke-width="1"/>
      <circle cx="12.3" cy="86.9" r="2" fill="#E77FA0"/><circle cx="17.1" cy="87.4" r="1.8" fill="#9FC3B1"/>
      <path d="M22.1 34.4L29.1 34.7L29.1 38.2L22.1 37.9z" fill="#B23A3F"/>
      <path d="M22.1 85.6L22.1 41.4Q25.6 37 29.1 41.7L29.1 81.5z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1.1"/>
      <path d="M25.6 39.5L25.6 83.5" stroke="#3E5A48" stroke-width="0.8"/>
      <path d="M31 34.7L36.2 34.9L36.2 38.4L31 38.2z" fill="#3E5A48"/>
      <path d="M31 80.3L31 41.7Q33.6 37.3 36.2 41.9L36.2 77.3z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1"/>
      <path d="M33.6 39.8L33.6 78.8" stroke="#3E5A48" stroke-width="0.6"/>
      <path d="M110.1 34.1L100.5 34.4L100.5 37.9L110.1 37.6z" fill="#3E5A48"/>
      <path d="M110.1 92.9L110.1 41.1Q105.3 36.7 100.5 41.4L100.5 87.2z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1.4"/>
      <path d="M105.3 39.2L105.3 90" stroke="#3E5A48" stroke-width="1"/>
      <circle cx="107.7" cy="86.9" r="2" fill="#E77FA0"/><circle cx="102.9" cy="87.4" r="1.8" fill="#9FC3B1"/>
      <path d="M97.9 34.4L90.9 34.7L90.9 38.2L97.9 37.9z" fill="#B23A3F"/>
      <path d="M97.9 85.6L97.9 41.4Q94.4 37 90.9 41.7L90.9 81.5z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1.1"/>
      <path d="M94.4 39.5L94.4 83.6" stroke="#3E5A48" stroke-width="0.8"/>
      <path d="M89 34.7L83.8 34.9L83.8 38.4L89 38.2z" fill="#3E5A48"/>
      <path d="M89 80.3L89 41.7Q86.4 37.3 83.8 41.9L83.8 77.3z" fill="#F6E8C4" stroke="#3E5A48" stroke-width="1"/>
      <path d="M86.4 39.8L86.4 78.8" stroke="#3E5A48" stroke-width="0.6"/>
      <rect x="40" y="30" width="40" height="46" fill="#F3EEE4"/>
      <path d="M42 76V56Q60 46 78 56V76" fill="#EAE2D2"/>
      <rect x="54" y="30" width="12" height="4" rx="1" fill="#C9A24A"/><path d="M57 34q3 4 6 0z" fill="#C9A24A"/>
      <circle cx="60" cy="42" r="7.4" fill="#FBF6EC" stroke="#3E3A36" stroke-width="1.4"/>
      <path d="M60 36.2v1.4M60 46.4v1.4M54.2 42h1.4M64.4 42h1.4" stroke="#3E3A36" stroke-width="1"/><path d="M60 42V38.6M60 42l2.4 1.4" stroke="#3E3A36" stroke-width="1.1" stroke-linecap="round"/>
      <rect x="44" y="64" width="9" height="4" fill="#B5A386"/><rect x="67" y="64" width="9" height="4" fill="#B5A386"/>
      <path d="M45 64l1-14h7l1 14z" fill="#B23A3F"/><circle cx="49.5" cy="46" r="3.6" fill="#F1C9A6"/><path d="M46.5 47q3 5 6 0" fill="#C9A24A"/><path d="M46 43.4q3.5-3.6 7 0" fill="#7A4E34"/>
      <path d="M53.5 52l3-8" stroke="#8B5A3C" stroke-width="2" stroke-linecap="round"/><circle cx="57" cy="43" r="2" fill="#8B5A3C"/>
      <path d="M66 64l1-14h7l1 14z" fill="#3F6FA0"/><circle cx="70.5" cy="46" r="3.6" fill="#F1C9A6"/><path d="M67.5 47q3 5 6 0" fill="#7A4E34"/><path d="M67 43.4q3.5-3.6 7 0" fill="#C9A24A"/>
      <path d="M66.5 52l-3-10" stroke="#8B6B4E" stroke-width="1.4" stroke-linecap="round"/><path d="M62.5 41l1-3l1.6 2.6z" fill="#9EA6AE"/><ellipse cx="74.5" cy="56" rx="2.6" ry="4" fill="#C9A24A"/>
      <path d="M8 100L112 100L80 76L40 76z" fill="#EFE6D6"/>
      <path d="M8 100L21 100L27.4 93.6L16.5 93.6z" fill="#4A4642"/>
      <path d="M34 100L47 100L49.1 93.6L38.3 93.6z" fill="#4A4642"/>
      <path d="M60 100L73 100L70.9 93.6L60 93.6z" fill="#4A4642"/>
      <path d="M86 100L99 100L92.6 93.6L81.7 93.6z" fill="#4A4642"/>
      <path d="M27.4 93.6L38.3 93.6L42 88L33 88z" fill="#4A4642"/>
      <path d="M49.1 93.6L60 93.6L60 88L51 88z" fill="#4A4642"/>
      <path d="M70.9 93.6L81.7 93.6L78 88L69 88z" fill="#4A4642"/>
      <path d="M92.6 93.6L103.5 93.6L96.1 88L87 88z" fill="#4A4642"/>
      <path d="M23.9 88L33 88L37.6 83.4L30.2 83.4z" fill="#4A4642"/>
      <path d="M42 88L51 88L52.5 83.4L45.1 83.4z" fill="#4A4642"/>
      <path d="M60 88L69 88L67.5 83.4L60 83.4z" fill="#4A4642"/>
      <path d="M78 88L87 88L82.4 83.4L74.9 83.4z" fill="#4A4642"/>
      <path d="M37.6 83.4L45.1 83.4L47.5 79.7L41.3 79.7z" fill="#4A4642"/>
      <path d="M52.5 83.4L60 83.4L60 79.7L53.8 79.7z" fill="#4A4642"/>
      <path d="M67.5 83.4L74.9 83.4L72.5 79.7L66.2 79.7z" fill="#4A4642"/>
      <path d="M82.4 83.4L89.8 83.4L84.9 79.7L78.7 79.7z" fill="#4A4642"/>
      <path d="M35.1 79.7L41.3 79.7L43.9 77.1L38.5 77.1z" fill="#4A4642"/>
      <path d="M47.5 79.7L53.8 79.7L54.6 77.1L49.2 77.1z" fill="#4A4642"/>
      <path d="M60 79.7L66.2 79.7L65.4 77.1L60 77.1z" fill="#4A4642"/>
      <path d="M72.5 79.7L78.7 79.7L76.1 77.1L70.8 77.1z" fill="#4A4642"/>
      <path d="M43.9 77.1L49.2 77.1L50 76L45 76z" fill="#4A4642"/>
      <path d="M54.6 77.1L60 77.1L60 76L55 76z" fill="#4A4642"/>
      <path d="M65.4 77.1L70.8 77.1L70 76L65 76z" fill="#4A4642"/>
      <path d="M76.1 77.1L81.5 77.1L80 76L75 76z" fill="#4A4642"/>
      <path d="M28 14V26.8" stroke="#5B5550" stroke-width=".8"/><circle cx="28" cy="30" r="3.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M92 14V26.8" stroke="#5B5550" stroke-width=".8"/><circle cx="92" cy="30" r="3.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M48 22V35.8" stroke="#5B5550" stroke-width=".8"/><circle cx="48" cy="38" r="2.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M72 22V35.8" stroke="#5B5550" stroke-width=".8"/><circle cx="72" cy="38" r="2.2" fill="#F7E3A8" stroke="#C9A24A" stroke-width=".8"/>
      <path d="M3 102V6h114v96zM11 100V30Q11 12 60 12Q109 12 109 30V100z" fill="#F3EEE4" fill-rule="evenodd"/>
      <path d="M11 100V30Q11 12 60 12Q109 12 109 30V100" fill="none" stroke="#3E5A48" stroke-width="1.6"/>
      <rect x="34" y="3" width="52" height="7" rx="1.5" fill="#3E5A48"/><path d="M40 6.5h3M45 6.5h4M51 6.5h2M55 6.5h4M64 6.5h3M69 6.5h4M75 6.5h2M79 6.5h3" stroke="#F2C94C" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M5 40h4M5 60h4M5 80h4M111 40h4M111 60h4M111 80h4" stroke="#D9D2C4" stroke-width="1.4"/>
      <rect x="3" y="100" width="114" height="3" fill="#3E5A48"/></svg>`,
  shrine: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#DDE9C6"/>
      <path d="M12 96V80" stroke="#8B6B4E" stroke-width="2.4"/><circle cx="12" cy="72" r="9" fill="#9CC088"/><circle cx="14" cy="66" r="6" fill="#A9C994"/>
      <path d="M108 96V80" stroke="#8B6B4E" stroke-width="2.4"/><circle cx="108" cy="72" r="9" fill="#9CC088"/><circle cx="106" cy="66" r="6" fill="#A9C994"/>
      <rect x="24" y="40" width="72" height="6" fill="#CDC3B2"/>
      <path d="M24 46h72" stroke="#B9AE9A" stroke-width=".8"/>
      <rect x="29" y="34" width="62" height="6" fill="#D8CFBF"/>
      <path d="M29 40h62" stroke="#B9AE9A" stroke-width=".8"/>
      <rect x="34" y="28" width="52" height="6" fill="#CDC3B2"/>
      <path d="M34 34h52" stroke="#B9AE9A" stroke-width=".8"/>
      <rect x="39" y="22" width="42" height="6" fill="#D8CFBF"/>
      <path d="M39 28h42" stroke="#B9AE9A" stroke-width=".8"/>
      <rect x="44" y="17" width="32" height="5" fill="#CDC3B2"/>
      <path d="M44 22h32" stroke="#B9AE9A" stroke-width=".8"/>
      <rect x="49" y="15" width="22" height="2.5" fill="#BFB39E"/><path d="M52 15V9M56 15V9M60 15V9M64 15V9M68 15V9" stroke="#E6DFD2" stroke-width="1.6"/><rect x="50" y="7" width="20" height="2.4" fill="#BFB39E"/><path d="M53 7l7-3l7 3z" fill="#CDC3B2"/>
      <rect x="18" y="50" width="84" height="38" fill="#D8CFBF"/><rect x="18" y="50" width="14" height="38" fill="#CDC3B2"/><rect x="88" y="50" width="14" height="38" fill="#CDC3B2"/>
      <path d="M22 58h6M22 66h6M22 74h6M92 58h6M92 66h6M92 74h6" stroke="#BFB39E" stroke-width="1"/>
      <path d="M30 54L60 38L90 54z" fill="#E3DBCC"/><path d="M38 52L60 41L82 52z" fill="#D2C8B6"/><rect x="30" y="54" width="60" height="5" fill="#CDC3B2"/><path d="M30 56.5h60" stroke="#E6DFD2" stroke-width=".8"/>
      <circle cx="60" cy="48" r="2.2" fill="#C9A24A" opacity=".8"/>
      <rect x="34" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M33 60.4q1.2-1.6 2.4 0M36 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="41.4" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M40.4 60.4q1.2-1.6 2.4 0M43.4 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="48.8" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M47.8 60.4q1.2-1.6 2.4 0M50.8 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="56.2" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M55.2 60.4q1.2-1.6 2.4 0M58.2 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="63.6" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M62.6 60.4q1.2-1.6 2.4 0M65.6 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="71" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M70 60.4q1.2-1.6 2.4 0M73 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="78.4" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M77.4 60.4q1.2-1.6 2.4 0M80.4 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="85.8" y="60" width="3.4" height="24" fill="#F2EDE3"/><path d="M84.8 60.4q1.2-1.6 2.4 0M87.8 60.4q1.2-1.6 2.4 0" stroke="#BFB39E" stroke-width=".7" fill="none"/>
      <rect x="34" y="62" width="53" height="22" fill="#8C8273" opacity=".35"/>
      <rect x="30" y="84" width="60" height="4" fill="#CDC3B2"/>
      <rect x="28" y="88" width="64" height="2.6" fill="#E3DBCC"/>
      <rect x="23.5" y="90.6" width="73" height="2.6" fill="#D8CFBF"/>
      <rect x="19" y="93.2" width="82" height="2.6" fill="#E3DBCC"/>
      <rect x="14.5" y="95.8" width="91" height="2.6" fill="#D8CFBF"/>
      <rect x="10" y="98.4" width="100" height="2.6" fill="#E3DBCC"/>
      <rect x="10" y="98" width="10" height="3" rx="1" fill="#9EA6AE"/><path d="M15 98q-4-4 0-9q1 3 3 4q1 3-3 5z" fill="#F08A4C"/><path d="M15 98q-1.6-2 0-4q1.6 2 0 4z" fill="#F2C94C"/>
      <path d="M106 100V62" stroke="#9EA6AE" stroke-width="1.2"/><path d="M106 62h11v7h-11z" fill="#3F5A8A"/><circle cx="109" cy="64.6" r="1" fill="#FBF6EC"/><circle cx="114" cy="66" r=".7" fill="#FBF6EC"/></svg>`,
  ianPotter: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#E6DAC4"/>
      <path d="M4 100L10 88H112L116 100z" fill="#D9A06A"/><path d="M14 92h12M34 95h14M60 91h12M84 96h14" stroke="#C78A52" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M8 88V34L36 26V88z" fill="#C9DEE6"/><path d="M8 34L36 26" stroke="#7E8C86" stroke-width="1.6"/>
      <path d="M8 48L36 38M8 62L36 52M8 76L36 66M15 32V88M22 30V88M29 28V88" stroke="#8FA3AE" stroke-width="1"/><path d="M8 60L22 30M14 88L36 40" stroke="#7E8C86" stroke-width="1.2"/>
      <path d="M36 30L43.6 30L51.2 44.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M43.6 30L51.2 30L51.2 44.5z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 30L51.2 44.5L36 44.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 44.5L51.2 44.5L36 59z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 44.5L51.2 51.8L36 59z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 51.8L51.2 59L36 59z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 59L43.6 59L51.2 73.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M43.6 59L51.2 59L51.2 73.5z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 59L43.6 66.2L36 73.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M43.6 66.2L51.2 73.5L36 73.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 73.5L51.2 73.5L36 88z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 73.5L51.2 88L36 88z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 30L66.4 30L51.2 44.5z" fill="#CDBA98" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 30L66.4 44.5L51.2 44.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 44.5L66.4 44.5L66.4 59z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 44.5L58.8 51.8L51.2 59z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M58.8 51.8L66.4 59L51.2 59z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 59L66.4 59L51.2 73.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 59L66.4 66.2L51.2 73.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 66.2L66.4 73.5L51.2 73.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 73.5L58.8 73.5L66.4 88z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M58.8 73.5L66.4 73.5L66.4 88z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M51.2 73.5L66.4 88L51.2 88z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 30L74 30L81.6 44.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M74 30L81.6 30L81.6 44.5z" fill="#CDBA98" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 30L74 37.2L66.4 44.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M74 37.2L81.6 44.5L66.4 44.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 44.5L81.6 44.5L66.4 59z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 44.5L81.6 51.8L66.4 59z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 51.8L81.6 59L66.4 59z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 59L81.6 59L81.6 73.5z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 59L81.6 73.5L66.4 73.5z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M66.4 73.5L81.6 73.5L66.4 88z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 73.5L81.6 80.8L66.4 88z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 80.8L81.6 88L66.4 88z" fill="#AEB6BE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 30L89.2 30L81.6 44.5z" fill="#AEB6BE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M89.2 30L96.8 30L81.6 44.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 30L96.8 37.2L81.6 44.5z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 37.2L96.8 44.5L81.6 44.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 44.5L96.8 44.5L96.8 59z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 44.5L96.8 59L81.6 59z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 59L96.8 59L81.6 73.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 59L96.8 66.2L81.6 73.5z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 66.2L96.8 73.5L81.6 73.5z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 73.5L96.8 73.5L96.8 88z" fill="#D9BE94" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M81.6 73.5L96.8 88L81.6 88z" fill="#B9B3A6" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 30L104.4 30L112 44.5z" fill="#CDBA98" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M104.4 30L112 30L112 44.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 30L112 44.5L96.8 44.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 44.5L112 44.5L96.8 59z" fill="#AEB6BE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M112 44.5L112 51.8L96.8 59z" fill="#CDBA98" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M112 51.8L112 59L96.8 59z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 59L112 59L112 73.5z" fill="#EADBC2" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 59L112 73.5L96.8 73.5z" fill="#E3CFAE" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M96.8 73.5L112 73.5L96.8 88z" fill="#C9CED4" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M112 73.5L112 88L96.8 88z" fill="#CDBA98" stroke="#F6EEDD" stroke-width=".7"/>
      <path d="M36 30H112V88H36z" fill="none" stroke="#8B7A66" stroke-width="1.2"/>
      <rect x="62" y="72" width="22" height="16" fill="#5B5550"/><path d="M73 72v16" stroke="#8B8580" stroke-width="1"/>
      <rect x="44" y="36" width="34" height="6" rx="1" fill="#3E3A36"/><path d="M47 39h5M54 39h9M65 39h10" stroke="#FBF6EC" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M92 100l4-22M108 100l-4-22M100 80v20" stroke="#8B5A3C" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="88" y="58" width="24" height="22" rx="1" fill="#7A4E34"/><rect x="90" y="60" width="20" height="18" fill="#3E2A20"/>
      <circle cx="107" cy="69" r=".7" fill="#E8B977"/><circle cx="106.7" cy="70.9" r=".7" fill="#E8B977"/><circle cx="105.8" cy="72.5" r=".7" fill="#E8B977"/><circle cx="104.4" cy="73.9" r=".7" fill="#E8B977"/><circle cx="102.6" cy="74.9" r=".7" fill="#E8B977"/><circle cx="100.5" cy="75.3" r=".7" fill="#E8B977"/><circle cx="98.4" cy="75.1" r=".7" fill="#E8B977"/><circle cx="96.5" cy="74.5" r=".7" fill="#E8B977"/><circle cx="94.9" cy="73.3" r=".7" fill="#E8B977"/><circle cx="93.7" cy="71.7" r=".7" fill="#E8B977"/><circle cx="93.1" cy="69.9" r=".7" fill="#E8B977"/><circle cx="93.1" cy="68.1" r=".7" fill="#E8B977"/><circle cx="93.7" cy="66.3" r=".7" fill="#E8B977"/><circle cx="94.9" cy="64.7" r=".7" fill="#E8B977"/><circle cx="96.5" cy="63.5" r=".7" fill="#E8B977"/><circle cx="98.4" cy="62.9" r=".7" fill="#E8B977"/><circle cx="100.5" cy="62.7" r=".7" fill="#E8B977"/><circle cx="102.6" cy="63.1" r=".7" fill="#E8B977"/><circle cx="104.4" cy="64.1" r=".7" fill="#E8B977"/><circle cx="105.8" cy="65.5" r=".7" fill="#E8B977"/><circle cx="106.7" cy="67.1" r=".7" fill="#E8B977"/><circle cx="104.6" cy="69" r=".7" fill="#C9573C"/><circle cx="104.1" cy="70.9" r=".7" fill="#C9573C"/><circle cx="102.6" cy="72.4" r=".7" fill="#C9573C"/><circle cx="100.6" cy="73.1" r=".7" fill="#C9573C"/><circle cx="98.4" cy="72.9" r=".7" fill="#C9573C"/><circle cx="96.6" cy="71.7" r=".7" fill="#C9573C"/><circle cx="95.5" cy="70" r=".7" fill="#C9573C"/><circle cx="95.5" cy="68" r=".7" fill="#C9573C"/><circle cx="96.6" cy="66.3" r=".7" fill="#C9573C"/><circle cx="98.4" cy="65.1" r=".7" fill="#C9573C"/><circle cx="100.6" cy="64.9" r=".7" fill="#C9573C"/><circle cx="102.6" cy="65.6" r=".7" fill="#C9573C"/><circle cx="104.1" cy="67.1" r=".7" fill="#C9573C"/><circle cx="102.2" cy="69" r=".7" fill="#FBF6EC"/><circle cx="101.1" cy="70.7" r=".7" fill="#FBF6EC"/><circle cx="98.9" cy="70.7" r=".7" fill="#FBF6EC"/><circle cx="97.8" cy="69" r=".7" fill="#FBF6EC"/><circle cx="98.9" cy="67.3" r=".7" fill="#FBF6EC"/><circle cx="101.1" cy="67.3" r=".7" fill="#FBF6EC"/><circle cx="100" cy="69" r="1.1" fill="#F2C94C"/></svg>`,
  southbankPromenade: `<svg viewBox="0 0 120 120">
      <rect x="44" y="6" width="22" height="58" rx="3" fill="#F2EEE7"/>
      <path d="M45 10h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 14h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 18h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 22h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 26h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 30h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 34h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 38h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 42h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 46h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 50h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 54h20" stroke="#C9CED4" stroke-width="1.1"/><path d="M45 58h20" stroke="#C9CED4" stroke-width="1.1"/>
      <path d="M72 4L68 52M72 4L76 52M69 20h6M68.6 32h7M68.2 44h7.6M69 20l6.4 12M75 20l-6.4 12M69 32l6.8 12M75 32l-6.8 12" stroke="#B9BEC4" stroke-width=".9" fill="none"/>
      <rect x="90" y="6" width="24" height="56" fill="#E2B9A0"/>
      <path d="M92 10h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 14h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 18h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 22h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 26h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 30h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 34h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 38h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 42h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 46h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 50h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 54h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/><path d="M92 58h20" stroke="#C99A80" stroke-width="1" stroke-dasharray="2 1.4"/>
      <rect x="10" y="40" width="98" height="38" fill="#6E6A66"/>
      <path d="M10 40L23 28L36 40z" fill="#9B8E82"/><path d="M23 28v-6" stroke="#5B5550" stroke-width=".8"/><path d="M23 22l4 1.5l-4 1.5z" fill="#7FB3D5"/>
      <rect x="12" y="41" width="22" height="3" fill="#5B5550"/><path d="M15 42.5h16" stroke="#9FC3E6" stroke-width="1" stroke-dasharray="2 1"/>
      <rect x="13" y="47" width="3.6" height="16" fill="#9FBFC6"/>
      <rect x="18" y="47" width="3.6" height="16" fill="#9FBFC6"/>
      <rect x="23" y="47" width="3.6" height="16" fill="#9FBFC6"/>
      <rect x="28" y="47" width="3.6" height="16" fill="#9FBFC6"/>
      <rect x="33" y="47" width="3.6" height="16" fill="#9FBFC6"/>
      <rect x="40" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M42.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="46" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M48.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="52" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M54.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="58" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M60.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="64" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M66.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="70" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M72.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <rect x="76" y="47" width="4.4" height="9" fill="#A9C6CC"/><path d="M78.2 47v9" stroke="#6E6A66" stroke-width=".6"/>
      <path d="M36 44h48" stroke="#8B8580" stroke-width="1.4"/>
      <rect x="82" y="32" width="26" height="46" fill="#625E5A"/><rect x="85" y="34" width="20" height="4" rx="1" fill="#4E4A47"/><path d="M87 36h16" stroke="#9FC3E6" stroke-width="1.3" stroke-dasharray="2.4 .9"/>
      <rect x="85" y="41" width="9" height="13" fill="#A9C6CC"/><rect x="96" y="41" width="9" height="13" fill="#A9C6CC"/><path d="M89.5 41v13M100.5 41v13M85 47.5h20" stroke="#6E6A66" stroke-width=".6"/>
      <path d="M84 58h22l-8 8v12h-6V66z" fill="#56524F"/><path d="M86 58L95 67L104 58" fill="#8FB3A6" opacity=".7"/>
      <path d="M40 50v-10" stroke="#5B5550" stroke-width=".6"/><path d="M40 40h3v7h-3z" fill="#B23A3F"/>
      <path d="M52 50v-10" stroke="#5B5550" stroke-width=".6"/><path d="M52 40h3v7h-3z" fill="#3F6FA0"/>
      <path d="M64 50v-10" stroke="#5B5550" stroke-width=".6"/><path d="M64 40h3v7h-3z" fill="#B23A3F"/>
      <path d="M76 50v-10" stroke="#5B5550" stroke-width=".6"/><path d="M76 40h3v7h-3z" fill="#5E8A62"/>
      <path d="M16 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M24 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M32 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M40 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M48 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M56 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M64 74q4-5 8 0z" fill="#D9573F"/>
      <path d="M72 74q4-5 8 0z" fill="#D9573F"/>
      <circle cx="18" cy="62" r="9" fill="#7FAE6A"/><circle cx="16" cy="59" r="5" fill="#94C07C"/>
      <path d="M18 69v11" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="30" cy="66" r="7" fill="#7FAE6A"/><circle cx="28" cy="63" r="3.9" fill="#94C07C"/>
      <path d="M30 71v9" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="46" cy="62" r="9" fill="#7FAE6A"/><circle cx="44" cy="59" r="5" fill="#94C07C"/>
      <path d="M46 69v11" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="60" cy="64" r="8" fill="#7FAE6A"/><circle cx="58" cy="61" r="4.4" fill="#94C07C"/>
      <path d="M60 70v10" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="72" cy="60" r="9" fill="#7FAE6A"/><circle cx="70" cy="57" r="5" fill="#94C07C"/>
      <path d="M72 67v13" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="106" cy="60" r="10" fill="#7FAE6A"/><circle cx="104" cy="57" r="5.5" fill="#94C07C"/>
      <path d="M106 68v12" stroke="#6B5A4A" stroke-width="1.6"/>
      <circle cx="114" cy="66" r="6" fill="#7FAE6A"/><circle cx="112" cy="63" r="3.3" fill="#94C07C"/>
      <path d="M114 70v10" stroke="#6B5A4A" stroke-width="1.6"/>
      <rect x="4" y="78" width="112" height="3" fill="#D8CFBF"/>
      <circle cx="5.2" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="9.9" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="15.9" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="19.7" cy="76.4" r="1.1" fill="#C9573C"/>
      <circle cx="27.2" cy="76.4" r="1.1" fill="#FBF6EC"/>
      <circle cx="30.3" cy="76.4" r="1.1" fill="#3F6FA0"/>
      <circle cx="35.1" cy="76.4" r="1.1" fill="#E77FA0"/>
      <circle cx="40.9" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="45.9" cy="76.4" r="1.1" fill="#E77FA0"/>
      <circle cx="52.1" cy="76.4" r="1.1" fill="#3F6FA0"/>
      <circle cx="56.4" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="60.7" cy="76.4" r="1.1" fill="#C9573C"/>
      <circle cx="66.5" cy="76.4" r="1.1" fill="#C9573C"/>
      <circle cx="70" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="74.6" cy="76.4" r="1.1" fill="#C9573C"/>
      <circle cx="82" cy="76.4" r="1.1" fill="#F2C94C"/>
      <circle cx="85.9" cy="76.4" r="1.1" fill="#E77FA0"/>
      <circle cx="92.3" cy="76.4" r="1.1" fill="#FBF6EC"/>
      <circle cx="96.6" cy="76.4" r="1.1" fill="#FBF6EC"/>
      <circle cx="100.7" cy="76.4" r="1.1" fill="#3E3A36"/>
      <circle cx="105.8" cy="76.4" r="1.1" fill="#3F6FA0"/>
      <circle cx="112.1" cy="76.4" r="1.1" fill="#C9573C"/>
      <rect x="4" y="81" width="112" height="9" fill="#B9B3A6"/><path d="M4 85.5h112" stroke="#A9A294" stroke-width=".6"/>
      <path d="M92 81h10v9H92z" fill="#CFC8BA"/><path d="M92 83h10M92 85h10M92 87h10" stroke="#A9A294" stroke-width=".7"/>
      <rect x="74" y="74" width="8" height="8" fill="#9FC3B1"/><path d="M73 74l5-3l5 3z" fill="#5E8A62"/><rect x="76" y="76" width="4" height="3" fill="#E7F0EC"/>
      <rect x="106" y="74" width="8" height="8" fill="#9FC3B1"/><path d="M105 74l5-3l5 3z" fill="#5E8A62"/><rect x="108" y="76" width="4" height="3" fill="#E7F0EC"/>
      <rect x="52" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="59" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="66" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="73" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="80" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="87" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="94" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="101" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="108" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <rect x="115" y="88" width="2.4" height="3.6" rx="1" fill="#3E3A36"/>
      <path d="M2 90h116v10q0 6-6 6H8q-6 0-6-6z" fill="#6F947E"/>
      <path d="M10 97h14M34 100h18M64 96h12M84 101h16M100 95h10M20 103h10" stroke="#9DBFA8" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M4 82h44v4H4z" fill="#FBF6EC"/><path d="M6 82v-3h40v3" fill="#E7EAEE"/><path d="M5 79h42" stroke="#C9CED4" stroke-width="1"/>
      <path d="M2 86h48l-4 7H7z" fill="#8E2F2A"/><rect x="30" y="86.6" width="14" height="4" rx="1" fill="#E9894C"/><path d="M33 88.6h8" stroke="#FBF6EC" stroke-width="1" stroke-linecap="round"/>
      <rect x="7" y="87" width="3" height="3" fill="#F6E6BE"/><rect x="12" y="87" width="3" height="3" fill="#F6E6BE"/><rect x="17" y="87" width="3" height="3" fill="#F6E6BE"/><rect x="22" y="87" width="3" height="3" fill="#F6E6BE"/>
      <path d="M6 94q22 3 40 0" stroke="#4F6E5E" stroke-width="1.2" fill="none"/></svg>`,
  proudMary: `<svg viewBox="0 0 120 120">
      <ellipse cx="58" cy="100" rx="40" ry="5" fill="#E6DAC4"/>
      <ellipse cx="57" cy="82" rx="48" ry="19" fill="#3FA7E0"/>
      <ellipse cx="57" cy="80" rx="34" ry="12" fill="#5DB9EA"/>
      <path d="M89 54Q106 51 104 65Q102 76 86 73" fill="none" stroke="#3FA7E0" stroke-width="6.5" stroke-linecap="round"/>
      
      <path d="M20 46Q21 84 56 87Q91 84 92 46Z" fill="#3FA7E0"/>
      <path d="M27 62Q31 76 42 81" stroke="#9AD6F4" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="56" cy="46" rx="36" ry="21" fill="#F8F6F0"/>
      <ellipse cx="56" cy="46.5" rx="32.5" ry="18" fill="#C98A4E"/>
      <ellipse cx="56" cy="47" rx="25" ry="12.5" fill="#FBF6EC"/><ellipse cx="52" cy="44" rx="11" ry="4.5" fill="#FFFFFF" opacity=".8"/></svg>`,
  attica: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="52" ry="6" fill="#E6DAC4"/>
      <ellipse cx="60" cy="74" rx="52" ry="28" fill="#D9B48A"/><ellipse cx="60" cy="71" rx="50" ry="26" fill="#2F3B44"/>
      <ellipse cx="60" cy="72" rx="44" ry="21" fill="#3A4A55"/><path d="M26 64q20-12 50-10" stroke="#4C6070" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
      <ellipse cx="40" cy="79" rx="13" ry="8" fill="#2B201C"/><ellipse cx="40" cy="76" rx="12" ry="7" fill="#3E2A22"/>
      <g fill="#5B4034"><circle cx="35" cy="75" r="1"/><circle cx="41" cy="73" r=".9"/><circle cx="45" cy="77" r="1"/><circle cx="38" cy="79" r=".9"/></g>
      <path d="M29 79q-2 4 2 6M51 80q2 4-2 5" stroke="#5E7A52" stroke-width="1.2" fill="none"/>
      <ellipse cx="62" cy="62" rx="11" ry="6.5" fill="#B9773E"/><ellipse cx="62" cy="61" rx="9.6" ry="5.4" fill="#D79A55" opacity=".95"/>
      <path d="M53 63q1 3 3 3M71 63q-1 3-3 3M57 66.5h10" stroke="#A8662F" stroke-width=".9" fill="none"/>
      <path d="M60 58q2 2 1 5M62 59q-1 2 1 4M64 58.6q0 2.4-1 4" stroke="#5E8A40" stroke-width="1" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="61" rx="3.4" ry="2" fill="#7FA84E" opacity=".6"/>
      <g fill="#C8323E" stroke="#E2606A" stroke-width=".5">
        <circle cx="70" cy="76" r="3.4"/><circle cx="76" cy="73" r="3.4"/><circle cx="83" cy="75" r="3.4"/><circle cx="86" cy="81" r="3.4"/><circle cx="82" cy="87" r="3.4"/><circle cx="75" cy="88" r="3.4"/><circle cx="69" cy="84" r="3.4"/></g>
      <ellipse cx="77" cy="80" rx="7.4" ry="5.4" fill="#F05A4E"/><g fill="#D9404A"><circle cx="74.6" cy="78.6" r="2"/><circle cx="79" cy="78" r="2"/><circle cx="77" cy="81.4" r="2"/></g><circle cx="76" cy="77.6" r=".7" fill="#FFC08A"/><ellipse cx="77" cy="83.6" rx="5" ry="1.4" fill="#F2B544" opacity=".8"/></svg>`,
  vueDeMonde: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="76" rx="54" ry="36" fill="#E6DAC4"/>
      <ellipse cx="60" cy="70" rx="50" ry="33" fill="#F1EEE8"/><ellipse cx="60" cy="70" rx="50" ry="33" fill="none" stroke="#D9D3C8" stroke-width="1"/>
      <ellipse cx="60" cy="70" rx="26" ry="17" fill="#F6F4EF" stroke="#DCD6CB" stroke-width="1.2"/>
      <g fill="#C9C2B4"><circle cx="22" cy="62" r=".7"/><circle cx="26" cy="54" r=".7"/><circle cx="34" cy="48" r=".7"/><circle cx="86" cy="48" r=".7"/><circle cx="95" cy="56" r=".7"/><circle cx="99" cy="66" r=".7"/><circle cx="96" cy="80" r=".7"/><circle cx="88" cy="91" r=".7"/><circle cx="30" cy="88" r=".7"/><circle cx="20" cy="76" r=".7"/><circle cx="60" cy="42" r=".7"/><circle cx="62" cy="99" r=".7"/></g>
      <g transform="translate(60 70) scale(1.4) translate(-60 -69)"><path d="M54 72q-4-2-2-8q6-2 10 2q2 6-2 8z" fill="#7A1F22" opacity=".85"/>
      <path d="M58 58l18-4q4 0 4 4l-1 10l-18 4q-3 0-3-4z" fill="#8A4A2C"/><path d="M58 58l18-4q4 0 4 4l-17 4q-4 0-5-4z" fill="#A65A34"/>
      <path d="M60 60l16-3.6M61 63l16-3.6" stroke="#C47A48" stroke-width=".8" stroke-dasharray="1.4 1.2"/>
      <path d="M54 82q2-8 12-10q8 0 8 4q-4 8-14 9q-6 1-6-3z" fill="#7AA24A"/><path d="M58 80q6-4 12-5" stroke="#A3C877" stroke-width="1" fill="none"/>
      <ellipse cx="43" cy="74" rx="5" ry="4" fill="#F2DC8A"/><ellipse cx="43" cy="73" rx="3" ry="2.2" fill="#5E7A3A" opacity=".55"/>
      <path d="M44 60q-6-6 0-10q6 2 2 10z" fill="#6E9E4E"/><path d="M48 62q4-8 10-6q0 6-10 6z" fill="#7FB05A"/><path d="M45 61v10" stroke="#5E8A40" stroke-width="1"/>
      <path d="M70 66q2 8-2 18M70 70q3 0 4 2M69 76q-3 0-3 2" stroke="#6E9E4E" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M66 88q-4-6 2-8q6 2 2 8q-2 2-4 0z" fill="#7FB05A"/><path d="M40 80q-6 2-10 6" stroke="#6E9E4E" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M38 70q-4 4-2 8q4 2 6-2q0-4-4-6z" fill="#8DBF6A"/></g></svg>`,
  brunetti: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="96" rx="52" ry="10" fill="#D9B45A"/><path d="M8 96q4 4 8 4t8 2t8 1t8 1t8 0t8 0t8-1t8-1t8-2t8-4" stroke="#C59A3E" stroke-width="1.4" fill="none"/>
      <path d="M16 88Q16 46 60 46Q104 46 104 88Q60 100 16 88z" fill="#E3C79C"/>
      <path d="M24 66Q34 52 54 50" stroke="#F6EBD6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M86 60q6 8 8 18" stroke="#CDAE80" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 50L52 32L60 48z" fill="#6B3E26"/><path d="M58 48L66 34L74 46z" fill="#7A4A2E"/>
      <rect x="60" y="50" width="16" height="11" rx="1.5" fill="#4A2A1C" transform="rotate(-18 68 55)"/><path d="M63 53l12-4M64 57l12-4M68 51l1.6 6M72 50l1.6 6" stroke="#6B3E26" stroke-width=".9" transform="rotate(-6 68 55)"/>
      <circle cx="54" cy="60" r="3" fill="#D9A84A"/><g fill="#B8884A"><circle cx="80" cy="66" r="1"/><circle cx="84" cy="62" r=".8"/><circle cx="76" cy="72" r=".8"/></g></svg>`,
  gradi: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="64" r="42" fill="#E8C690"/><circle cx="60" cy="64" r="42" fill="none" stroke="#D9AE6E" stroke-width="2"/>
      <circle cx="60" cy="64" r="33" fill="#D9452E"/>
      <g fill="#5B3A29"><circle cx="24" cy="52" r="1.8"/><circle cx="34" cy="30" r="1.6"/><circle cx="62" cy="23" r="1.8"/><circle cx="92" cy="36" r="1.5"/><circle cx="100" cy="70" r="1.8"/><circle cx="84" cy="100" r="1.6"/><circle cx="46" cy="104" r="1.8"/><circle cx="22" cy="82" r="1.5"/></g>
      <g fill="#FBF6EC"><path d="M40 50q8-6 14 0q-2 8-10 6q-6 0-4-6z"/><path d="M66 42q10-2 12 6q-4 6-12 2q-4-4 0-8z"/><path d="M44 76q6-8 14-2q0 8-8 8q-8 0-6-6z"/><path d="M70 68q10-4 14 4q-4 8-12 4q-4-4-2-8z"/><path d="M56 60q4-3 7 0q-1 4-4 4q-4 0-3-4z"/></g>
      <g fill="#3E7A3A"><path d="M48 40q6-4 10 0q-4 5-10 0z"/><path d="M80 56q4-6 9-3q-3 6-9 3z"/><path d="M56 88q4-5 9-2q-3 5-9 2z"/><path d="M34 64q3-5 8-3q-2 5-8 3z"/><path d="M64 54q3-4 7-2q-2 4-7 2z"/></g>
      <g fill="#F2C94C" opacity=".5"><circle cx="50" cy="66" r="1"/><circle cx="76" cy="80" r="1"/><circle cx="68" cy="36" r=".9"/></g></svg>`,
  cumulus: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="74" rx="56" ry="34" fill="#F4F2EC" stroke="#D9D3C8" stroke-width="1"/>
      <ellipse cx="60" cy="74" rx="51" ry="30" fill="none" stroke="#3E3A36" stroke-width="1.1"/>
      <ellipse cx="60" cy="74" rx="38" ry="21" fill="#FBFAF6"/>
      <path d="M36 80q2-8 14-8h20q14 0 14 8q-4 8-24 8t-24-8z" fill="#FFFFFF" stroke="#E6E1D6" stroke-width="1"/>
      <g fill="#6E9E3E"><circle cx="42" cy="76" r="2.4"/><circle cx="46" cy="80" r="2.4"/><circle cx="78" cy="76" r="2.4"/><circle cx="74" cy="80" r="2.4"/><circle cx="52" cy="81" r="2.2"/><circle cx="68" cy="81" r="2.2"/></g>
      <g stroke="#8E2A36" stroke-width=".8"><rect x="42" y="62" width="16" height="15" rx="2" fill="#B23A48"/><rect x="62" y="62" width="16" height="15" rx="2" fill="#A8323F"/><rect x="53" y="64" width="15" height="15" rx="2" fill="#B23A48" transform="rotate(-6 60 71)"/><rect x="50" y="49" width="16" height="15" rx="2" fill="#B8404E"/><rect x="62" y="52" width="13" height="12" rx="2" fill="#A8323F"/><rect x="45" y="53" width="11" height="11" rx="2" fill="#9E2E3A"/></g>
      <path d="M53 52l6-1M44 65l8-1M65 65l6-1" stroke="#D7707C" stroke-width="1.2" stroke-linecap="round"/>
      <g fill="#2B2928"><circle cx="54" cy="56" r=".7"/><circle cx="60" cy="54" r=".6"/><circle cx="48" cy="68" r=".7"/><circle cx="70" cy="68" r=".7"/><circle cx="66" cy="57" r=".6"/><circle cx="74" cy="72" r=".6"/></g>
      </svg>`,
  shandongMama: `<svg viewBox="0 0 120 120">
      <path d="M10 60q0-30 50-30t50 30q0 34-50 34t-50-34z" fill="#FFFFFF" stroke="#E0D9CE" stroke-width="1.2" transform="rotate(-6 60 62)"/>
      <ellipse cx="60" cy="104" rx="44" ry="4" fill="#E6DAC4"/>
      <g transform="rotate(-8 59 43)"><rect x="40" y="38" width="38" height="11" rx="2.5" fill="#F4EBD8"/><rect x="40" y="38" width="38" height="7" rx="2.5" fill="#D9883E"/><path d="M46 41h10M62 42h8" stroke="#F2C27A" stroke-width="2" stroke-linecap="round"/><circle cx="70" cy="40" r="1" fill="#5B3A29"/></g><g transform="rotate(-8 63 56)"><rect x="44" y="51" width="38" height="11" rx="2.5" fill="#F4EBD8"/><rect x="44" y="51" width="38" height="7" rx="2.5" fill="#D9883E"/><path d="M50 54h10M66 55h8" stroke="#F2C27A" stroke-width="2" stroke-linecap="round"/><circle cx="74" cy="53" r="1" fill="#5B3A29"/></g><g transform="rotate(-8 65 69)"><rect x="46" y="64" width="38" height="11" rx="2.5" fill="#F4EBD8"/><rect x="46" y="64" width="38" height="7" rx="2.5" fill="#D9883E"/><path d="M52 67h10M68 68h8" stroke="#F2C27A" stroke-width="2" stroke-linecap="round"/><circle cx="76" cy="66" r="1" fill="#5B3A29"/></g><g transform="rotate(-8 61 82)"><rect x="42" y="77" width="38" height="11" rx="2.5" fill="#F4EBD8"/><rect x="42" y="77" width="38" height="7" rx="2.5" fill="#D9883E"/><path d="M48 80h10M64 81h8" stroke="#F2C27A" stroke-width="2" stroke-linecap="round"/><circle cx="72" cy="79" r="1" fill="#5B3A29"/></g></svg>`,
  lucyLiu: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="66" rx="54" ry="40" fill="#EFEAE0" stroke="#DCD5C8" stroke-width="1"/>
      <g fill="#B5A894"><circle cx="18" cy="54" r=".7"/><circle cx="30" cy="34" r=".7"/><circle cx="56" cy="28" r=".7"/><circle cx="96" cy="40" r=".7"/><circle cx="104" cy="70" r=".7"/><circle cx="84" cy="98" r=".7"/><circle cx="36" cy="96" r=".7"/><circle cx="14" cy="76" r=".7"/></g>
      <path d="M44 90q6-10 24-14q22-2 30 8q-2 14-26 16q-22 2-28-10z" fill="#E2562E" opacity=".9"/><g fill="#F7B36A"><circle cx="56" cy="88" r="1"/><circle cx="64" cy="92" r="1"/><circle cx="80" cy="94" r=".9"/></g>
      <g fill="#5E9E4A"><path d="M18 74q4-14 16-14q-2 12-16 14z"/><path d="M24 56q8-10 18-6q-6 10-18 6z"/><path d="M36 42q8-8 16-2q-6 8-16 2z"/><path d="M14 64q10-4 16 2q-8 6-16-2z"/><path d="M40 62q6-8 14-4q-4 8-14 4z"/><path d="M28 80q8-4 12 2q-6 4-12-2z"/></g>
      <path d="M30 48l14 18M36 54l10 4M26 66l18-4" stroke="#F08A3C" stroke-width="1.4" stroke-linecap="round"/><path d="M34 70l14 6M44 46l4 20" stroke="#FBF6EC" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M60 46l24-6l12 10v18l-24 6l-12-10z" fill="#8A3A1C"/><path d="M60 46l24-6l12 10l-24 6z" fill="#B5532A"/><path d="M64 46l18-4M66 50l18-4" stroke="#E08A5A" stroke-width="1" stroke-linecap="round"/>
      <path d="M52 68l22-5l10 8v16l-22 5l-10-8z" fill="#8A3A1C"/><path d="M52 68l22-5l10 8l-22 5z" fill="#B85A2C"/><path d="M56 68l14-3M58 72l12-3" stroke="#E8946A" stroke-width="1" stroke-linecap="round"/>
      <path d="M62 76v16M84 71v16" stroke="#6E2A14" stroke-width=".8"/></svg>`,
  topPaddock: `<svg viewBox="0 0 120 120">
      <circle cx="60" cy="62" r="50" fill="#F1ECE2" stroke="#D9A87A" stroke-width="2"/>
      <g transform="translate(60 62) scale(1.45) translate(-60 -60)"><circle cx="58" cy="60" r="24" fill="#C98A4E"/><circle cx="58" cy="59" r="21" fill="#E3B57A"/>
      <path d="M38 64q4-14 16-12q4 10-2 20q-10 4-14-8z" fill="#8DBF6A"/><path d="M42 64q4-8 10-8" stroke="#B8DA94" stroke-width="1.4" fill="none"/>
      <ellipse cx="68" cy="66" rx="11" ry="9" fill="#FFFFFF"/><ellipse cx="66" cy="64" rx="4" ry="3" fill="#FBF1D2"/>
      <rect x="44" y="46" width="9" height="8" rx="1.4" fill="#FBFAF6" transform="rotate(-10 48 50)"/><rect x="62" y="48" width="8" height="7" rx="1.4" fill="#FBFAF6"/>
      <circle cx="58" cy="54" r="4" fill="#D9452E"/><circle cx="66" cy="42" r="3.6" fill="#F2A93C"/><circle cx="84" cy="70" r="3.6" fill="#E98A2E"/>
      <g fill="#6B4630"><circle cx="54" cy="62" r="1.2"/><circle cx="60" cy="66" r="1.1"/><circle cx="50" cy="56" r="1"/></g>
      <g fill="#E9894C"><circle cx="34" cy="60" r="1.8"/><circle cx="38" cy="72" r="2"/><circle cx="80" cy="56" r="1.4"/></g></g></svg>`,
  hopetoun: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="74" rx="56" ry="32" fill="#FFFFFF" stroke="#E0D9CE" stroke-width="1.2"/>
      <path d="M30 80q-6 10 6 14q16 4 30 0q8-4 4-8q-6 2-16-2q-14-4-24-4z" fill="#E0606A" opacity=".85"/>
      <path d="M16 46L96 30L100 66L20 80z" fill="#FBF3D8"/>
      <path d="M16 46L96 30L98 36L18 52z" fill="#FFF9E6"/>
      <path d="M18 58L98 44M19 68L99 54" stroke="#D9B47A" stroke-width="3"/><path d="M20 74L100 60" stroke="#E0606A" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M100 66L96 30" stroke="#EADFC4" stroke-width="2"/>
      <path d="M76 34q0-10 10-10q10 2 8 10q-2 6-10 6q-8-1-8-6z" fill="#D9303A"/><path d="M92 26l6-4M93 28l7 0M92 24l3-6" stroke="#5E8A40" stroke-width="1.6" stroke-linecap="round"/>
      <g fill="#F7C9A0"><circle cx="80" cy="30" r=".6"/><circle cx="84" cy="33" r=".6"/><circle cx="88" cy="29" r=".6"/></g></svg>`,
  hardwareLane: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="106" rx="54" ry="5" fill="#E6DAC4"/>
      <rect x="8" y="16" width="104" height="80" fill="#4A4846"/><rect x="14" y="44" width="92" height="40" fill="#F2D9A6"/>
      <path d="M14 58h92" stroke="#E3C084" stroke-width="1.4"/><path d="M38 44v40M64 44v40M88 44v40" stroke="#4A4846" stroke-width="2"/>
      <g fill="#F7E3A8"><circle cx="26" cy="50" r="1.6"/><circle cx="52" cy="50" r="1.6"/><circle cx="76" cy="50" r="1.6"/><circle cx="98" cy="50" r="1.6"/></g>
      <path d="M4 20h112l-6 20H10z" fill="#D9403A"/><path d="M10 40h100" stroke="#B53330" stroke-width="2"/><path d="M4 20h112" stroke="#B53330" stroke-width="1.6"/>
      <path d="M4 96h112v8H4z" fill="#B8543C"/><path d="M8 100h10M24 98h10M40 101h10M60 99h10M78 101h10M96 98h10" stroke="#9E4430" stroke-width="1.2" stroke-linecap="round"/>
      <rect x="26" y="84" width="16" height="3" rx="1" fill="#E3B04A"/><path d="M34 87v12" stroke="#FBF6EC" stroke-width="1.6"/><path d="M20 90v-10q0-4 4-4q4 0 4 4v10M20 90h8M20 90v8M28 90v8" stroke="#FBF6EC" stroke-width="1.4" fill="none"/><rect x="48" y="88" width="16" height="3" rx="1" fill="#E3B04A"/><path d="M56 91v12" stroke="#FBF6EC" stroke-width="1.6"/><path d="M42 94v-10q0-4 4-4q4 0 4 4v10M42 94h8M42 94v8M50 94v8" stroke="#FBF6EC" stroke-width="1.4" fill="none"/><rect x="70" y="84" width="16" height="3" rx="1" fill="#E3B04A"/><path d="M78 87v12" stroke="#FBF6EC" stroke-width="1.6"/><path d="M64 90v-10q0-4 4-4q4 0 4 4v10M64 90h8M64 90v8M72 90v8" stroke="#FBF6EC" stroke-width="1.4" fill="none"/><rect x="92" y="88" width="16" height="3" rx="1" fill="#E3B04A"/><path d="M100 91v12" stroke="#FBF6EC" stroke-width="1.6"/><path d="M86 94v-10q0-4 4-4q4 0 4 4v10M86 94h8M86 94v8M94 94v8" stroke="#FBF6EC" stroke-width="1.4" fill="none"/></svg>`,
  whitehart: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="98" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M57 96L58.5 38H61.5L63 96Z" fill="#9A6B45"/><path d="M58 50h4M58 60h4.5M57.6 70h4.8M57.4 80h5.2" stroke="#6E4A2E" stroke-width="1.2"/>
      <path d="M60 36Q45.0 38 30 46" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q48.0 24 36 32" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q55.0 12 50 20" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q65.0 12 70 20" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q72.0 24 84 32" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q75.0 38 90 46" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q51.0 44 42 52" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 36Q69.0 44 78 52" stroke="#5E8A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="60" cy="37" r="3.5" fill="#4A7240"/>
      <path d="M14 62Q30 46 46 62Z" fill="#D8423A"/><path d="M14 62Q22 58 30 62Q38 58 46 62" stroke="#A82E28" stroke-width="1.2" fill="none"/><path d="M30 50V94" stroke="#5A4A3E" stroke-width="1.6"/>
      <ellipse cx="30" cy="82" rx="10" ry="2.6" fill="#8A5A3A"/><path d="M30 82V94" stroke="#5A4A3E" stroke-width="1.6"/>
      <path d="M79 72Q78 84 80 96H98Q100 84 99 72Z" fill="#A0663C"/><ellipse cx="89" cy="72" rx="10" ry="2.6" fill="#7A4A2A"/><path d="M78.6 78H99.4M78.8 90H99.2" stroke="#4A3A30" stroke-width="1.6"/></svg>`,
  musicRoom: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="102" rx="44" ry="4" fill="#E6DAC4"/>
      <rect x="16" y="20" width="88" height="78" rx="6" fill="#4A1F22"/>
      <circle cx="22" cy="27" r="1.3" fill="#FFD98A"/><circle cx="29" cy="27" r="1.3" fill="#FFD98A"/><circle cx="36" cy="27" r="1.3" fill="#FFD98A"/><circle cx="43" cy="27" r="1.3" fill="#FFD98A"/><circle cx="50" cy="27" r="1.3" fill="#FFD98A"/><circle cx="57" cy="27" r="1.3" fill="#FFD98A"/><circle cx="64" cy="27" r="1.3" fill="#FFD98A"/><circle cx="71" cy="27" r="1.3" fill="#FFD98A"/><circle cx="78" cy="27" r="1.3" fill="#FFD98A"/><circle cx="85" cy="27" r="1.3" fill="#FFD98A"/><circle cx="92" cy="27" r="1.3" fill="#FFD98A"/><circle cx="99" cy="27" r="1.3" fill="#FFD98A"/><circle cx="22" cy="33" r="1.3" fill="#FFD98A"/><circle cx="29" cy="33" r="1.3" fill="#FFD98A"/><circle cx="36" cy="33" r="1.3" fill="#FFD98A"/><circle cx="43" cy="33" r="1.3" fill="#FFD98A"/><circle cx="50" cy="33" r="1.3" fill="#FFD98A"/><circle cx="57" cy="33" r="1.3" fill="#FFD98A"/><circle cx="64" cy="33" r="1.3" fill="#FFD98A"/><circle cx="71" cy="33" r="1.3" fill="#FFD98A"/><circle cx="78" cy="33" r="1.3" fill="#FFD98A"/><circle cx="85" cy="33" r="1.3" fill="#FFD98A"/><circle cx="92" cy="33" r="1.3" fill="#FFD98A"/><circle cx="99" cy="33" r="1.3" fill="#FFD98A"/><circle cx="22" cy="39" r="1.3" fill="#FFD98A"/><circle cx="29" cy="39" r="1.3" fill="#FFD98A"/><circle cx="36" cy="39" r="1.3" fill="#FFD98A"/><circle cx="43" cy="39" r="1.3" fill="#FFD98A"/><circle cx="50" cy="39" r="1.3" fill="#FFD98A"/><circle cx="57" cy="39" r="1.3" fill="#FFD98A"/><circle cx="64" cy="39" r="1.3" fill="#FFD98A"/><circle cx="71" cy="39" r="1.3" fill="#FFD98A"/><circle cx="78" cy="39" r="1.3" fill="#FFD98A"/><circle cx="85" cy="39" r="1.3" fill="#FFD98A"/><circle cx="92" cy="39" r="1.3" fill="#FFD98A"/><circle cx="99" cy="39" r="1.3" fill="#FFD98A"/>
      <rect x="36" y="48" width="48" height="20" rx="2" fill="#E8A84A"/><path d="M36 58H84" stroke="#B9742A" stroke-width="1.2"/><path d="M42 49v8M47 49v8M53 49v8M60 49v8M67 49v8M73 49v8M79 49v8M44 59v8M52 59v8M61 59v8M70 59v8M78 59v8" stroke="#8A4A1E" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M22 98V76Q22 72 26 72H40V98Z M80 98V72H94Q98 72 98 76V98Z" fill="#B5302E"/>
      <ellipse cx="60" cy="78" rx="11" ry="3" fill="#6E3A2A"/><path d="M60 78V96M54 96H66" stroke="#2E1A16" stroke-width="2" stroke-linecap="round"/></svg>`,
  jazzBar: `<svg viewBox="0 0 120 120">
      <ellipse cx="62" cy="108" rx="34" ry="4.5" fill="#E6DAC4"/>
      <path d="M100 14v12a3 3 0 1 1-2-2.8V14l8-2v10" stroke="#5B7BAF" stroke-width="2" fill="none"/><path d="M22 52v12a3 3 0 1 1-2-2.8V52" stroke="#C94F6D" stroke-width="2" fill="none"/>
      <g transform="translate(4 2) scale(.92)">
      <path d="M45 20Q40 6 29 9Q20 12 16 24" stroke="#E8B53A" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <path d="M16 25L7 29" stroke="#2E2E34" stroke-width="5" stroke-linecap="round"/>
      <path d="M37 22L51 18L80 82Q75 60 67 42L107 36Q113 72 105 102Q97 114 81 112Q68 110 64 98Z" fill="#F2BE3C" stroke="#C9962E" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M70 44L104 39Q109 70 101 100" stroke="#FFD96A" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="87" cy="39" rx="20.5" ry="6" transform="rotate(-8 87 39)" fill="#F6CC50" stroke="#C9962E" stroke-width="1.4"/>
      <ellipse cx="88" cy="39.6" rx="15.5" ry="3.6" transform="rotate(-8 88 39.6)" fill="#3A2E28"/>
      <path d="M37 30L53 86" stroke="#C9962E" stroke-width="1.4"/>
      <circle cx="44.0" cy="30.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="47.6" cy="41.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="51.2" cy="52.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="54.8" cy="63.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="58.4" cy="74.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="62.0" cy="85.0" r="3.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="85" cy="58" r="5" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="91" cy="73" r="5.5" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="92" cy="90" r="5" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/><circle cx="79" cy="101" r="4.2" fill="#FBEBB0" stroke="#C9962E" stroke-width="1"/></g></svg>`,
  surf: `<svg viewBox="0 0 120 120">
      <path d="M8 92Q20 60 48 56Q72 54 76 70Q62 64 56 74Q52 84 64 88Q86 92 112 80V100H8Z" fill="#6FA8D0"/>
      <path d="M48 56Q72 54 76 70Q62 64 56 74" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <path d="M14 98Q40 92 66 98T112 96" stroke="#DCEEF7" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-28 86 46)"><ellipse cx="86" cy="46" rx="9" ry="30" fill="#F6C344" stroke="#C9962E" stroke-width="1.4"/><path d="M86 18V74" stroke="#E8604C" stroke-width="2.4"/></g>
      <circle cx="26" cy="26" r="9" fill="#F6C344"/></svg>`,
  pool: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="98" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="12" y="44" width="96" height="50" rx="5" fill="#F3ECDF" stroke="#CDBFA8" stroke-width="1.4"/>
      <rect x="18" y="50" width="84" height="38" rx="3" fill="#7CC4E4"/>
      <path d="M18 63H102M18 75H102" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M26 58Q32 55 38 58T50 58M62 82Q68 79 74 82T86 82" stroke="#C8EAF6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M88 30V58M98 30V58M88 38H98M88 46H98" stroke="#9AA6B2" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="40" cy="70" r="7" fill="none" stroke="#E8604C" stroke-width="4"/><path d="M34.5 66l3 2M45.5 74l-3-2" stroke="#FFFFFF" stroke-width="2.4"/></svg>`,
  busker: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="44" ry="5" fill="#E6DAC4"/>
      <path d="M36 34V96M28 96H44" stroke="#4A4A50" stroke-width="2.4" stroke-linecap="round"/><path d="M36 34L44 26" stroke="#4A4A50" stroke-width="2.2" stroke-linecap="round"/><rect x="42" y="20" width="7" height="9" rx="3.5" transform="rotate(45 45.5 24.5)" fill="#2E2E34"/>
      <path d="M54 92Q52 82 62 80L96 74Q104 74 104 82L104 90Q104 96 96 96H60Q54 96 54 92Z" fill="#3A2A2A"/><path d="M58 90Q57 84 64 83L95 78Q100 78 100 84V88Q100 92 95 92H62Q58 92 58 90Z" fill="#B5302E"/>
      <circle cx="70" cy="87" r="2.6" fill="#F6C344"/><circle cx="77" cy="85" r="2.6" fill="#E0B64A"/><circle cx="84" cy="88" r="2.6" fill="#F6C344"/><rect x="88" y="81" width="8" height="5" rx="1" fill="#8DBE7A"/>
      <g transform="rotate(18 64 70)"><path d="M62 30H66V62H62Z" fill="#6E4A2E"/><rect x="60.5" y="24" width="7" height="8" rx="1.5" fill="#4A3A30"/><circle cx="64" cy="70" r="9" fill="#D9A05A"/><circle cx="64" cy="82" r="11" fill="#D9A05A"/><circle cx="64" cy="73" r="3.2" fill="#4A3A30"/><path d="M59 86H69" stroke="#6E4A2E" stroke-width="2"/><path d="M64 30V86" stroke="#F3ECDF" stroke-width=".6"/></g><path d="M90 16v14a3.4 3.4 0 1 1-2.2-3.2V16l10-3v12" stroke="#5B7BAF" stroke-width="2.2" fill="none"/><path d="M104 46v12a3 3 0 1 1-2-2.8V46" stroke="#C94F6D" stroke-width="2.2" fill="none"/></svg>`,
  festival: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M10 20Q60 50 110 20" stroke="#8A7364" stroke-width="1.2" fill="none"/><path d="M14 20.7l5 0l-2.5 7Z" fill="#E8604C"/><path d="M23 23.6l5 0l-2.5 7Z" fill="#F6C344"/><path d="M32 25.8l5 0l-2.5 7Z" fill="#6FA3D8"/><path d="M41 27.5l5 0l-2.5 7Z" fill="#7BB36A"/><path d="M50 28.5l5 0l-2.5 7Z" fill="#C94F6D"/><path d="M59 28.9l5 0l-2.5 7Z" fill="#E8604C"/><path d="M68 28.6l5 0l-2.5 7Z" fill="#F6C344"/><path d="M77 27.8l5 0l-2.5 7Z" fill="#6FA3D8"/><path d="M86 26.3l5 0l-2.5 7Z" fill="#7BB36A"/><path d="M95 24.1l5 0l-2.5 7Z" fill="#C94F6D"/>
      <path d="M28 96V66L48 50L68 66V96Z" fill="#FBF3E4"/><path d="M28 66L48 50L68 66" fill="none" stroke="#E8604C" stroke-width="3" stroke-linejoin="round"/><path d="M33 66V96M43 66V96M53 66V96M63 66V96" stroke="#F2B8AE" stroke-width="3"/><path d="M48 50V42" stroke="#8A7364" stroke-width="1.4"/><path d="M48 42l7 2.5-7 2.5Z" fill="#F6C344"/>
      <ellipse cx="86" cy="52" rx="7" ry="8.5" fill="#E8604C"/><ellipse cx="97" cy="58" rx="6.5" ry="8" fill="#6FA3D8"/><ellipse cx="88" cy="66" rx="6" ry="7.5" fill="#F6C344"/>
      <path d="M86 60.5Q84 76 90 96M97 66Q96 80 92 96M88 73.5Q89 84 91 96" stroke="#8A7364" stroke-width="1" fill="none"/></svg>`,
  nightMarket: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="100" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M10 22Q60 46 110 22" stroke="#5A4A3E" stroke-width="1.2" fill="none"/><circle cx="16" cy="26.6" r="2.4" fill="#F6C344"/><circle cx="26" cy="29.2" r="2.4" fill="#E8604C"/><circle cx="36" cy="31.1" r="2.4" fill="#F6C344"/><circle cx="46" cy="32.4" r="2.4" fill="#6FA3D8"/><circle cx="56" cy="33.0" r="2.4" fill="#F6C344"/><circle cx="66" cy="32.9" r="2.4" fill="#E8604C"/><circle cx="76" cy="32.2" r="2.4" fill="#F6C344"/><circle cx="86" cy="30.8" r="2.4" fill="#6FA3D8"/><circle cx="96" cy="28.7" r="2.4" fill="#F6C344"/><circle cx="106" cy="26.0" r="2.4" fill="#E8604C"/>
      <path d="M12 60L30 46L48 60Z" fill="#5B7BAF"/><path d="M14 60V96M46 60V96" stroke="#5A4A3E" stroke-width="2"/><rect x="16" y="76" width="28" height="8" rx="1.5" fill="#C99A62"/><circle cx="22" cy="73" r="3" fill="#E8604C"/><circle cx="30" cy="73" r="3" fill="#F6C344"/><circle cx="38" cy="73" r="3" fill="#E8604C"/>
      <path d="M52 56L72 40L92 56Z" fill="#E8604C"/><path d="M52 56H92" stroke="#B5302E" stroke-width="1.2"/><path d="M54 56V96M90 56V96" stroke="#5A4A3E" stroke-width="2"/><rect x="56" y="74" width="32" height="8" rx="1.5" fill="#C99A62"/><path d="M62 74V66M70 74V64M78 74V66" stroke="#A8782A" stroke-width="3" stroke-linecap="round"/><path d="M60 60q2 -6 4 0M74 60q2 -6 4 0" stroke="#D3D3D3" stroke-width="1.2" fill="none"/>
      <path d="M96 64L106 56L116 64Z" fill="#7BB36A"/><path d="M98 64V96M114 64V96" stroke="#5A4A3E" stroke-width="2"/></svg>`,
  collins333: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="4" fill="#E6DAC4"/>
      <path d="M10 100V44Q10 10 60 10Q110 10 110 44V100Z" fill="#F4EAD6"/>
      <path d="M60 10V30M30 16L48 34M90 16L72 34M14 32L40 42M106 32L80 42" stroke="#D8C49A" stroke-width="2"/>
      <circle cx="60" cy="22" r="5" fill="#E8D49A" stroke="#C9A85A" stroke-width="1.2"/>
      <path d="M10 100V46H24V100Z M96 100V46H110V100Z" fill="#D49A8A"/><path d="M8 46H26M94 46H112" stroke="#C9A85A" stroke-width="3"/>
      <path d="M24 100V70Q24 56 36 56Q42 56 44 62M96 100V70Q96 56 84 56Q78 56 76 62" fill="none" stroke="#D49A8A" stroke-width="3"/>
      <path d="M14 50H24V68L19 64L14 68Z M96 50H106V68L101 64L96 68Z" fill="#7A1F2A"/>
      <path d="M60 26L38 92H82Z" fill="#2F5A3A"/>
      <path d="M44 74Q60 80 76 74M48 60Q60 66 72 60M52 46Q60 50 68 46" stroke="#C8372D" stroke-width="2" fill="none"/>
      <circle cx="58.6" cy="36" r="1.9" fill="#F6D36A"/><circle cx="58.0" cy="36" r="1.9" fill="#F6D36A"/><circle cx="59.8" cy="41" r="1.9" fill="#F6D36A"/><circle cx="56.5" cy="41" r="1.9" fill="#E0B64A"/><circle cx="64.4" cy="46" r="1.9" fill="#C8372D"/><circle cx="57.4" cy="46" r="1.9" fill="#E0B64A"/><circle cx="55.9" cy="51" r="1.9" fill="#F6D36A"/><circle cx="59.6" cy="51" r="1.9" fill="#F6D36A"/><circle cx="59.6" cy="56" r="1.9" fill="#F6D36A"/><circle cx="65.8" cy="56" r="1.9" fill="#E0B64A"/><circle cx="62.5" cy="61" r="1.9" fill="#F6D36A"/><circle cx="57.9" cy="61" r="1.9" fill="#E0B64A"/><circle cx="63.7" cy="66" r="1.9" fill="#E0B64A"/><circle cx="52.7" cy="66" r="1.9" fill="#F6D36A"/><circle cx="49.0" cy="71" r="1.9" fill="#E0B64A"/><circle cx="67.8" cy="71" r="1.9" fill="#C8372D"/><circle cx="59.3" cy="76" r="1.9" fill="#F6D36A"/><circle cx="71.2" cy="76" r="1.9" fill="#C8372D"/><circle cx="66.3" cy="81" r="1.9" fill="#C8372D"/><circle cx="56.9" cy="81" r="1.9" fill="#F6D36A"/><circle cx="58.2" cy="86" r="1.9" fill="#E0B64A"/><circle cx="72.1" cy="86" r="1.9" fill="#E0B64A"/>
      <path d="M60 22l2 4.5 4.5.5-3.4 3 1 4.5-4.1-2.4-4.1 2.4 1-4.5-3.4-3 4.5-.5Z" fill="#F6C344"/>
      <path d="M32 100V88H88V100" fill="none" stroke="#D9B45A" stroke-width="2"/><path d="M36 100V86M42 100V86M48 100V86M54 100V86M60 100V86M66 100V86M72 100V86M78 100V86M84 100V86" stroke="#D9B45A" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  werribeePark: `<svg viewBox="0 0 120 120">
      <rect x="24" y="22" width="18" height="40" fill="#D2B48C"/><rect x="22" y="18" width="22" height="6" fill="#B8986C"/>
      <rect x="29" y="28" width="8" height="10" rx="4" fill="#7A6450"/>
      <path d="M40 46L76 38l36 8z" fill="#7C7F86"/>
      <rect x="14" y="46" width="98" height="44" fill="#DCC29A"/>
      <path d="M22 90v-14a6 6 0 0 1 12 0v14M42 90v-14a6 6 0 0 1 12 0v14M62 90v-14a6 6 0 0 1 12 0v14M82 90v-14a6 6 0 0 1 12 0v14" fill="#7A6450"/>
      <rect x="22" y="54" width="8" height="10" fill="#7A6450"/><rect x="44" y="54" width="8" height="10" fill="#7A6450"/><rect x="66" y="54" width="8" height="10" fill="#7A6450"/><rect x="88" y="54" width="8" height="10" fill="#7A6450"/>
      <ellipse cx="60" cy="100" rx="58" ry="12" fill="#A9C28A"/><ellipse cx="30" cy="99" rx="17" ry="5" fill="#C9CFC6"/><ellipse cx="88" cy="99" rx="17" ry="5" fill="#C9CFC6"/><g fill="#5E8C44"><ellipse cx="30" cy="96" rx="13" ry="4"/><ellipse cx="88" cy="96" rx="13" ry="4"/><ellipse cx="60" cy="108" rx="44" ry="4"/></g><g fill="#E0342C"><circle cx="21" cy="94" r="3"/><circle cx="27" cy="92" r="3"/><circle cx="33" cy="93" r="3"/><circle cx="39" cy="94" r="3"/><circle cx="24" cy="96" r="3"/><circle cx="36" cy="96" r="3"/><circle cx="30" cy="95" r="3"/><circle cx="79" cy="94" r="3"/><circle cx="85" cy="92" r="3"/><circle cx="91" cy="93" r="3"/><circle cx="97" cy="94" r="3"/><circle cx="82" cy="96" r="3"/><circle cx="94" cy="96" r="3"/><circle cx="88" cy="95" r="3"/><circle cx="20" cy="107" r="3"/><circle cx="26" cy="109" r="3"/><circle cx="32" cy="107" r="3"/><circle cx="38" cy="109" r="3"/><circle cx="44" cy="107" r="3"/><circle cx="50" cy="109" r="3"/><circle cx="56" cy="107" r="3"/><circle cx="62" cy="109" r="3"/><circle cx="68" cy="107" r="3"/><circle cx="74" cy="109" r="3"/><circle cx="80" cy="107" r="3"/><circle cx="86" cy="109" r="3"/><circle cx="92" cy="107" r="3"/><circle cx="98" cy="109" r="3"/></g></svg>`,
  donutVan: `<svg viewBox="0 0 120 120">
      <path d="M8 44c0-8 6-12 14-12h68c12 0 20 10 22 22v32H8z" fill="#FFFFFF" stroke="#C9CFD6" stroke-width="2"/>
      <path d="M8 74h104v14H8z" fill="#FBFAF6"/>
      <path d="M8 80h20a12 12 0 0 1 24 0h28a12 12 0 0 1 24 0h8v8H8z" fill="#3D86C6"/>
      <path d="M14 36h70v-6H14z" fill="#3D86C6"/>
      <path d="M12 30h76l-4 10H16z" fill="#FFFFFF" stroke="#C9CFD6" stroke-width="1.5"/>
      <path d="M20 30l-2 10h6l2-10zM32 30l-2 10h6l2-10zM44 30l-2 10h6l2-10zM56 30l-2 10h6l2-10zM68 30l-2 10h6l2-10zM80 30l-2 10h5l2-10z" fill="#3D86C6"/>
      <rect x="16" y="46" width="12" height="14" rx="2" fill="#B9D3E6"/>
      <rect x="32" y="46" width="34" height="14" rx="2" fill="#B9D3E6"/>
      <rect x="70" y="46" width="12" height="14" rx="2" fill="#B9D3E6"/>
      <path d="M88 44h8c6 0 10 5 11 12H88z" fill="#B9D3E6"/>
      <rect x="16" y="66" width="62" height="4" rx="2" fill="#3D86C6"/>
      <rect x="22" y="71" width="40" height="2.5" rx="1.2" fill="#3D86C6"/>
      <circle cx="40" cy="88" r="9" fill="#3A3A3A"/><circle cx="40" cy="88" r="3.5" fill="#C9C9C9"/>
      <circle cx="92" cy="88" r="9" fill="#3A3A3A"/><circle cx="92" cy="88" r="3.5" fill="#C9C9C9"/>
      <circle cx="108" cy="72" r="2.5" fill="#F2D06B"/>
      <ellipse cx="60" cy="102" rx="54" ry="4" fill="#D9D2C2"/></svg>`,
  pidapipo: `<svg viewBox="0 0 120 120">
      <path d="M44 56L30 14a4 4 0 0 1 7-3l17 43z" fill="#BFE3B4" opacity=".9"/>
      <defs><clipPath id="ppCup"><path d="M30 62h60l-6 42H36z"/></clipPath></defs>
      <g clip-path="url(#ppCup)">
        <rect x="28" y="60" width="64" height="46" fill="#F6E1E6"/>
        <path d="M28 60h64L60 82z" fill="#8A6656"/>
        <path d="M28 60v46h4L60 82zM92 60v46h-4L60 82z" fill="#A9D3A3"/>
        <path d="M60 82L44 106h32z" fill="#F2C8D3"/>
        <path d="M60 82L42 96 60 106 78 96z" fill="#FBF6F0"/>
      </g>
      <path d="M51 95c2-3 4 2 6-1s3 2 5-1 3 1 5-1" stroke="#7A5A4A" stroke-width="1.2" fill="none"/>
      <path d="M28 58h64v5H28z" fill="#FBF6F0"/>
      <path d="M30 60c-4-14 6-24 16-26 4-8 20-10 28-2 10 0 20 10 16 28z" fill="#D63A4C"/>
      <circle cx="48" cy="44" r="3" fill="#B92A3C"/><circle cx="70" cy="40" r="3.5" fill="#B92A3C"/><circle cx="80" cy="52" r="2.5" fill="#B92A3C"/><circle cx="40" cy="54" r="2" fill="#7A2030"/>
      <ellipse cx="60" cy="110" rx="26" ry="3" fill="#E5DCCB"/></svg>`,
  blackBurger: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="96" rx="52" ry="12" fill="#FFFFFF" stroke="#E3E0DA" stroke-width="2"/>
      <ellipse cx="60" cy="88" rx="32" ry="8" fill="#3B3B3F"/>
      <path d="M26 80c6-8 14-6 20-8 8 4 16-2 24 2 8-3 16 2 24 6l-2 6H28z" fill="#D9827A"/>
      <path d="M30 76c4-3 8-2 12-4M50 74c4 2 8 2 12 0M70 74c4 2 8 3 12 6" stroke="#F2C2B8" stroke-width="2" fill="none"/>
      <path d="M24 72c6-6 12 2 16-4 4 5 10-2 14 2 5-5 10 1 14-2 4 4 10-2 14 3 4-3 8 1 12 3l-2 4H26z" fill="#7FB069"/>
      <rect x="68" y="66" width="10" height="8" rx="2" fill="#E89A4A"/>
      <path d="M28 66c0-18 14-28 32-28s32 10 32 28z" fill="#3B3B3F"/>
      <path d="M40 50c6-6 14-8 22-8" stroke="#5A5A60" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="46" r="1" fill="#1E1E22"/><circle cx="58" cy="44" r="1" fill="#1E1E22"/><circle cx="66" cy="45" r="1" fill="#1E1E22"/><circle cx="72" cy="49" r="1" fill="#1E1E22"/><circle cx="56" cy="52" r="1" fill="#1E1E22"/>
      <g fill="#8E8FE0"><circle cx="64" cy="38" r="2.5"/><circle cx="68" cy="38" r="2.5"/><circle cx="66" cy="34.5" r="2.5"/></g>
      <g fill="#8E8FE0"><circle cx="20" cy="94" r="2"/><circle cx="23" cy="94" r="2"/><circle cx="21.5" cy="91.5" r="2"/></g>
      <g fill="#8E8FE0"><circle cx="98" cy="100" r="2"/><circle cx="101" cy="100" r="2"/><circle cx="99.5" cy="97.5" r="2"/></g></svg>`,
  dukesSign: `<svg viewBox="0 0 120 120">
      <rect x="14" y="22" width="92" height="76" rx="6" fill="#1E1E20"/>
      <rect x="18" y="26" width="84" height="68" rx="4" fill="none" stroke="#2E2E31" stroke-width="2"/>
      <path d="M36 44h42l-4 26-6 8H48l-6-8z" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M78 46h7l-2 13h-7" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/></svg>`,
  rosettaCup: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="78" rx="44" ry="18" fill="#1F1F22"/>
      <ellipse cx="60" cy="76" rx="38" ry="14" fill="none" stroke="#3A3A3E" stroke-width="2"/>
      <g transform="translate(60 0) scale(.78 1) translate(-60 0)"><path d="M90 52c14-2 16 18 2 18" fill="none" stroke="#1F1F22" stroke-width="7" stroke-linecap="round"/>
      <path d="M22 50h76c0 18-14 30-38 30S22 68 22 50z" fill="#1F1F22"/>
      <ellipse cx="60" cy="50" rx="38" ry="15" fill="#FFFFFF"/>
      <ellipse cx="60" cy="50" rx="35" ry="13" fill="#B97C4C"/>
      <ellipse cx="60" cy="50" rx="28" ry="10" fill="#8C5530"/>
      
      </g><path d="M18 96l64-8" stroke="#55565C" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="20" cy="96" rx="8" ry="4" fill="#55565C"/></svg>`,
  pancakeCream: `<svg viewBox="0 0 120 120">
      <rect x="10" y="62" width="100" height="40" rx="4" fill="#B98A5E"/>
      <path d="M10 70h100M10 80h100M10 90h100" stroke="#A67A50" stroke-width="1.2"/>
      <path d="M24 58h60l6 10H30z" fill="#FBF6F0"/>
      <ellipse cx="60" cy="78" rx="44" ry="18" fill="#E7A55A"/>
      <ellipse cx="60" cy="74" rx="44" ry="18" fill="#F2C27E"/>
      <ellipse cx="60" cy="74" rx="38" ry="14" fill="#EBAE62"/>
      <path d="M30 76c8 6 30 8 48 2" stroke="#D58B3E" stroke-width="2" fill="none" opacity=".7"/>
      <ellipse cx="62" cy="64" rx="20" ry="9" fill="#FFFFFF"/>
      <ellipse cx="62" cy="62" rx="16" ry="6" fill="#F7F4EE"/>
      <g fill="#6BAA4F"><rect x="56" y="58" width="3" height="3"/><rect x="62" y="56" width="3" height="3"/><rect x="66" y="60" width="3" height="3"/><rect x="59" y="62" width="3" height="3"/><rect x="70" y="57" width="3" height="3"/><rect x="52" y="61" width="3" height="3"/></g>
      <circle cx="64" cy="60" r="1.3" fill="#2E2E2E"/><circle cx="57" cy="57" r="1.3" fill="#2E2E2E"/></svg>`,
  croqueMadame: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="90" rx="52" ry="16" fill="#FFFFFF" stroke="#E3E0DA" stroke-width="2"/>
      <path d="M22 84l4-40c1-8 10-10 16-6l40 4c8 1 10 10 8 18l-4 26z" fill="#C98A4B"/>
      <path d="M28 82l3-34c1-6 8-7 12-4l36 3c6 1 7 7 6 13l-3 22z" fill="#F0D7A5"/>
      <path d="M26 84l60 2v4l-60-2z" fill="#C98A4B"/>
      <path d="M30 86c6 4 16 4 24 1s16 2 26 0" stroke="#F4E3B0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M40 40c4-12 22-16 34-10 14 2 18 18 10 26-6 10-24 12-36 6-10-4-12-14-8-22z" fill="#FFFFFF"/>
      <circle cx="58" cy="44" r="10" fill="#F2A33A"/><circle cx="55" cy="41" r="3" fill="#F8C878"/>
      <g fill="#3A3A3A"><circle cx="68" cy="36" r=".9"/><circle cx="72" cy="42" r=".9"/><circle cx="46" cy="48" r=".9"/><circle cx="74" cy="50" r=".9"/><circle cx="50" cy="38" r=".9"/></g>
      <path d="M92 70c4-6 10-4 12 0-2 4-8 6-12 0z" fill="#7FB069"/></svg>`,
  operator25: `<svg viewBox="0 0 120 120"><g transform="translate(60 60) scale(.8) translate(-60 -60)">
      <rect x="14" y="14" width="92" height="92" rx="12" fill="#2A2A2C"/>
      <rect x="19" y="19" width="82" height="82" rx="9" fill="#FFFFFF"/>
      <path d="M26 26h30v46H26v-14a6 6 0 0 0 0-12z" fill="#1E1E20"/>
      <path d="M64 26h30v20a6 6 0 0 0 0 12v14H64z" fill="#1E1E20"/>
      <rect x="44" y="58" width="32" height="12" rx="6" fill="#FFFFFF"/>
      <rect x="58" y="26" width="4" height="34" fill="#FFFFFF"/>
      <rect x="26" y="78" width="68" height="14" fill="#FFFFFF"/>
      <g fill="#1E1E20"><rect x="26" y="80" width="6" height="9"/><rect x="34" y="80" width="6" height="9"/><rect x="42" y="80" width="5" height="9"/><rect x="49" y="80" width="6" height="9"/><rect x="57" y="80" width="6" height="9"/><rect x="65" y="80" width="5" height="9"/><rect x="72" y="80" width="6" height="9"/><rect x="80" y="80" width="6" height="9"/><rect x="88" y="80" width="6" height="9"/></g>
      <g fill="#FFFFFF"><rect x="28" y="82" width="2" height="5"/><rect x="36" y="82" width="2" height="2"/><rect x="51" y="82" width="2" height="2"/><rect x="59" y="82" width="2" height="5"/><rect x="74" y="82" width="2" height="5"/></g></g></svg>`,
  pitaWrap: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="88" rx="54" ry="22" fill="#1F3F7A"/>
      <ellipse cx="60" cy="86" rx="46" ry="17" fill="#2B529A"/>
      <path d="M30 64L58 30l46 64z" fill="#C9A274"/>
      <path d="M30 64L58 30l6 8-28 32z" fill="#B48C5E"/>
      <ellipse cx="40" cy="44" rx="22" ry="14" transform="rotate(-50 40 44)" fill="#F2DDB0"/>
      <ellipse cx="41" cy="44" rx="17" ry="10" transform="rotate(-50 41 44)" fill="#B97A4A"/>
      <path d="M30 50c2-10 10-18 18-20" stroke="#8C5530" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M30 38c4-8 12-10 16-6-2 6-10 10-16 6z" fill="#5E9E48"/>
      <path d="M36 54c2-8 10-12 16-10-2 6-10 12-16 10z" fill="#6BAA4F"/>
      <path d="M28 46c6-2 12-10 14-16" stroke="#C98BB0" stroke-width="2.2" fill="none"/>
      <rect x="40" y="38" width="14" height="4" rx="2" fill="#F7E6A8" transform="rotate(-50 47 40)"/>
      <rect x="34" y="44" width="12" height="4" rx="2" fill="#F7E6A8" transform="rotate(-35 40 46)"/>
      <path d="M80 74c2-3 6-3 8 0-2 3-6 3-8 0z" fill="#3A3A3A"/></svg>`,
  codaScallop: `<svg viewBox="0 0 120 120">
      <defs><clipPath id="cdSh"><path d="M60 104C26 104 8 78 10 54C12 28 34 12 60 12C86 12 108 28 110 54C112 78 94 104 60 104Z"/></clipPath></defs>
      <ellipse cx="60" cy="106" rx="44" ry="6" fill="#E6DAC4"/>
      <path d="M60 104C26 104 8 78 10 54C12 28 34 12 60 12C86 12 108 28 110 54C112 78 94 104 60 104Z" fill="#F7EEE2"/>
      <g clip-path="url(#cdSh)"><path d="M60 108L-18.8 94.4" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L-15.8 82.4" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L-10.9 71.0" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L-4.4 60.5" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L3.7 51.1" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L13.2 43.1" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L23.8 36.7" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L35.2 31.9" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L47.3 29.0" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L59.6 28.0" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L72.0 28.9" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L84.0 31.7" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L95.5 36.3" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L106.2 42.7" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L115.7 50.6" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L123.9 59.9" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L130.6 70.3" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L135.5 81.6" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 108L138.7 93.6" stroke="#E8955A" stroke-width="3.2" opacity=".8"/><path d="M60 104C26 104 8 78 10 54C12 28 34 12 60 12C86 12 108 28 110 54C112 78 94 104 60 104Z" fill="none" stroke="#E8955A" stroke-width="7" opacity=".85"/></g>
      <path d="M46 98h28l5 9H41z" fill="#EEDCC8"/><ellipse cx="60" cy="58" rx="35" ry="32" fill="#EFD7A6"/>
      <ellipse cx="61" cy="59" rx="24" ry="21" fill="#F9F0D8"/>
      <ellipse cx="34" cy="72" rx="7" ry="4" fill="#D79B55" opacity=".6"/><ellipse cx="88" cy="46" rx="6" ry="3.5" fill="#D79B55" opacity=".6"/><ellipse cx="70" cy="88" rx="8" ry="3" fill="#D79B55" opacity=".5"/>
      <g fill="#3A3330"><circle cx="53" cy="50" r="2"/><circle cx="60" cy="46" r="1.8"/><circle cx="67" cy="50" r="2"/><circle cx="56" cy="56" r="1.6"/><circle cx="49" cy="58" r="1.5"/><circle cx="64" cy="44" r="1.4"/><circle cx="71" cy="55" r="1.5"/></g>
      <g fill="#C0392B"><circle cx="57" cy="50" r="1.2"/><circle cx="63" cy="54" r="1.2"/></g>
      <g fill="#5DAE3B"><rect x="58" y="53" width="5" height="4" rx="1"/><rect x="64" y="57" width="5" height="4" rx="1"/><rect x="53" y="60" width="5" height="4" rx="1"/><rect x="60" y="62" width="4.5" height="4" rx="1"/><rect x="68" y="63" width="4" height="3.5" rx="1"/><rect x="72" y="51" width="4" height="3.5" rx="1"/></g>
      <g fill="#8BCB5E"><rect x="60" y="58" width="4" height="3" rx="1"/><rect x="66" y="61" width="3.5" height="3" rx="1"/></g></svg>`,
  flourFinancier: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <ellipse cx="60" cy="90" rx="46" ry="12" fill="#F7F2E8"/><ellipse cx="60" cy="88" rx="40" ry="9" fill="#FFFDF8"/>
      <path d="M22 86l4-14h30l3 14z" fill="#C98A3E"/><path d="M26 72h30l-1 4H25z" fill="#E2AE5E"/><path d="M27 80h28" stroke="#B57530" stroke-width="1.2"/>
      <path d="M62 88l3-15h30l3 15z" fill="#B87835"/><path d="M65 73h30l-.8 4H64.2z" fill="#D69A4C"/>
      <path d="M70 75l4-1M78 76l4-2M86 75l4-1" stroke="#F5E3BD" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M40 74l4-16h32l4 16z" fill="#D9A050"/><path d="M44 58h32l-1 4.5H43z" fill="#EDC27A"/>
      <path d="M48 66c3-2 6 2 9 0s6 2 9 0 6 2 8 0" stroke="#8C4A2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="58" cy="54" r="3.4" fill="#D8435A"/><path d="M58 50.6c1-2 3-3 5-3" stroke="#5E8C46" stroke-width="1.4" fill="none"/>
      <path d="M46 61l2-1" stroke="#FFF3D9" stroke-width="2" stroke-linecap="round"/></svg>`,
  phinMagic: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="34" ry="5" fill="#E6DAC4"/>
      <path d="M38 50h44l-5 52a4 4 0 0 1-4 3H47a4 4 0 0 1-4-3z" fill="#F4F1EA" opacity=".6"/>
      <path d="M41.5 78h37l-2.3 24a4 4 0 0 1-4 3H47.8a4 4 0 0 1-4-3z" fill="#5A3322"/>
      <path d="M40 64h40l-1.5 15c-6 2-12-1-18 1s-12-1-18.5 0z" fill="#E9D3B0"/>
      <path d="M39 56h42l-.8 9H39.8z" fill="#F7E9D2"/>
      <path d="M38 50h44l-5 52a4 4 0 0 1-4 3H47a4 4 0 0 1-4-3z" fill="none" stroke="#C9CFD6" stroke-width="2"/>
      <path d="M44 58l3 40" stroke="#FFFFFF" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>
      <path d="M30 50h60v-4H30z" fill="#B9BEC4"/><ellipse cx="60" cy="46" rx="30" ry="3" fill="#D3D7DC"/>
      <path d="M44 46V24h32v22z" fill="#C7CCD2"/><path d="M44 24h32v4H44z" fill="#DDE1E5"/>
      <path d="M50 30v12M56 30v12M62 30v12M68 30v12" stroke="#AEB4BB" stroke-width="1.4"/>
      <path d="M48 24c0-6 24-6 24 0" fill="#B9BEC4"/><circle cx="60" cy="16" r="3" fill="#B9BEC4"/>
      <path d="M58 51v5M62 52v3" stroke="#5A3322" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M88 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F2C94C"/><path d="M28 22l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z" fill="#F2C94C"/></svg>`,
  toneTiger: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="44" ry="5" fill="#E6DAC4"/>
      <path d="M34 40h40l-4 60a5 5 0 0 1-5 4H43a5 5 0 0 1-5-4z" fill="#FBF7EF" stroke="#DCCFB8" stroke-width="1.8"/>
      <path d="M32 34h44l-1 7H33z" fill="#EDE6D8"/><path d="M34 30h40a3 3 0 0 1 3 3v2H31v-2a3 3 0 0 1 3-3z" fill="#F7F2E8"/>
      <path d="M35.5 56h37l-1.8 26h-33.4z" fill="#F09A2E"/>
      <path d="M38 58l6 7-5 4M50 57l3 9-4 6M62 57l-3 9 4 6M71 58l-5 7 4 5M40 80l5-5M68 80l-5-5" stroke="#2E2420" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="91" cy="92" rx="13" ry="4.5" fill="#C9A23A"/><path d="M78 84v8h26v-8z" fill="#D9B44A"/>
      <ellipse cx="91" cy="84" rx="13" ry="4.5" fill="#E8C866"/><path d="M85 84l3-2 3 2 3-2" stroke="#B5852A" stroke-width="1.4" fill="none"/>
      <path d="M44 22c-3-4 3-6 0-10M54 22c-3-4 3-6 0-10M64 22c-3-4 3-6 0-10" stroke="#D3C5AE" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  secondipity: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <rect x="20" y="64" width="54" height="36" rx="4" fill="#3E3A38"/>
      <circle cx="47" cy="66" r="22" fill="#6B6560"/><circle cx="47" cy="66" r="17" fill="#8A847E"/>
      <circle cx="47" cy="66" r="11" fill="#3E2A20"/><circle cx="43" cy="63" r="2" fill="#7A5236"/><circle cx="50" cy="68" r="2" fill="#7A5236"/><circle cx="45" cy="70" r="1.6" fill="#7A5236"/>
      <path d="M58 40l8-18h14l-4 18z" fill="#B0AAA4"/><path d="M60 44h18v-4H58z" fill="#6B6560"/>
      <rect x="64" y="44" width="8" height="10" fill="#6B6560"/>
      <rect x="24" y="92" width="46" height="4" rx="2" fill="#2A2725"/>
      <path d="M26 100v4M68 100v4" stroke="#2A2725" stroke-width="3"/>
      <path d="M80 102c-2-14 6-22 16-22s18 8 16 22z" fill="#D9A15A"/>
      <path d="M86 88c3 2 6 2 9 0M90 95c3 2 6 2 9 0M98 88c2 1 4 1 6 0" stroke="#F2D29A" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M80 102h32" stroke="#B7803F" stroke-width="2"/></svg>`,
  onigiriCoffee: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M70 36h30l-4 64a4 4 0 0 1-4 4H78a4 4 0 0 1-4-4z" fill="#FBF7EF"/>
      <path d="M67 30h36v6H67z" fill="#F0E9DC"/><path d="M70 26h30l3 4H67z" fill="#E4DACA"/>
      <path d="M71 56h28l-1.5 24h-25z" fill="#9A6A48"/><path d="M78 64h14v8H78z" fill="#F4E9D6"/>
      <path d="M22 100c-6 0-8-5-5-10l20-34c3-5 9-5 12 0l20 34c3 5 1 10-5 10z" fill="#FFFFFF"/>
      <path d="M22 100c-6 0-8-5-5-10l20-34c3-5 9-5 12 0l20 34c3 5 1 10-5 10z" fill="none" stroke="#E2DED6" stroke-width="2"/>
      <path d="M31 84h24v16H31z" fill="#2F3A2E"/><path d="M31 84h24v3H31z" fill="#3E4D3C"/>
      <circle cx="35" cy="72" r=".9" fill="#E7E2D8"/><circle cx="48" cy="68" r=".9" fill="#E7E2D8"/><circle cx="52" cy="76" r=".9" fill="#E7E2D8"/><circle cx="40" cy="64" r=".9" fill="#E7E2D8"/>
      <circle cx="43" cy="60" r="3" fill="#E35D6A"/></svg>`,
  latteArt: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <ellipse cx="58" cy="66" rx="46" ry="36" fill="#EDE6DA"/><ellipse cx="58" cy="64" rx="40" ry="31" fill="#F8F4EC"/>
      <path d="M93 56c10-2 14 8 6 14" stroke="#F1ECE2" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="58" cy="62" r="28" fill="#FFFFFF"/><circle cx="58" cy="62" r="24" fill="#9A6440"/>
      <circle cx="58" cy="62" r="24" fill="none" stroke="#B57A50" stroke-width="2"/>
      <path d="M58 82V44" stroke="#F7EBDA" stroke-width="2" stroke-linecap="round"/>
      <g fill="#F7EBDA"><ellipse cx="58" cy="74" rx="12" ry="4.2"/><ellipse cx="58" cy="66" rx="10.5" ry="3.8"/><ellipse cx="58" cy="58.5" rx="8.5" ry="3.4"/><ellipse cx="58" cy="52" rx="6.5" ry="3"/><circle cx="58" cy="46" r="3.6"/></g>
      <path d="M46 74c4-2 20-2 24 0M48 66c4-2 16-2 20 0M51 58.5c3-1.6 11-1.6 14 0" stroke="#9A6440" stroke-width="1" fill="none"/></svg>`,
  bottariBundle: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M24 100c-6-22 4-46 36-46s42 24 36 46z" fill="#F2A7B4"/>
      <path d="M30 100c-3-16 4-36 30-38" stroke="#F7C5CE" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M24 100h72" stroke="#D9808F" stroke-width="3"/>
      <path d="M58 56c-14-4-22-20-12-26 8-4 12 10 14 22" fill="#E58B9C"/>
      <path d="M62 56c14-4 22-20 12-26-8-4-12 10-14 22" fill="#E07A8D"/>
      <ellipse cx="60" cy="56" rx="7" ry="5.5" fill="#D06A7E"/>
      <path d="M56 60l-8 14M64 60l8 14" stroke="#D06A7E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="84" r="2" fill="#FFE3E8"/><circle cx="78" cy="80" r="2" fill="#FFE3E8"/><circle cx="56" cy="90" r="2" fill="#FFE3E8"/><circle cx="70" cy="94" r="1.6" fill="#FFE3E8"/>
      <path d="M92 92l8-8 8 8-8 8z" fill="#C9853E"/><path d="M96 92l4-4 4 4-4 4z" fill="#E0A55A"/></svg>`,
  regularsLane: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <rect x="14" y="16" width="70" height="86" fill="#B4553E"/>
      <g stroke="#E2BFA8" stroke-width="1.3"><path d="M14 26h70M14 36h70M14 46h70M14 56h70M14 66h70M14 76h70M14 86h70M14 96h70"/>
        <path d="M30 16v10M54 16v10M78 16v10M20 26v10M42 26v10M66 26v10M30 36v10M54 36v10M78 36v10M20 46v10M66 46v10M30 56v10M78 56v10M20 66v10M78 76v10M20 86v10M78 86v10"/></g>
      <rect x="36" y="48" width="30" height="54" rx="2" fill="#3A2B24"/>
      <rect x="40" y="52" width="22" height="26" rx="1.5" fill="#F2D89A"/><path d="M51 52v26M40 65h22" stroke="#3A2B24" stroke-width="1.6"/>
      <path d="M32 44h38l-4-8H36z" fill="#2E3B33"/>
      <path d="M86 58h24l-3 42a3 3 0 0 1-3 3H92a3 3 0 0 1-3-3z" fill="#F4F1EA" opacity=".7"/>
      <path d="M88 78h20l-1.6 22a3 3 0 0 1-3 3H92.6a3 3 0 0 1-3-3z" fill="#6A3E28"/>
      <path d="M87 64h22l-.9 14H87.9z" fill="#F4EBDD"/>
      <rect x="91" y="68" width="6" height="6" rx="1" fill="#E8F2F6"/><rect x="99" y="70" width="6" height="6" rx="1" fill="#E8F2F6"/>
      <path d="M86 58h24l-3 42a3 3 0 0 1-3 3H92a3 3 0 0 1-3-3z" fill="none" stroke="#C9CFD6" stroke-width="1.8"/></svg>`,
  okoMatcha: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M30 36h44l-5 64a4 4 0 0 1-4 4H39a4 4 0 0 1-4-4z" fill="#F4F1EA" opacity=".55"/>
      <path d="M33.5 72h37l-2.6 28a4 4 0 0 1-4 4H40.1a4 4 0 0 1-4-4z" fill="#F6F1E6"/>
      <path d="M32 46h40l-2 27c-6 3-12-2-18 1s-12-2-18 0z" fill="#7FAE58"/>
      <path d="M32 46h40l-.5 6c-6 2-12-1-19.5 1s-14-1-20 0z" fill="#9BC473"/>
      <rect x="40" y="56" width="9" height="8" rx="2" fill="#E9F3EC"/><rect x="54" y="54" width="10" height="9" rx="2" fill="#E9F3EC"/>
      <path d="M30 36h44l-5 64a4 4 0 0 1-4 4H39a4 4 0 0 1-4-4z" fill="none" stroke="#C9CFD6" stroke-width="2"/>
      <path d="M58 40l8-28" stroke="#2F6B45" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M36 44l3 52" stroke="#FFFFFF" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>
      <path d="M86 98c-4-10-2-22 8-26 10 4 12 16 8 26z" fill="#E4CFA6"/>
      <path d="M88 72v-8a6 6 0 0 1 12 0v8" fill="#C7A877"/>
      <path d="M90 76l2 20M94 75v22M98 76l-2 20" stroke="#C7A877" stroke-width="1.3"/></svg>`,
  bbqTray: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="52" ry="5" fill="#E6DAC4"/>
      <path d="M8 66h104l-6 34H14z" fill="#C4CAD1"/><path d="M8 66h104l-1 4H9z" fill="#E1E5EA"/>
      <path d="M12 70h96l-4 26H16z" fill="#F3E7C9"/>
      <path d="M16 72l-2 22h18l2-22z" fill="#F7F1E4"/><path d="M14 94c4-1 14-1 18 0" stroke="#E0D2B4" stroke-width="2"/>
      <g><path d="M36 92l6-24h11l-5 24z" fill="#6E3424"/><path d="M42 68h11l-1 4H41z" fill="#2E1A14"/><path d="M38 86h10" stroke="#E7A07D" stroke-width="2"/>
        <path d="M48 92l6-24h11l-5 24z" fill="#7A3B28"/><path d="M54 68h11l-1 4H53z" fill="#2E1A14"/><path d="M50 86h10" stroke="#E7A07D" stroke-width="2"/></g>
      <path d="M68 92c0-10 6-18 18-20 12 2 16 10 14 20z" fill="#9C4B2A"/>
      <path d="M74 80h22M72 86h26" stroke="#C26B3E" stroke-width="2"/>
      <path d="M74 74v18M82 72v20M90 72v20" stroke="#F3E3CB" stroke-width="2.2"/>
      <ellipse cx="102" cy="94" rx="6" ry="3" fill="#8DB45A"/><ellipse cx="94" cy="96" rx="5" ry="2.5" fill="#A4C870"/>
      <path d="M30 42c-3-5 3-7 0-12M44 42c-3-5 3-7 0-12M80 42c-3-5 3-7 0-12" stroke="#B9AFA3" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M58 58l6-14 6 14z" fill="#D94A3A"/><path d="M64 44v-4" stroke="#6B5A4A" stroke-width="1.5"/></svg>`,
  laksaBowl: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M44 30c-3-5 3-8 0-13M60 28c-3-5 3-8 0-13M76 30c-3-5 3-8 0-13" stroke="#B9AFA3" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M12 62h96c0 22-20 38-48 38S12 84 12 62z" fill="#F6F1E6"/>
      <path d="M20 74c10 14 70 14 80 0" stroke="#3E7E9E" stroke-width="2.4" fill="none"/>
      <path d="M30 84l4 1M44 89h4M72 89h4M86 84l-4 1" stroke="#3E7E9E" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="62" rx="48" ry="12" fill="#E9E2D4"/>
      <ellipse cx="60" cy="62" rx="43" ry="9.5" fill="#E8742E"/>
      <path d="M26 60c6 3 12-3 18 0s12 3 18 0 12-3 18 0 10 2 14 0" stroke="#F6C04E" stroke-width="2.2" fill="none"/>
      <path d="M30 66c6 2 12-2 18 0s12 2 18 0 12-2 18 0" stroke="#F6C04E" stroke-width="2" fill="none"/>
      <g><path d="M36 56c-6 0-9 5-6 8 3 2 8 0 10-3" stroke="#F28A6C" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M78 58c6 0 9 5 6 8-3 2-8 0-10-3" stroke="#F28A6C" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
      <ellipse cx="58" cy="60" rx="8" ry="6" fill="#FFF8EC"/><ellipse cx="58" cy="60.5" rx="4" ry="3.2" fill="#F5B53A"/>
      <rect x="44" y="62" width="8" height="7" rx="2" fill="#D9A045"/><rect x="66" y="62" width="8" height="7" rx="2" fill="#D9A045"/>
      <path d="M48 56l4-3M70 55l4 3M86 62l4-2" stroke="#4E8A3A" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="92" cy="59" r="2" fill="#C8352A"/>
      <path d="M100 30l-28 34M106 34l-28 32" stroke="#3A2C24" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bandakChicken: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="102" rx="52" ry="6" fill="#E6DAC4"/>
      <ellipse cx="60" cy="80" rx="52" ry="20" fill="#AEB6BF"/><ellipse cx="60" cy="78" rx="50" ry="18" fill="#D5DAE0"/><ellipse cx="60" cy="79" rx="43" ry="13" fill="#C4CAD1"/>
      <path d="M22 78l10-18 30-6 34 8 4 18-20 10H34z" fill="#EBDDBE"/><path d="M62 54l34 8-6 4-30-8z" fill="#D9C79F"/>
      <g><path d="M30 82c-4-9 4-18 14-16 9 2 12 12 6 18-5 5-16 5-20-2z" fill="#C9782E"/><path d="M48 70l10-8" stroke="#F6EBD6" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="61" r="3.2" fill="#F6EBD6"/></g>
      <g><path d="M70 86c-6-6-2-17 8-18 10-1 15 8 11 15-4 6-14 8-19 3z" fill="#C06D26"/><path d="M86 72l10-9" stroke="#F6EBD6" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="62" r="3.2" fill="#F6EBD6"/></g>
      <path d="M46 86c-2-10 6-18 16-16s14 12 8 18c-6 5-20 6-24-2z" fill="#D88B36"/>
      <g fill="#A85A1E"><circle cx="36" cy="76" r="1.5"/><circle cx="44" cy="80" r="1.3"/><circle cx="56" cy="78" r="1.5"/><circle cx="62" cy="84" r="1.3"/><circle cx="76" cy="76" r="1.5"/><circle cx="82" cy="82" r="1.3"/></g>
      <g fill="#4E8A3A"><circle cx="40" cy="79" r=".9"/><circle cx="58" cy="81" r=".9"/><circle cx="79" cy="79" r=".9"/><circle cx="52" cy="76" r=".9"/></g>
      <circle cx="30" cy="34" r="12" fill="#F6D94A"/><circle cx="30" cy="34" r="9" fill="#FBEA8A"/>
      <path d="M30 26v16M22 34h16M24.5 28.5l11 11M35.5 28.5l-11 11" stroke="#F6D94A" stroke-width="1.3"/>
      <circle cx="92" cy="32" r="10" fill="#B9BFC6"/><circle cx="92" cy="32" r="7.5" fill="#6B4A2E"/>
      <g fill="#2A1C12"><circle cx="89.5" cy="30" r="1.1"/><circle cx="94" cy="33" r="1.1"/><circle cx="91" cy="35.5" r=".9"/><circle cx="95" cy="29" r=".8"/></g>
</svg>`,
  thaiTown: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="48" ry="5" fill="#E6DAC4"/>
      <path d="M8 20c16 12 32 14 52 8s36-4 52 8" stroke="#5A4A3E" stroke-width="1.3" fill="none"/>
      <g fill="#F8D66A"><circle cx="18" cy="27" r="3.4"/><circle cx="32" cy="32" r="3.4"/><circle cx="46" cy="31" r="3.4"/><circle cx="60" cy="28" r="3.4"/><circle cx="74" cy="25" r="3.4"/><circle cx="88" cy="26" r="3.4"/><circle cx="102" cy="31" r="3.4"/></g>
      <path d="M14 66h92c0 20-18 36-46 36S14 86 14 66z" fill="#2F6E7B"/>
      <path d="M22 76c10 12 66 12 76 0" stroke="#E3B84B" stroke-width="2.4" fill="none"/>
      <path d="M24 84l3 2M34 89l3 1M50 92h3M68 92h3M84 89l3-1M94 84l-3 2" stroke="#E3B84B" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="66" rx="46" ry="11" fill="#E6A34A"/>
      <ellipse cx="60" cy="65" rx="40" ry="8" fill="#F0BD62"/>
      <ellipse cx="46" cy="63" rx="7" ry="3.6" fill="#F28A6C"/><ellipse cx="72" cy="66" rx="7" ry="3.6" fill="#F28A6C"/>
      <path d="M40 63c2-1 4 1 6 0M66 66c2-1 4 1 6 0" stroke="#FFF1E2" stroke-width="1.3" fill="none"/>
      <path d="M56 58l6 4-6 2-4-4z" fill="#4E8A3A"/><path d="M80 60l5 3-5 2-3-3z" fill="#5C9A44"/><path d="M30 66l5-3 1 4-5 1z" fill="#4E8A3A"/>
      <path d="M88 62c2-6 8-8 10-6" stroke="#D93A2E" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="68" r="2.6" fill="#F7E7B4"/><circle cx="36" cy="70" r="2.2" fill="#F7E7B4"/>
      <path d="M94 40l-24 26M100 44l-24 24" stroke="#C49A6C" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  foremostCoffee: `<svg viewBox="0 0 120 120">
      <path d="M46 52L34 14l8 6 4-8 10 38z" fill="#6FA552"/>
      <path d="M40 20l10 32" stroke="#4E8A3A" stroke-width="1.5"/>
      <path d="M56 50L54 18l6 6 6-6-2 32z" fill="#86BA66"/>
      <path d="M30 46h60l-5 58H35z" fill="#F4F1EA" opacity=".55"/>
      <path d="M34.5 80h51L84 101a4 4 0 0 1-4 3H40a4 4 0 0 1-4-3z" fill="#4A1F35"/>
      <path d="M34.5 80h51l-.4 5H35z" fill="#6E2A45"/>
      <path d="M31.5 52h57l-3 30c-6 3-12-2-17 1s-12-2-17 0-11-2-17 1z" fill="#EBCB98"/>
      <rect x="44" y="58" width="10" height="9" rx="2" fill="#F7E6C6"/><rect x="62" y="56" width="11" height="10" rx="2" fill="#F7E6C6"/><rect x="52" y="68" width="10" height="9" rx="2" fill="#F7E6C6"/>
      <path d="M31 50c8-4 14 2 20-1 6 3 12-2 18 1 6-3 12 2 20 0v4H31z" fill="#F3DEB4"/>
      <path d="M30 46h60l-5 58H35z" fill="none" stroke="#C9CFD6" stroke-width="2"/>
      <path d="M37 54l3 44" stroke="#FFFFFF" stroke-width="2.5" opacity=".7" stroke-linecap="round"/>
      <ellipse cx="60" cy="108" rx="30" ry="3" fill="#D9D2C2"/></svg>`,
  townHall: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <path d="M12 52L16 44H44L46 52zM74 52L76 44H104L108 52z" fill="#6E7682"/>
      <path d="M12 52V46L19 41L26 46V52zM94 52V46L101 41L108 46V52z" fill="#5E6672"/>
      <rect x="12" y="52" width="96" height="50" fill="#E9DABB"/>
      <rect x="12" y="52" width="96" height="4" fill="#D3BE95"/><rect x="12" y="74" width="96" height="2.5" fill="#D3BE95"/>
      <g fill="#7D8FA0"><path d="M17 70v-8a3 3 0 0 1 6 0v8zM28 70v-8a3 3 0 0 1 6 0v8zM86 70v-8a3 3 0 0 1 6 0v8zM97 70v-8a3 3 0 0 1 6 0v8z"/>
        <path d="M17 94v-11a3 3 0 0 1 6 0v11zM28 94v-11a3 3 0 0 1 6 0v11zM86 94v-11a3 3 0 0 1 6 0v11zM97 94v-11a3 3 0 0 1 6 0v11z"/></g>
      <rect x="47" y="26" width="26" height="76" fill="#EEE1C6"/>
      <rect x="47" y="26" width="26" height="3.5" fill="#D3BE95"/><rect x="47" y="46" width="26" height="2.5" fill="#D3BE95"/>
      <path d="M46 26L50 14Q60 9 70 14L74 26z" fill="#6E7682"/>
      <path d="M50 14Q60 9 70 14" stroke="#4F5661" stroke-width="1.4" fill="none"/>
      <rect x="56" y="5" width="8" height="8" fill="#E3D3B1"/><path d="M55 5h10l-5-4z" fill="#5E6672"/>
      <path d="M60 1V-6" stroke="#6B5A4A" stroke-width="1"/>
      <circle cx="60" cy="37" r="7.5" fill="#FBF6EC" stroke="#B7A27A" stroke-width="1.6"/>
      <path d="M60 37V32.5M60 37l3.2 2" stroke="#5A4636" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M53 62v-7a3 3 0 0 1 6 0v7zM61 62v-7a3 3 0 0 1 6 0v7z" fill="#7D8FA0"/>
      <rect x="40" y="70" width="40" height="5" fill="#DCC9A3"/>
      <path d="M42 66v4M46 66v4M50 66v4M54 66v4M58 66v4M62 66v4M66 66v4M70 66v4M74 66v4M78 66v4" stroke="#C7B188" stroke-width="1.3"/>
      <rect x="40" y="65" width="40" height="1.6" fill="#C7B188"/>
      <rect x="38" y="75" width="44" height="27" fill="#F3E8D2"/>
      <g fill="#9C8466"><path d="M44 102V86a4 4 0 0 1 8 0v16zM56 102V86a4 4 0 0 1 8 0v16zM68 102V86a4 4 0 0 1 8 0v16z"/></g>
      <g fill="#E6D6B6"><rect x="39" y="77" width="4" height="25"/><rect x="52" y="77" width="4" height="25"/><rect x="64" y="77" width="4" height="25"/><rect x="77" y="77" width="4" height="25"/></g>
      <rect x="36" y="75" width="48" height="3" fill="#D3BE95"/>
      <path d="M60 -6h7l-1.5 2 1.5 2h-7z" fill="#3E6FA8"/></svg>`,
  centrePlace: `<svg viewBox="0 0 120 120">
      <path d="M44 34H76V88H44z" fill="#F6E7C4"/>
      <path d="M50 46H70V88H50z" fill="#FBF3DE"/><path d="M50 74H70V88H50z" fill="#E4D6BC"/>
      <path d="M8 8L44 34V88L8 112z" fill="#D8C7AC"/>
      <path d="M112 8L76 34V88L112 112z" fill="#CDBA9C"/>
      <path d="M8 112L44 88H76L112 112z" fill="#B5AA9A"/>
      <path d="M40 91H80M32 96.5H88M22 103H98M14 109H106" stroke="#CFC6B8" stroke-width="1.2"/>
      <path d="M14 40L40 52V60L14 50z" fill="#C85A46"/>
      <path d="M18 41.8v10M24 44.5v10.3M30 47.3v10.6M36 50v10.4" stroke="#F4E3CF" stroke-width="2.2"/>
      <path d="M16 54L38 63V84L16 96z" fill="#F2C46A"/>
      <path d="M19 58L35 64.5V82L19 91z" fill="#FBE3A2"/>
      <path d="M22 70l8 3M22 75l8 3" stroke="#B57A3A" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="34" y="84" width="8" height="12" rx="1" fill="#3F3A36"/><path d="M36 88h4M36 91h3" stroke="#F4E3CF" stroke-width="1"/>
      <g transform="rotate(14 92 50)"><rect x="82" y="34" width="10" height="13" fill="#6FA8C9"/><rect x="94" y="38" width="9" height="11" fill="#E77FA0"/>
        <rect x="83" y="50" width="12" height="9" fill="#F2C94C"/><rect x="97" y="52" width="8" height="12" fill="#8CC269"/>
        <rect x="85" y="62" width="9" height="10" fill="#FBF6EC"/><path d="M87 66h5M87 68.5h4" stroke="#8B6A55" stroke-width="1"/></g>
      <path d="M80 70L106 78V90L80 84z" fill="#7A4B36"/><path d="M83 73.5L103 79.5" stroke="#F2C46A" stroke-width="1.4"/>
      <rect x="86" y="15" width="18" height="7" rx="1.2" fill="#2F5E8E" transform="rotate(-24 95 18)"/>
      <path d="M89 20.5l13-5.8" stroke="#FBF6EC" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M12 16Q60 40 108 16M18 27Q60 46 102 27" stroke="#6B5A4A" stroke-width="0.8" fill="none"/>
      <g fill="#F7D46B"><circle cx="24" cy="22" r="2"/><circle cx="40" cy="27.6" r="2"/><circle cx="60" cy="28" r="2"/><circle cx="80" cy="27.6" r="2"/><circle cx="96" cy="22" r="2"/>
        <circle cx="30" cy="32" r="1.8"/><circle cx="46" cy="35.6" r="1.8"/><circle cx="74" cy="35.6" r="1.8"/><circle cx="90" cy="32" r="1.8"/></g>
      <ellipse cx="52" cy="102" rx="9" ry="2.5" fill="#9F9485"/>
      <ellipse cx="52" cy="94" rx="9" ry="2.6" fill="#FBF6EC"/><path d="M52 96.5V102" stroke="#6B5A4A" stroke-width="1.6"/>
      <rect x="47" y="90" width="3.5" height="4" rx="0.8" fill="#C9A27C"/><rect x="54" y="90.5" width="3.2" height="3.5" rx="0.8" fill="#FBF6EC" stroke="#C9A27C" stroke-width="0.8"/>
      <path d="M40 98h5v8M40 98v8M64 98h5v8M69 98v8" stroke="#6B5A4A" stroke-width="1.5" fill="none"/>
      <path d="M39 98h7M63 98h7" stroke="#C85A46" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  brunswickSt: `<svg viewBox="0 0 120 120">
      <rect x="4" y="96" width="112" height="14" fill="#A8A29A"/><path d="M4 102H116M4 106H116" stroke="#8E877E" stroke-width="1"/>
      <rect x="4" y="92" width="112" height="4" fill="#D9CFC0"/>
      <path d="M8 34H42V28Q25 20 8 28z" fill="#5E9C95"/><rect x="8" y="34" width="34" height="58" fill="#6FAAA2"/>
      <path d="M42 30H78V24H72V20H48V24H42z" fill="#D9A83C"/><rect x="42" y="30" width="36" height="62" fill="#E5B955"/>
      <path d="M78 36H112V30L95 24L78 30z" fill="#C86A4D"/><rect x="78" y="36" width="34" height="56" fill="#D87C5C"/>
      <g fill="#FBF3DE"><path d="M13 54V43a4 4 0 0 1 8 0v11zM28 54V43a4 4 0 0 1 8 0v11zM48 54V40a4 4 0 0 1 8 0v14zM64 54V40a4 4 0 0 1 8 0v14zM83 54V45a4 4 0 0 1 8 0v9zM98 54V45a4 4 0 0 1 8 0v9z"/></g>
      <g fill="#7FA6C2"><path d="M14.5 53V43.5a2.5 2.5 0 0 1 5 0V53zM29.5 53V43.5a2.5 2.5 0 0 1 5 0V53zM49.5 53V40.5a2.5 2.5 0 0 1 5 0V53zM65.5 53V40.5a2.5 2.5 0 0 1 5 0V53zM84.5 53V45.5a2.5 2.5 0 0 1 5 0V53zM99.5 53V45.5a2.5 2.5 0 0 1 5 0V53z"/></g>
      <path d="M11 30q6-4 10 0t10 0" stroke="#F2C94C" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="25" r="2.4" fill="#C86A4D"/>
      <path d="M5 58H115L113 63H7z" fill="#8A7F78"/><path d="M12 58.5l-1 4M22 58.5l-1 4M32 58.5l-.5 4M42 58.5v4M52 58.5v4M62 58.5v4M72 58.5v4M82 58.5l.5 4M92 58.5l.5 4M102 58.5l1 4" stroke="#A39890" stroke-width="1"/>
      <path d="M9 63v29M42 63v29M78 63v29M111 63v29" stroke="#3E3A3A" stroke-width="1.6"/>
      <path d="M9 67q4 0 4-4M42 67q-4 0-4-4M42 67q4 0 4-4M78 67q-4 0-4-4M78 67q4 0 4-4M111 67q-4 0-4-4" stroke="#3E3A3A" stroke-width="1.1" fill="none"/>
      <g fill="#BFD7E3"><rect x="13" y="68" width="16" height="17"/><rect x="47" y="68" width="18" height="17"/><rect x="82" y="68" width="16" height="17"/></g>
      <g fill="#6B4A3A"><rect x="31" y="70" width="8" height="22"/><rect x="67" y="70" width="8" height="22"/><rect x="100" y="70" width="8" height="22"/></g>
      <path d="M16 78q3-5 6 0t6 0M50 80c3-6 6 2 9-3 2-3 4 0 5 1" stroke="#E77FA0" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="88" cy="76" r="3" fill="#F2C94C"/>
      <g transform="translate(-2 0)">
        <path d="M80 72L86 66H96L90 72" stroke="#3E3A3A" stroke-width="1.1" fill="none"/>
        <rect x="62" y="72" width="54" height="24" rx="4" fill="#F4F1EA"/>
        <rect x="62" y="88" width="54" height="4" fill="#4C9A6A"/><rect x="62" y="74" width="54" height="2" fill="#4C9A6A"/>
        <g fill="#8FB3C8"><rect x="66" y="78" width="9" height="8" rx="1.5"/><rect x="78" y="78" width="9" height="8" rx="1.5"/><rect x="90" y="78" width="9" height="8" rx="1.5"/><rect x="102" y="78" width="10" height="8" rx="1.5"/></g>
        <rect x="98" y="73" width="10" height="3" rx="1" fill="#F2C94C"/>
        <g fill="#3E3A3A"><circle cx="72" cy="97" r="2.5"/><circle cx="80" cy="97" r="2.5"/><circle cx="98" cy="97" r="2.5"/><circle cx="106" cy="97" r="2.5"/></g>
      </g>
      <g stroke="#3E3A3A" stroke-width="1.2" fill="none"><circle cx="20" cy="96" r="5"/><circle cx="36" cy="96" r="5"/><path d="M20 96l6-8h8l2 8M26 88l-2-3h-3M34 88l1-3h3M28 96l-2-8"/></g></svg>`,
  hosierLane: `<svg viewBox="0 0 120 120">
      <defs><clipPath id="hlL"><path d="M12 8L50 34V82L12 108z"/></clipPath><clipPath id="hlR"><path d="M108 16L70 38V82L108 104z"/></clipPath></defs>
      <rect x="50" y="28" width="20" height="54" fill="#EFE4CC"/><rect x="50" y="28" width="20" height="4" fill="#D9C7A6"/>
      <rect x="55" y="40" width="10" height="8" fill="#CDB98F"/><rect x="55" y="60" width="10" height="22" fill="#B9A47C"/>
      <path d="M12 8L50 34V82L12 108z" fill="#D9C2A0"/>
      <g clip-path="url(#hlL)">
        <ellipse cx="22" cy="30" rx="15" ry="16" fill="#E77FA0"/><ellipse cx="44" cy="52" rx="10" ry="15" fill="#5FB3A8"/>
        <ellipse cx="20" cy="62" rx="13" ry="11" fill="#F2C94C"/><ellipse cx="38" cy="80" rx="13" ry="10" fill="#E9803C"/>
        <ellipse cx="16" cy="92" rx="10" ry="11" fill="#8CC269"/>
        <circle cx="44" cy="50" r="4" fill="#FBF6EC"/><circle cx="45" cy="49.5" r="1.8" fill="#3E5A6B"/>
        <path d="M15 46q5-7 9 0t9-2M17 76q4-5 8 0" stroke="#FBF6EC" stroke-width="2" stroke-linecap="round" fill="none"/>
      </g>
      <path d="M108 16L70 38V82L108 104z" fill="#C9B28F"/>
      <g clip-path="url(#hlR)">
        <ellipse cx="97" cy="34" rx="14" ry="14" fill="#9C7FC9"/><ellipse cx="78" cy="56" rx="10" ry="13" fill="#6FA8DC"/>
        <ellipse cx="100" cy="62" rx="11" ry="12" fill="#F2C94C"/><ellipse cx="84" cy="82" rx="12" ry="9" fill="#E77FA0"/>
        <ellipse cx="103" cy="92" rx="9" ry="10" fill="#5FB3A8"/>
        <path d="M96 52c-3-4 1-8 4-5 3-3 7 1 4 5l-4 4z" fill="#D9534F"/>
        <path d="M74 62v6M79 64v8M84 62v5" stroke="#FBF6EC" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M90 28l4 5 4-5 4 5" stroke="#FBF6EC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
      <path d="M12 108L50 82H70L108 104z" fill="#8F97A3"/>
      <path d="M44 86H76M36 91.5H84M27 97.5H94M18 103.5H103M55 82l-2 4M65 82l2 4M48 86l-3 5.5M60 86v5.5M72 86l3 5.5M40 91.5l-4 6M54 91.5l-2 6M66 91.5l2 6M80 91.5l4 6M32 97.5l-5 6M50 97.5l-2 6M70 97.5l2 6M88 97.5l5 6" stroke="#B3BAC4" stroke-width="1.3" fill="none"/>
      <rect x="88" y="94" width="8" height="12" rx="2" fill="#E26D4F"/><rect x="89.5" y="90.5" width="5" height="4" rx="1" fill="#4A3B32"/>
      <path d="M84 91l-3-1M84 88.5l-3-2M85 86l-2-3" stroke="#E26D4F" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  sprayCan: `<svg viewBox="0 0 120 120">
      <rect x="10" y="20" width="62" height="78" rx="4" fill="#E9DFC9"/>
      <circle cx="30" cy="42" r="11" fill="#E26D4F"/><circle cx="52" cy="58" r="12" fill="#7FA6C9"/>
      <rect x="27" y="50" width="4" height="18" rx="2" fill="#E26D4F"/>
      <path d="M18 84c8-8 16 4 24-2s14 4 20-4" stroke="#F2C94C" stroke-width="5" stroke-linecap="round" fill="none"/>
      <rect x="78" y="44" width="28" height="56" rx="8" fill="#9BBF5A"/>
      <rect x="84" y="34" width="16" height="12" rx="3" fill="#6E8F5A"/>
      <rect x="88" y="26" width="8" height="8" rx="2" fill="#4A3B32"/>
      <rect x="78" y="62" width="28" height="12" fill="#B4CF6E"/></svg>`,
  cafeTable: `<svg viewBox="0 0 120 120">
      <path d="M60 18L104 42H16z" fill="#C9504B"/>
      <path d="M16 42h88l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6z" fill="#FBF1E0"/>
      <rect x="58" y="42" width="4" height="54" fill="#6B4A35"/>
      <ellipse cx="60" cy="74" rx="24" ry="5" fill="#8A6A4A"/>
      <rect x="58" y="74" width="4" height="24" fill="#8A6A4A"/>
      <path d="M22 98V72h14v26M30 72V58" stroke="#6B4A35" stroke-width="3" fill="none"/>
      <path d="M98 98V72H84v26M90 72V58" stroke="#6B4A35" stroke-width="3" fill="none"/>
      <circle cx="54" cy="66" r="4" fill="#FBF6EC"/></svg>`,
  shoppingBag: `<svg viewBox="0 0 120 120">
      <path d="M42 40c0-14 8-20 18-20s18 6 18 20" stroke="#8A5A3B" stroke-width="4" fill="none"/>
      <path d="M26 38h68l6 60H20z" fill="#E9B44C"/>
      <rect x="26" y="38" width="68" height="10" fill="#D99F3E"/>
      <path d="M70 52c6-6 16-6 18 2-4 4-14 4-18-2z" fill="#C9504B"/>
      <path d="M62 104l8-30h36l4 30z" fill="#E7A3A0"/>
      <path d="M76 74c0-8 4-12 10-12s10 4 10 12" stroke="#B5524F" stroke-width="3" fill="none"/></svg>`,
  dinosaur: `<svg viewBox="0 0 120 120">
      <path d="M26 72c0-18 16-28 36-28 16 0 22-10 26-22 8 0 14 4 14 10s-6 8-12 8c-2 14-6 26-14 34l6 22h-10l-6-16H44l-4 16H30l2-18c-6-2-10-4-14 2-4-4 0-10 8-8z" fill="#9DBCA8"/>
      <circle cx="94" cy="28" r="2" fill="#3E3A36"/>
      <path d="M40 50l4-8 4 8M52 46l4-9 4 9M64 46l4-8 3 8" fill="#7FA090"/>
      <ellipse cx="60" cy="102" rx="44" ry="4" fill="#E2D6BE"/></svg>`,
  exhibition: `<svg viewBox="0 0 120 120">
      <rect x="58" y="6" width="4" height="8" fill="#B8754F"/><circle cx="60" cy="6" r="2.5" fill="#E2B04A"/>
      <rect x="54" y="13" width="12" height="7" rx="1" fill="#E6D0A8"/>
      <path d="M38 42C38 26 48 18 60 18s22 8 22 24z" fill="#C98463"/>
      <path d="M60 18v24M49 22c-3 6-4 13-4 20M71 22c3 6 4 13 4 20" stroke="#A9663F" stroke-width="1.6" fill="none"/>
      <rect x="40" y="41" width="40" height="9" fill="#F1E1C2"/>
      <rect x="45" y="43" width="3" height="5" rx="1.5" fill="#8C5A3C"/><rect x="53" y="43" width="3" height="5" rx="1.5" fill="#8C5A3C"/><rect x="64" y="43" width="3" height="5" rx="1.5" fill="#8C5A3C"/><rect x="72" y="43" width="3" height="5" rx="1.5" fill="#8C5A3C"/>
      <rect x="8" y="58" width="104" height="32" fill="#EBD8B6"/>
      <rect x="8" y="56" width="104" height="4" fill="#D9BE90"/>
      <rect x="10" y="46" width="12" height="44" fill="#E3CBA2"/><path d="M8 47l8-8 8 8z" fill="#C98463"/>
      <rect x="98" y="46" width="12" height="44" fill="#E3CBA2"/><path d="M96 47l8-8 8 8z" fill="#C98463"/>
      <path d="M40 56L60 46l20 10z" fill="#D9BE90"/>
      <rect x="40" y="56" width="40" height="34" fill="#F3E4C6"/>
      <path d="M51 90V74a9 9 0 0 1 18 0v16z" fill="#8C5A3C"/>
      <rect x="43" y="60" width="3" height="30" fill="#E0C79C"/><rect x="74" y="60" width="3" height="30" fill="#E0C79C"/>
      <path d="M26 82v-12a4 4 0 0 1 8 0v12zM86 82v-12a4 4 0 0 1 8 0v12z" fill="#8C5A3C"/>
      <rect x="4" y="90" width="112" height="4" fill="#D9BE90"/>
      <ellipse cx="60" cy="106" rx="26" ry="6" fill="#A9C4CF"/>
      <path d="M60 104v-8" stroke="#8FB3C2" stroke-width="3"/><path d="M53 100c3-5 11-5 14 0" stroke="#A9C4CF" stroke-width="2.5" fill="none"/>
      <circle cx="14" cy="102" r="7" fill="#A9C28A"/><circle cx="106" cy="102" r="7" fill="#A9C28A"/></svg>`,
  cottage: `<svg viewBox="0 0 120 120">
      <rect x="76" y="26" width="10" height="22" fill="#B9643F"/>
      <path d="M18 56L60 26l42 30z" fill="#8A6A4A"/>
      <rect x="26" y="56" width="68" height="40" fill="#E3B98C"/>
      <rect x="54" y="72" width="14" height="24" fill="#6B4A35"/>
      <rect x="34" y="66" width="12" height="12" fill="#FBF1E0"/><rect x="76" y="66" width="12" height="12" fill="#FBF1E0"/>
      <circle cx="16" cy="88" r="10" fill="#A9C28A"/><circle cx="104" cy="88" r="10" fill="#A9C28A"/>
      <ellipse cx="60" cy="100" rx="52" ry="5" fill="#CFDCAE"/></svg>`,
  parliament: `<svg viewBox="0 0 120 120">
      <path d="M20 40L60 22l40 18z" fill="#D9C39A"/>
      <rect x="20" y="40" width="80" height="6" fill="#E6D3AE"/>
      <rect x="24" y="46" width="7" height="30" fill="#F3E7CF"/><rect x="37" y="46" width="7" height="30" fill="#F3E7CF"/><rect x="50" y="46" width="7" height="30" fill="#F3E7CF"/><rect x="63" y="46" width="7" height="30" fill="#F3E7CF"/><rect x="76" y="46" width="7" height="30" fill="#F3E7CF"/><rect x="89" y="46" width="7" height="30" fill="#F3E7CF"/>
      <path d="M16 76h88v5H16zM12 81h96v5H12zM8 86h104v5H8zM4 91h112v5H4z" fill="#E2D2B0"/></svg>`,
  chinaGate: `<svg viewBox="0 0 120 120">
      <path d="M8 34q52-14 104 0l-6 8H14z" fill="#3F6B5C"/>
      <rect x="18" y="42" width="84" height="10" fill="#C9504B"/>
      <rect x="44" y="44" width="32" height="6" fill="#F2C94C"/>
      <rect x="24" y="52" width="10" height="46" fill="#C9504B"/><rect x="86" y="52" width="10" height="46" fill="#C9504B"/>
      <rect x="16" y="94" width="26" height="6" fill="#8A6A4A"/><rect x="78" y="94" width="26" height="6" fill="#8A6A4A"/>
      <ellipse cx="60" cy="72" rx="10" ry="12" fill="#E26D4F"/>
      <rect x="56" y="58" width="8" height="4" fill="#F2C94C"/><rect x="56" y="82" width="8" height="4" fill="#F2C94C"/></svg>`,
  penguin: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="66" rx="26" ry="34" fill="#3E4A5A"/>
      <ellipse cx="60" cy="72" rx="17" ry="26" fill="#FBF6EC"/>
      <circle cx="60" cy="38" r="17" fill="#3E4A5A"/>
      <ellipse cx="60" cy="42" rx="10" ry="9" fill="#FBF6EC"/>
      <circle cx="56" cy="38" r="2" fill="#2F2A28"/><circle cx="64" cy="38" r="2" fill="#2F2A28"/>
      <path d="M56 44h8l-4 5z" fill="#E9A24B"/>
      <ellipse cx="50" cy="100" rx="8" ry="3" fill="#E9A24B"/><ellipse cx="70" cy="100" rx="8" ry="3" fill="#E9A24B"/>
      <path d="M34 60c-8 8-10 18-6 22M86 60c8 8 10 18 6 22" stroke="#3E4A5A" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`,
  fish: `<svg viewBox="0 0 120 120">
      <rect x="10" y="20" width="100" height="80" rx="8" fill="#BFD6DE"/>
      <path d="M30 56c8-12 30-12 40 0-10 12-32 12-40 0z" fill="#E9A24B"/>
      <path d="M70 56l12-9v18z" fill="#E9A24B"/>
      <circle cx="40" cy="54" r="2" fill="#2F2A28"/>
      <path d="M60 80c6-8 18-8 24 0-6 8-18 8-24 0z" fill="#7FA6C9"/>
      <path d="M84 80l8-6v12z" fill="#7FA6C9"/>
      <path d="M20 96c4-14 0-24 6-34M98 96c-2-10 4-18 0-26" stroke="#8DB45A" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="78" cy="38" r="3" fill="#FBF6EC"/><circle cx="84" cy="30" r="2" fill="#FBF6EC"/></svg>`,
  gaol: `<svg viewBox="0 0 120 120">
      <rect x="14" y="26" width="92" height="72" fill="#A8A096"/>
      <path d="M14 40h92M14 56h92M14 72h92M14 88h92" stroke="#958C82" stroke-width="2"/>
      <path d="M38 98V58a22 22 0 0 1 44 0v40z" fill="#4A4440"/>
      <path d="M48 98V48M60 98V36M72 98V48" stroke="#8C8378" stroke-width="4"/>
      <circle cx="98" cy="20" r="9" fill="none" stroke="#E9B44C" stroke-width="4"/>
      <path d="M98 29v18h6M98 40h5" stroke="#E9B44C" stroke-width="4" fill="none"/></svg>`,
  guitar: `<svg viewBox="0 0 120 120">
      <rect x="62" y="14" width="8" height="54" rx="2" transform="rotate(30 66 41)" fill="#6B4A35"/>
      <rect x="80" y="8" width="12" height="14" rx="3" transform="rotate(30 86 15)" fill="#4A3B32"/>
      <circle cx="44" cy="74" r="22" fill="#C9504B"/>
      <circle cx="58" cy="56" r="15" fill="#C9504B"/>
      <circle cx="48" cy="68" r="6" fill="#4A3B32"/>
      <rect x="30" y="80" width="18" height="5" rx="2" transform="rotate(30 39 82)" fill="#F2C94C"/>
      <path d="M96 52l-12 18h10l-8 18" stroke="#F2C94C" stroke-width="5" stroke-linejoin="round" fill="none"/></svg>`,
  clockTower: `<svg viewBox="0 0 120 120">
      <rect x="44" y="22" width="32" height="76" fill="#E2C99B"/>
      <path d="M40 24L60 6l20 18z" fill="#8A6A4A"/>
      <circle cx="60" cy="40" r="11" fill="#FBF6EC"/>
      <path d="M60 33v7l5 3" stroke="#4A3B32" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <rect x="14" y="62" width="30" height="36" fill="#EBD8B6"/><rect x="76" y="62" width="30" height="36" fill="#EBD8B6"/>
      <rect x="20" y="70" width="8" height="12" rx="4" fill="#C9B38C"/><rect x="92" y="70" width="8" height="12" rx="4" fill="#C9B38C"/>
      <path d="M52 98V80a8 8 0 0 1 16 0v18z" fill="#8A6A4A"/></svg>`,
  lunaFace: `<svg viewBox="0 0 120 120">
      <path d="M22 8v8M98 8v8" stroke="#9AA2A6" stroke-width="1.5"/>
      <path d="M12 28c0-8 6-12 10-14 4 2 10 6 10 14z" fill="#A3ABB0"/><path d="M88 28c0-8 6-12 10-14 4 2 10 6 10 14z" fill="#A3ABB0"/>
      <rect x="10" y="27" width="24" height="3" fill="#F3E7D3"/><rect x="86" y="27" width="24" height="3" fill="#F3E7D3"/>
      <rect x="13" y="30" width="18" height="16" fill="#A9D3EA"/><rect x="89" y="30" width="18" height="16" fill="#A9D3EA"/>
      <path d="M18 46V38a4 4 0 0 1 8 0v8z" fill="#E9B44C"/><path d="M94 46V38a4 4 0 0 1 8 0v8z" fill="#E9B44C"/>
      <rect x="8" y="46" width="104" height="4" fill="#D9473F"/>
      <path d="M40 46c0-8 9-12 20-12s20 4 20 12z" fill="#F6E9C8" stroke="#D9473F" stroke-width="2"/>
      <path d="M47 42q3-3 6 0t6 0 6 0 6 0" stroke="#7A5A3C" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <rect x="10" y="50" width="100" height="50" fill="#A9D3EA"/>
      <rect x="13" y="54" width="18" height="30" rx="2" fill="#3E63B8"/><rect x="89" y="54" width="18" height="30" rx="2" fill="#3E63B8"/>
      <path d="M16 58h12M16 64h12M16 70h12M16 76h12M92 58h12M92 64h12M92 70h12M92 76h12" stroke="#8FB0E8" stroke-width="1.2" stroke-dasharray="1.5 2"/>
      <rect x="33" y="52" width="3" height="48" fill="#E9B44C"/><rect x="84" y="52" width="3" height="48" fill="#E9B44C"/>
      <rect x="10" y="84" width="24" height="16" fill="#D9473F"/><rect x="86" y="84" width="24" height="16" fill="#D9473F"/>
      <path d="M37 100V78a23 25 0 0 1 46 0v22z" fill="#2F2A3A"/>
      <path d="M60 54l-2 12h4zM46 58l3 11 3-2zM74 58l-3 11-3-2zM39 67l7 8 2-3zM81 67l-7 8-2-3z" fill="#F2A33C"/>
      <path d="M53 55l2 12h-3zM67 55l-2 12h3z" fill="#F7D34F"/>
      <circle cx="60" cy="84" r="17" fill="#F6E9C8"/>
      <path d="M50 77q4-3 8 0M62 77q4-3 8 0" stroke="#8A6A4A" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="54" cy="81" r="2.3" fill="#3E7CC9"/><circle cx="66" cy="81" r="2.3" fill="#3E7CC9"/>
      <circle cx="54.6" cy="80.4" r="0.7" fill="#FFFFFF"/><circle cx="66.6" cy="80.4" r="0.7" fill="#FFFFFF"/>
      <ellipse cx="49" cy="87" rx="3" ry="1.8" fill="#F4B6A6"/><ellipse cx="71" cy="87" rx="3" ry="1.8" fill="#F4B6A6"/>
      <path d="M51 90q9 13 18 0z" fill="#C9473F"/>
      <path d="M53 90.5h14l-1 2H54z" fill="#FFFFFF"/>
      <rect x="6" y="99" width="108" height="4" rx="2" fill="#E2D6BE"/></svg>`,
  bathingBoxes: `<svg viewBox="0 0 120 120">
      <path d="M6 100q54-16 108 0z" fill="#F0DDB2"/>
      <path d="M10 50l12-12 12 12z" fill="#C9504B"/><rect x="12" y="50" width="20" height="38" fill="#FBF1E0"/><rect x="12" y="50" width="5" height="38" fill="#E26D4F"/><rect x="22" y="50" width="5" height="38" fill="#E26D4F"/>
      <path d="M40 44l12-12 12 12z" fill="#5A7FA8"/><rect x="42" y="44" width="20" height="42" fill="#7FA6C9"/><rect x="48" y="60" width="8" height="26" fill="#FBF1E0"/>
      <path d="M70 50l12-12 12 12z" fill="#7FA06A"/><rect x="72" y="50" width="20" height="38" fill="#F2C94C"/><rect x="72" y="62" width="20" height="5" fill="#E9A24B"/>
      <path d="M96 56l10-10 10 10z" fill="#E26D4F"/><rect x="98" y="56" width="16" height="32" fill="#F4C2C2"/></svg>`,
  swan: `<svg viewBox="0 0 120 120">
      <rect x="6" y="76" width="108" height="24" rx="10" fill="#A9C4CF"/>
      <path d="M18 88q8-4 16 0t16 0 16 0 16 0 16 0" stroke="#D3E2E6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M30 74c0-12 14-18 30-16 10 2 18 0 22-6-6-2-8-10-4-24 4-12 18-10 18 0 0 6-6 8-8 14 10 12 4 32-24 34-18 1-34 6-34-2z" fill="#3E3A3A"/>
      <path d="M96 30l12 4-12 3z" fill="#C9504B"/>
      <circle cx="92" cy="30" r="1.8" fill="#FBF6EC"/></svg>`,
  gradCap: `<svg viewBox="0 0 120 120">
      <path d="M60 24L110 46 60 68 10 46z" fill="#3E4A5A"/>
      <path d="M30 56v20c0 10 14 16 30 16s30-6 30-16V56L60 68z" fill="#4E5B6C"/>
      <path d="M96 52v26" stroke="#E9B44C" stroke-width="3"/>
      <path d="M92 78h8l-2 12h-4z" fill="#E9B44C"/>
      <circle cx="60" cy="46" r="3" fill="#E9B44C"/></svg>`,
  veggieBasket: `<svg viewBox="0 0 120 120">
      <circle cx="40" cy="50" r="13" fill="#E8673F"/>
      <path d="M40 38l-3-8 6 4z" fill="#2D4A63"/>
      <path d="M60 58c-4-20 2-34 10-40 4 10 2 26-4 40z" fill="#E9A24B"/>
      <path d="M68 20c4-6 10-8 14-6-4 4-8 6-14 6z" fill="#7FA06A"/>
      <circle cx="84" cy="50" r="12" fill="#9BBF5A"/><circle cx="80" cy="46" r="4" fill="#B4CF6E"/>
      <path d="M18 56h84l-10 42H28z" fill="#C9A06A"/>
      <path d="M24 70h72M27 84h66" stroke="#B48B56" stroke-width="3"/>
      <path d="M30 56c0-30 60-30 60 0" stroke="#B48B56" stroke-width="4" fill="none"/></svg>`,
  elephant: `<svg viewBox="0 0 120 120">
      <ellipse cx="62" cy="62" rx="34" ry="24" fill="#A9A6B2"/>
      <circle cx="32" cy="52" r="18" fill="#A9A6B2"/>
      <ellipse cx="42" cy="50" rx="11" ry="14" fill="#BAB7C2"/>
      <path d="M20 56c-6 6-8 18-2 26 3 4 8 2 6-2-4-6-2-14 4-18z" fill="#A9A6B2"/>
      <circle cx="28" cy="48" r="2" fill="#3E3A36"/>
      <rect x="40" y="76" width="12" height="22" rx="4" fill="#A9A6B2"/><rect x="74" y="76" width="12" height="22" rx="4" fill="#A9A6B2"/>
      <path d="M96 56c6 2 8 8 6 12" stroke="#A9A6B2" stroke-width="3" fill="none"/>
      <ellipse cx="60" cy="100" rx="40" ry="4" fill="#CFDCAE"/></svg>`,
  suitcase: `<svg viewBox="0 0 120 120">
      <rect x="46" y="22" width="28" height="12" rx="5" fill="none" stroke="#6B4A35" stroke-width="5"/>
      <rect x="16" y="32" width="88" height="62" rx="8" fill="#B9643F"/>
      <rect x="16" y="54" width="88" height="6" fill="#9C5034"/>
      <rect x="30" y="32" width="6" height="62" fill="#E9B44C"/><rect x="84" y="32" width="6" height="62" fill="#E9B44C"/>
      <circle cx="60" cy="74" r="9" fill="#FBF1E0"/><path d="M56 74h8" stroke="#7FA6C9" stroke-width="3"/>
      <rect x="44" y="40" width="24" height="10" rx="2" fill="#F2C94C" transform="rotate(-8 56 45)"/></svg>`,
  shotTower: `<svg viewBox="0 0 120 120">
      <path d="M18 98L60 20l42 78z" fill="#BFD6DE"/>
      <path d="M60 20L40 58M60 20l20 38M30 78h60M24 90h72" stroke="#DCE9EE" stroke-width="3"/>
      <rect x="52" y="44" width="16" height="54" fill="#B9643F"/>
      <path d="M50 44h20l-4-8h-12z" fill="#8A4A32"/>
      <rect x="56" y="54" width="8" height="6" fill="#E9C9A6"/><rect x="56" y="70" width="8" height="6" fill="#E9C9A6"/></svg>`,
  convent: `<svg viewBox="0 0 120 120">
      <rect x="52" y="12" width="16" height="28" fill="#EADCC4"/>
      <rect x="56" y="20" width="8" height="11" rx="4" fill="#8A6A4A"/>
      <path d="M50 14l10-10 10 10z" fill="#6E7A80"/>
      <rect x="12" y="44" width="96" height="26" fill="#EADCC4"/>
      <path d="M8 46l52-14 52 14z" fill="#6E7A80"/>
      <g fill="#8A9AA2"><rect x="20" y="51" width="8" height="12" rx="4"/><rect x="38" y="51" width="8" height="12" rx="4"/><rect x="74" y="51" width="8" height="12" rx="4"/><rect x="92" y="51" width="8" height="12" rx="4"/></g>
      <circle cx="60" cy="56" r="5" fill="#FBF1E0"/>
      <rect x="12" y="70" width="96" height="28" fill="#B5503A"/>
      <rect x="12" y="69" width="96" height="3" fill="#D9C7A8"/>
      <g stroke="#9A3F2D" stroke-width="1.2" opacity=".7"><path d="M12 79h96M12 88h96"/></g>
      <path d="M20 98V84a7 7 0 0 1 14 0v14M43 98V84a7 7 0 0 1 14 0v14M63 98V84a7 7 0 0 1 14 0v14M86 98V84a7 7 0 0 1 14 0v14" fill="#F0E2C8"/></svg>`,
  lantern: `<svg viewBox="0 0 120 120">
      <rect x="8" y="24" width="104" height="74" fill="#C9775A"/>
      <path d="M8 40h104M8 56h104M8 72h104M8 88h104M30 24v16M60 40v16M30 56v16M60 72v16M90 24v16M90 56v16" stroke="#B5644A" stroke-width="2"/>
      <path d="M20 20h80" stroke="#4A3B32" stroke-width="2"/>
      <circle cx="34" cy="30" r="7" fill="#F2C94C"/><circle cx="60" cy="34" r="7" fill="#F2C94C"/><circle cx="86" cy="30" r="7" fill="#F2C94C"/>
      <rect x="26" y="74" width="68" height="6" rx="3" fill="#6B4A35"/>
      <rect x="30" y="80" width="4" height="18" fill="#6B4A35"/><rect x="86" y="80" width="4" height="18" fill="#6B4A35"/>
      <circle cx="48" cy="70" r="4" fill="#FBF6EC"/><circle cx="72" cy="70" r="4" fill="#FBF6EC"/></svg>`,
  kite: `<svg viewBox="0 0 120 120">
      <path d="M6 100q30-30 60-18t48 4v14z" fill="#B7CC98"/>
      <path d="M72 14l22 18-14 30-22-26z" fill="#E26D4F"/>
      <path d="M72 14l8 48M58 36l36-4" stroke="#F4A58E" stroke-width="2.4"/>
      <path d="M80 62c-6 10 4 14-2 22s-14 6-18 14" stroke="#8A6A4A" stroke-width="2" fill="none"/>
      <path d="M80 70l-6 2 4 4zM76 82l-6-1 3 5z" fill="#F2C94C"/></svg>`,
  // ---- 도서관들 (건물 특징) ----
  cityLib: `<svg viewBox="0 0 120 120">
      <rect x="26" y="18" width="68" height="80" fill="#C9785A"/>
      <rect x="22" y="14" width="76" height="7" fill="#B0634A"/>
      <path d="M34 36v-6a6 6 0 0 1 12 0v6zM54 36v-6a6 6 0 0 1 12 0v6zM74 36v-6a6 6 0 0 1 12 0v6z" fill="#FBF1E0"/>
      <path d="M34 58v-6a6 6 0 0 1 12 0v6zM54 58v-6a6 6 0 0 1 12 0v6zM74 58v-6a6 6 0 0 1 12 0v6z" fill="#FBF1E0"/>
      <rect x="26" y="64" width="68" height="34" fill="#F3E7CF"/>
      <path d="M22 64h76l-4 10H26z" fill="#5E8A62"/>
      <path d="M30 64l-2 10M42 64v10M54 64v10M66 64v10M78 64v10M90 64l2 10" stroke="#FBF1E0" stroke-width="4"/>
      <rect x="32" y="78" width="22" height="18" fill="#E9C894"/><rect x="62" y="78" width="12" height="20" fill="#6B4A35"/>
      <rect x="78" y="80" width="12" height="9" rx="2" fill="#FBF6EC"/><path d="M90 82q4 0 4 3t-4 3" stroke="#FBF6EC" stroke-width="2" fill="none"/>
      <ellipse cx="60" cy="100" rx="48" ry="4" fill="#E6D8BC"/></svg>`,
  baillieu: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="98" rx="54" ry="7" fill="#BFD39A"/>
      <rect x="16" y="30" width="88" height="60" fill="#EDE3CF"/>
      <rect x="16" y="26" width="88" height="6" fill="#D9C9A8"/>
      <rect x="20" y="36" width="80" height="44" fill="#A7B9A8"/>
      <path d="M30 36v44M40 36v44M50 36v44M60 36v44M70 36v44M80 36v44M90 36v44" stroke="#EDE3CF" stroke-width="3"/>
      <path d="M20 51h80M20 66h80" stroke="#EDE3CF" stroke-width="2.4"/>
      <rect x="50" y="80" width="20" height="10" fill="#6B4A35"/>
      <circle cx="12" cy="80" r="10" fill="#8DB06A"/><rect x="11" y="86" width="3" height="10" fill="#7A5A3E"/></svg>`,
  kathleenSyme: `<svg viewBox="0 0 120 120">
      <rect x="14" y="34" width="58" height="62" fill="#B95E46"/>
      <path d="M10 34h66l-6-8H16z" fill="#8A4434"/>
      <path d="M22 54v-8a6 6 0 0 1 12 0v8zM40 54v-8a6 6 0 0 1 12 0v8zM58 54v-6a5 5 0 0 1 10 0v6z" fill="#FBF1E0"/>
      <path d="M22 78v-8a6 6 0 0 1 12 0v8zM40 78v-8a6 6 0 0 1 12 0v8z" fill="#FBF1E0"/>
      <path d="M14 60h58M14 84h58" stroke="#F3E7CF" stroke-width="2"/>
      <rect x="58" y="80" width="10" height="16" fill="#6B4A35"/>
      <rect x="72" y="50" width="36" height="46" fill="#F3EAD6"/>
      <rect x="76" y="56" width="28" height="34" fill="#E9C894"/>
      <path d="M85 56v34M95 56v34M76 73h28" stroke="#F3EAD6" stroke-width="2"/>
      <ellipse cx="60" cy="98" rx="52" ry="4" fill="#E6D8BC"/></svg>`,
  narrmLib: `<svg viewBox="0 0 120 120">
      <path d="M10 40h100v52H10z" fill="#C7955E"/>
      <path d="M14 40l12 22 12-22 12 22 12-22 12 22 12-22 12 22 8-14" stroke="#E2B47C" stroke-width="3" fill="none"/>
      <rect x="10" y="64" width="100" height="28" fill="#F1DDB6"/>
      <path d="M26 64v28M42 64v28M58 64v28M74 64v28M90 64v28" stroke="#C7955E" stroke-width="2.4"/>
      <circle cx="34" cy="80" r="3" fill="#6B4A35"/><circle cx="66" cy="78" r="3" fill="#6B4A35"/><circle cx="84" cy="81" r="3" fill="#6B4A35"/>
      <path d="M8 40h104" stroke="#8A6A4A" stroke-width="4"/>
      <circle cx="24" cy="34" r="7" fill="#8DB06A"/><circle cx="48" cy="33" r="8" fill="#9DBE78"/><circle cx="76" cy="34" r="7" fill="#8DB06A"/><circle cx="98" cy="33" r="6" fill="#9DBE78"/>
      <ellipse cx="60" cy="96" rx="54" ry="4" fill="#E6D8BC"/></svg>`,
  northMelbLib: `<svg viewBox="0 0 120 120">
      <rect x="70" y="14" width="18" height="40" fill="#D9C39A"/>
      <path d="M66 14l13-10 13 10z" fill="#8A6A4A"/>
      <circle cx="79" cy="28" r="6" fill="#FBF6EC"/><path d="M79 24v4l3 2" stroke="#6B4A35" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <rect x="16" y="44" width="80" height="52" fill="#E0A06A"/>
      <path d="M12 44h88v-6H40l-6-6-6 6H12z" fill="#C47E4C"/>
      <rect x="24" y="54" width="14" height="16" rx="2" fill="#FBF1E0"/><rect x="46" y="54" width="14" height="16" rx="2" fill="#FBF1E0"/><rect x="68" y="54" width="14" height="16" rx="2" fill="#FBF1E0"/>
      <path d="M24 92V82a8 8 0 0 1 16 0v10z" fill="#6B4A35"/>
      <rect x="46" y="78" width="36" height="14" fill="#F3E7CF"/><path d="M50 85h28" stroke="#C9504B" stroke-width="3"/>
      <ellipse cx="58" cy="98" rx="50" ry="4" fill="#E6D8BC"/></svg>`,
  littleLib: `<svg viewBox="0 0 120 120">
      <path d="M28 34L60 14l32 20z" fill="#C9504B"/>
      <rect x="32" y="34" width="56" height="52" rx="3" fill="#E2B47C"/>
      <rect x="38" y="40" width="44" height="40" rx="2" fill="#FBF1E0"/>
      <path d="M38 60h44" stroke="#C7955E" stroke-width="3"/>
      <rect x="42" y="44" width="5" height="14" fill="#7FA06A"/><rect x="48" y="46" width="5" height="12" fill="#E9B44C"/><rect x="54" y="43" width="6" height="15" fill="#E28A84"/><rect x="62" y="45" width="5" height="13" fill="#9C7FB8"/><rect x="69" y="47" width="9" height="4" fill="#C9504B"/><rect x="69" y="52" width="9" height="5" fill="#E9B44C"/>
      <rect x="42" y="64" width="6" height="14" fill="#C9504B"/><rect x="50" y="66" width="5" height="12" fill="#86B5B0"/><path d="M58 78l8-12 4 2-8 12z" fill="#E9B44C"/><rect x="72" y="65" width="6" height="13" fill="#7FA06A"/>
      <circle cx="78" cy="62" r="2" fill="#8A6A4A"/>
      <rect x="56" y="86" width="8" height="10" fill="#8A6A4A"/>
      <ellipse cx="60" cy="98" rx="26" ry="4" fill="#E6D8BC"/></svg>`,
  libForecourt: `<svg viewBox="0 0 120 120">
      <rect x="8" y="16" width="104" height="8" fill="#D9C39A"/>
      <rect x="16" y="24" width="8" height="34" fill="#F3E7CF"/><rect x="36" y="24" width="8" height="34" fill="#F3E7CF"/><rect x="76" y="24" width="8" height="34" fill="#F3E7CF"/><rect x="96" y="24" width="8" height="34" fill="#F3E7CF"/>
      <rect x="52" y="30" width="16" height="28" fill="#6B4A35"/>
      <path d="M8 58h104v5H8zM4 63h112v5H4z" fill="#E2D2B0"/>
      <path d="M0 74q60-10 120 0v34H0z" fill="#A9C78A"/>
      <path d="M30 92l26-6 14 10-26 6z" fill="#E28A84"/><path d="M38 92l22-5M44 97l22-5" stroke="#F7D3CF" stroke-width="2"/>
      <path d="M74 86q6-4 12 0v6q-6-4-12 0z" fill="#FBF6EC"/><path d="M86 86q6-4 12 0v6q-6-4-12 0z" fill="#F3EAD6"/>
      <circle cx="20" cy="86" r="4" fill="#C9504B"/><rect x="17" y="90" width="6" height="8" rx="2" fill="#7FA6C9"/></svg>`,
  eastMelbLib: `<svg viewBox="0 0 120 120">
      <circle cx="98" cy="58" r="16" fill="#8DB06A"/><circle cx="108" cy="72" r="10" fill="#9DBE78"/><rect x="96" y="70" width="4" height="26" fill="#7A5A3E"/>
      <path d="M12 46l28-14 28 14 20-10v60H12z" fill="#EDE3CF"/>
      <path d="M12 46l28-14 28 14 20-10" stroke="#8A6A4A" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <rect x="18" y="54" width="64" height="30" fill="#E9C894"/>
      <path d="M26 54v30M34 54v30M42 54v30M50 54v30M58 54v30M66 54v30M74 54v30" stroke="#B48F62" stroke-width="2.6"/>
      <rect x="12" y="84" width="76" height="12" fill="#B95E46"/>
      <rect x="44" y="84" width="12" height="12" fill="#6B4A35"/>
      <ellipse cx="60" cy="98" rx="52" ry="4" fill="#E6D8BC"/></svg>`,
  athenaeum: `<svg viewBox="0 0 120 120">
      <path d="M58 6h4v4h-4z" fill="#B9A88F"/><circle cx="60" cy="12" r="3" fill="#B9A88F"/><path d="M56 15h8l2 12h-12z" fill="#B9A88F"/><path d="M66 10v18" stroke="#B9A88F" stroke-width="1.6"/>
      <path d="M20 40L60 26l40 14z" fill="#E7D3AE"/>
      <rect x="16" y="40" width="88" height="6" fill="#C9785A"/>
      <rect x="18" y="46" width="84" height="50" fill="#F1E3C6"/>
      <rect x="22" y="46" width="6" height="50" fill="#E7D3AE"/><rect x="92" y="46" width="6" height="50" fill="#E7D3AE"/><rect x="40" y="46" width="5" height="50" fill="#E7D3AE"/><rect x="75" y="46" width="5" height="50" fill="#E7D3AE"/>
      <path d="M30 66v-8a5 5 0 0 1 8 0v8zM82 66v-8a5 5 0 0 1 8 0v8zM50 64v-6a10 10 0 0 1 20 0v6z" fill="#9E3B4A"/>
      <path d="M50 96V80a10 10 0 0 1 20 0v16z" fill="#6B4A35"/>
      <rect x="16" y="72" width="88" height="3" fill="#C9785A"/>
      <ellipse cx="60" cy="98" rx="50" ry="4" fill="#E6D8BC"/></svg>`,
  openBook: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="96" rx="46" ry="6" fill="#E9DFC9"/>
      <path d="M12 34c18-6 34-4 48 6v52c-14-10-30-12-48-6z" fill="#FBF6EC"/>
      <path d="M108 34c-18-6-34-4-48 6v52c14-10 30-12 48-6z" fill="#F3EAD6"/>
      <path d="M10 88c18-6 34-4 50 6 16-10 32-12 50-6v6c-18-6-34-4-50 6-16-10-32-12-50-6z" fill="#6F9A73"/>
      <path d="M22 48c10-2 20-1 28 3M22 60c10-2 20-1 28 3M70 51c8-4 18-5 28-3M70 63c8-4 18-5 28-3" stroke="#D7C8A9" stroke-width="3" stroke-linecap="round"/></svg>`,
  bookBoat: `<svg viewBox="0 0 120 120">
      <rect x="70" y="86" width="50" height="14" fill="#A9C4CF"/>
      <path d="M74 92q5-3 10 0t10 0 10 0 10 0" stroke="#D3E2E6" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M100 40v44M100 44l12 34h-12z" stroke="#8A7C6E" stroke-width="1.6" fill="#FBF6EC"/>
      <path d="M92 84h18l-3 6H95z" fill="#3E3A36"/>
      <path d="M100 40l5 2-5 2z" fill="#C9504B"/>
      <path d="M44 22L94 30l-6 14L40 34z" fill="#3A3634"/>
      <path d="M90 31v53M84 40v44" stroke="#5C5652" stroke-width="2.4"/>
      <rect x="10" y="30" width="56" height="56" fill="#B5603E"/>
      <rect x="10" y="30" width="12" height="56" fill="#8E4A33"/>
      <path d="M22 38h44M22 46h44M22 54h44M10 62h56" stroke="#9C5236" stroke-width="1.4"/>
      <rect x="30" y="40" width="26" height="6" fill="#4A4744"/>
      <path d="M36 40v6M42 40v6M48 40v6" stroke="#8F8A84" stroke-width="1"/>
      <rect x="22" y="56" width="20" height="12" fill="#5C5652"/>
      <rect x="44" y="55" width="22" height="13" fill="#CFDCE0"/><path d="M51 55v13M58 55v13" stroke="#7A746E" stroke-width="1.4"/>
      <rect x="10" y="68" width="56" height="3" fill="#4A4744"/>
      <rect x="10" y="71" width="56" height="15" fill="#E7D6B8"/>
      <path d="M20 71v15M30 71v15M46 71v15M56 71v15" stroke="#8E4A33" stroke-width="1.6"/>
      <rect x="34" y="73" width="8" height="13" fill="#5C5652"/>
      <path d="M4 86h88v6H4z" fill="#6E5A4C"/>
      <path d="M0 94q30-4 72-2v8H0z" fill="#9DBE78"/></svg>`,
  artsSpire: `<svg viewBox="0 0 120 120">
      <path d="M60 6l3 30h-6z" fill="#B9A88F"/>
      <path d="M60 30L84 82H36z" fill="none" stroke="#9C8F7C" stroke-width="3"/>
      <path d="M60 30L72 82M60 30L48 82M42 66h36M46 52h28" stroke="#9C8F7C" stroke-width="2"/>
      <rect x="22" y="80" width="76" height="18" rx="3" fill="#E6D3AE"/>
      <rect x="30" y="86" width="60" height="6" rx="3" fill="#C9504B"/></svg>`,
  fireBridge: `<svg viewBox="0 0 120 120">
      <rect x="6" y="80" width="108" height="20" rx="8" fill="#A9C4CF"/>
      <rect x="20" y="52" width="10" height="30" fill="#7F96A8"/><rect x="55" y="52" width="10" height="30" fill="#7F96A8"/><rect x="90" y="52" width="10" height="30" fill="#7F96A8"/>
      <path d="M25 50c-8-8-2-18 0-26 4 8 10 14 0 26zM60 50c-8-10 0-20 0-30 4 10 10 18 0 30zM95 50c-8-8-2-18 0-26 4 8 10 14 0 26z" fill="#F08A3C"/>
      <path d="M25 48c-3-4 0-8 0-12 2 4 3 8 0 12zM60 48c-3-5 0-10 0-14 2 5 3 9 0 14zM95 48c-3-4 0-8 0-12 2 4 3 8 0 12z" fill="#F7D04C"/></svg>`,
  vespa: `<svg viewBox="0 0 120 120">
      <circle cx="30" cy="86" r="12" fill="#4A3B32"/><circle cx="90" cy="86" r="12" fill="#4A3B32"/>
      <circle cx="30" cy="86" r="5" fill="#D8CDB6"/><circle cx="90" cy="86" r="5" fill="#D8CDB6"/>
      <path d="M70 84H38c0-14 8-22 20-22h14c10 0 18 8 20 22z" fill="#9DCBC0"/>
      <path d="M28 84c0-12 4-24 12-30l6 4c-6 6-8 16-8 26z" fill="#9DCBC0"/>
      <rect x="54" y="52" width="24" height="7" rx="3" fill="#6B4A35"/>
      <path d="M40 54l-6-22h10" stroke="#4A3B32" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="40" r="4" fill="#F2C94C"/></svg>`,
  bossam: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <rect x="8" y="62" width="104" height="34" rx="9" fill="#B98552"/><rect x="8" y="58" width="104" height="32" rx="9" fill="#DDB383"/>
      <path d="M16 68h88M16 80h88" stroke="#CFA06F" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M12 76q2-26 28-22q0 22-28 22z" fill="#8DBF6A"/><path d="M16 72q8-9 20-14" stroke="#B8DA94" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-14 60 62)"><rect x="36" y="48" width="11" height="26" rx="3" fill="#EDB79F"/><rect x="36" y="48" width="11" height="5" rx="2.5" fill="#9A5B3A"/><path d="M38 60h7" stroke="#FBEDE6" stroke-width="1.6" stroke-linecap="round"/></g>
      <g transform="rotate(-6 60 62)"><rect x="46" y="48" width="11" height="26" rx="3" fill="#E7A98E"/><rect x="46" y="48" width="11" height="5" rx="2.5" fill="#8E5032"/><path d="M48 62h7" stroke="#FBEDE6" stroke-width="1.6" stroke-linecap="round"/></g>
      <g transform="rotate(2 60 62)"><rect x="56" y="48" width="11" height="26" rx="3" fill="#EDB79F"/><rect x="56" y="48" width="11" height="5" rx="2.5" fill="#9A5B3A"/><path d="M58 59h7" stroke="#FBEDE6" stroke-width="1.6" stroke-linecap="round"/></g>
      <g transform="rotate(10 60 62)"><rect x="66" y="48" width="11" height="26" rx="3" fill="#E7A98E"/><rect x="66" y="48" width="11" height="5" rx="2.5" fill="#8E5032"/><path d="M68 61h7" stroke="#FBEDE6" stroke-width="1.6" stroke-linecap="round"/></g>
      <path d="M84 76q-2-18 12-20q12 2 10 20z" fill="#D9452E"/><path d="M88 70q4-8 10-10M92 74q4-6 9-8" stroke="#F3C9A8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="84" r="3" fill="#F6EFC8"/><circle cx="37" cy="86" r="2.6" fill="#F6EFC8"/><path d="M76 86l6-2" stroke="#D9452E" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  kimchiBab: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <ellipse cx="60" cy="58" rx="40" ry="9" fill="#E7DCC8"/>
      <path d="M26 60q4-28 34-28t34 28z" fill="#FFFFFF" stroke="#E2D6C0" stroke-width="1.6"/>
      <path d="M40 44h2M52 38h2M66 40h2M76 48h2M46 52h2" stroke="#E6DAC4" stroke-width="2" stroke-linecap="round"/>
      <path d="M44 56q-2-14 10-18q8 2 8 12q-6 8-18 6z" fill="#D9452E"/><path d="M62 54q2-14 14-12q6 6 2 14q-8 4-16-2z" fill="#C73A22"/>
      <path d="M48 50q4-6 10-8M66 50q4-5 9-6" stroke="#F3C9A8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="56" cy="44" r="1.2" fill="#FFFFFF"/><circle cx="70" cy="46" r="1.2" fill="#FFFFFF"/><path d="M58 34l4 6" stroke="#7FB15A" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M20 58q0 38 40 38t40-38z" fill="#EDE3D0"/><path d="M24 70q36 14 72 0" stroke="#7FA3C4" stroke-width="3" fill="none"/><path d="M30 80q30 10 60 0" stroke="#7FA3C4" stroke-width="1.3" fill="none" stroke-dasharray="2 4"/>
      <rect x="48" y="94" width="24" height="5" rx="2.5" fill="#D8CAB0"/>
      <path d="M100 28l-12 40M106 30l-14 38" stroke="#C9CED4" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  gukbap: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M42 40q-4-6 0-12M60 36q-4-6 0-12M78 40q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M18 58q2 40 42 40t42-40z" fill="#4A3A32"/><path d="M24 74q36 14 72 0M28 86q32 10 64 0" stroke="#3A2D26" stroke-width="1.6" fill="none"/>
      <ellipse cx="60" cy="58" rx="42" ry="11" fill="#5E4A40"/><ellipse cx="60" cy="57.5" rx="36" ry="8" fill="#F4EBDC"/>
      <ellipse cx="48" cy="56" rx="9" ry="4" fill="#E8C8B0" stroke="#C99A7E" stroke-width="1"/><ellipse cx="64" cy="54" rx="9" ry="4" fill="#EDD3BF" stroke="#C99A7E" stroke-width="1"/><ellipse cx="74" cy="59" rx="8" ry="3.6" fill="#E8C8B0" stroke="#C99A7E" stroke-width="1"/>
      <g stroke="#7FB15A" stroke-width="1.6" fill="none"><circle cx="40" cy="60" r="2.2"/><circle cx="56" cy="60" r="2.2"/><circle cx="68" cy="61" r="2"/><circle cx="82" cy="56" r="2.2"/><circle cx="58" cy="52" r="1.8"/></g>
      <circle cx="50" cy="61" r="1.2" fill="#D9452E"/><circle cx="76" cy="54" r="1.2" fill="#D9452E"/>
      <path d="M98 26l-12 34" stroke="#C9CED4" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="100" cy="22" rx="4.4" ry="6.4" fill="#C9CED4" transform="rotate(20 100 22)"/></svg>`,
  tteokbokki: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <rect x="4" y="68" width="14" height="6" rx="3" fill="#2B2826"/><rect x="102" y="68" width="14" height="6" rx="3" fill="#2B2826"/>
      <path d="M14 70q0 26 46 26t46-26z" fill="#3E3A36"/><ellipse cx="60" cy="70" rx="46" ry="18" fill="#55504C"/><ellipse cx="60" cy="69" rx="41" ry="14.5" fill="#D9452E"/>
      <g fill="#F6E7D2" stroke="#E8A08A" stroke-width="1"><rect x="28" y="62" width="20" height="7.4" rx="3.7" transform="rotate(-12 38 66)"/><rect x="50" y="70" width="20" height="7.4" rx="3.7" transform="rotate(8 60 74)"/><rect x="64" y="58" width="20" height="7.4" rx="3.7" transform="rotate(-20 74 62)"/><rect x="36" y="74" width="18" height="7" rx="3.5" transform="rotate(14 45 77)"/><rect x="74" y="70" width="18" height="7" rx="3.5" transform="rotate(-6 83 73)"/></g>
      <path d="M50 58l12-4 2 9z" fill="#E8C690"/><path d="M86 62l10 4-8 6z" fill="#E8C690"/>
      <ellipse cx="62" cy="62" rx="8" ry="5" fill="#FFFFFF"/><ellipse cx="62" cy="62" rx="4" ry="3" fill="#F2B544"/>
      <g stroke="#7FB15A" stroke-width="1.6" fill="none"><circle cx="32" cy="72" r="2"/><circle cx="80" cy="64" r="2"/><circle cx="58" cy="80" r="2"/></g></svg>`,
  gamjatang: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <path d="M44 34q-4-6 0-12M62 30q-4-6 0-12M80 34q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="4" y="60" width="16" height="7" rx="3.5" fill="#55504C"/><rect x="100" y="60" width="16" height="7" rx="3.5" fill="#55504C"/>
      <path d="M14 60q0 36 46 36t46-36z" fill="#3E3A36"/><ellipse cx="60" cy="60" rx="46" ry="14" fill="#55504C"/><ellipse cx="60" cy="59" rx="41" ry="11" fill="#C8502E"/>
      <path d="M32 54q6-14 18-8q8-6 12 4q-4 10-14 8q-10 6-16-4z" fill="#F3E6D2"/><path d="M38 52q6-4 12-2q4-2 8 2" stroke="#A5573A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M64 50q8-8 16-2q8 0 8 8q-6 8-14 4q-10 2-10-10z" fill="#F3E6D2"/><path d="M68 54q6-4 12 0" stroke="#A5573A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="54" cy="64" rx="8" ry="5" fill="#E8C690"/><ellipse cx="84" cy="64" rx="6.4" ry="4.2" fill="#E2B970"/>
      <path d="M26 62q8-8 14 0q-6 6-14 0z" fill="#5E8F4A"/><path d="M66 66q8-8 14 0q-6 6-14 0z" fill="#5E8F4A"/><path d="M27 62h12M67 66h12" stroke="#8DBF6A" stroke-width="1"/>
      <circle cx="46" cy="60" r="1.2" fill="#FBF6EC"/><circle cx="74" cy="60" r="1.2" fill="#FBF6EC"/><circle cx="60" cy="56" r="1.2" fill="#FBF6EC"/></svg>`,
  jjamppong: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M44 36q-4-6 0-12M62 32q-4-6 0-12M80 36q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="58" rx="44" ry="12" fill="#E7DCC8"/><ellipse cx="60" cy="58" rx="39" ry="9.5" fill="#C73A22"/>
      <path d="M30 60q6-4 12 0t12 0 12 0 12 0 12 0" stroke="#F2C94C" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M34 52q8-10 18-4q-6 10-18 4z" fill="#3E4660"/><path d="M36 52q6-4 14-3" stroke="#E8A08A" stroke-width="3" stroke-linecap="round"/>
      <path d="M66 50q10-8 18 0q-8 8-18 0z" fill="#3E4660"/><path d="M68 50q7-3 14 0" stroke="#E8A08A" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="56" cy="56" rx="6" ry="3.4" fill="none" stroke="#FBF6EC" stroke-width="2.4"/><ellipse cx="80" cy="60" rx="5" ry="3" fill="none" stroke="#FBF6EC" stroke-width="2.4"/>
      <path d="M40 62q6-3 10 2M62 64q6-4 10 0" stroke="#B8DA94" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="48" cy="56" r="1.4" fill="#2B2826"/><circle cx="70" cy="57" r="1.4" fill="#2B2826"/>
      <path d="M16 60q0 38 44 38t44-38q-20 10-44 10t-44-10z" fill="#EDE3D0"/><path d="M24 76q36 12 72 0" stroke="#D9452E" stroke-width="2.6" fill="none" stroke-dasharray="6 4"/>
      <rect x="46" y="94" width="28" height="5" rx="2.5" fill="#D8CAB0"/></svg>`,
  dolsotBulgogi: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M14 90h92l-6 10H20z" fill="#8E5A34"/><path d="M14 90h92" stroke="#B88A5E" stroke-width="3"/>
      <path d="M44 40q-4-6 0-12M60 36q-4-6 0-12M76 40q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M20 60q2 30 40 30t40-30z" fill="#2B2826"/><ellipse cx="60" cy="60" rx="40" ry="11" fill="#3E3A36"/><ellipse cx="60" cy="59" rx="35" ry="8.4" fill="#FBF6EC"/>
      <path d="M34 58q8-12 26-12t26 12q-12 6-26 6t-26-6z" fill="#6B3A22"/>
      <path d="M40 54l8 4M52 50l8 4M64 50l8 4M74 54l6 3" stroke="#3E2216" stroke-width="2" stroke-linecap="round"/>
      <path d="M44 50q4-2 8 0M62 48q4-2 8 0" stroke="#A86A42" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g stroke="#7FB15A" stroke-width="1.6" fill="none"><circle cx="50" cy="56" r="2"/><circle cx="70" cy="56" r="2"/><circle cx="60" cy="52" r="1.8"/></g>
      <circle cx="56" cy="58" r="1" fill="#FBF6EC"/><circle cx="66" cy="52" r="1" fill="#FBF6EC"/><circle cx="46" cy="54" r="1" fill="#FBF6EC"/>
      <circle cx="82" cy="58" r="4.4" fill="#F2B544"/>
      <path d="M100 26l-12 36" stroke="#C9CED4" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="102" cy="22" rx="4" ry="6" fill="#C9CED4" transform="rotate(20 102 22)"/></svg>`,
  wooSamgyup: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E6DAC4"/>
      <ellipse cx="60" cy="74" rx="48" ry="20" fill="#E7DCC8"/><ellipse cx="60" cy="71" rx="48" ry="20" fill="#FBF6EC"/><ellipse cx="60" cy="71" rx="40" ry="15" fill="none" stroke="#E6DAC4" stroke-width="1.4"/>
      <g transform="rotate(-10 40 66)"><path d="M24 70q2-14 16-12t16 6q-4 12-18 12t-14-6z" fill="#E07A6A"/><path d="M28 66q8-4 14 0t10 0M30 72q8-3 14 1" stroke="#FBEDE6" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      <g transform="rotate(6 62 64)"><path d="M46 66q2-14 16-12t16 6q-4 12-18 12t-14-6z" fill="#D9604F"/><path d="M50 62q8-4 14 0t10 0M52 68q8-3 14 1" stroke="#FBEDE6" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      <g transform="rotate(-4 82 72)"><path d="M66 76q2-14 16-12t16 6q-4 12-18 12t-14-6z" fill="#E07A6A"/><path d="M70 72q8-4 14 0t10 0M72 78q8-3 14 1" stroke="#FBEDE6" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      <path d="M40 82q6-6 12 0q-6 5-12 0z" fill="#8DBF6A"/><circle cx="34" cy="80" r="2.6" fill="#F6EFC8"/>
      <path d="M98 26l-10 34M104 28l-12 34" stroke="#B88A5E" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  charcoalGrill: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="104" rx="46" ry="5" fill="#E6DAC4"/>
      <path d="M22 64l6 32q32 8 64 0l6-32z" fill="#A5573A"/><path d="M26 76q34 8 68 0M28 88q32 7 64 0" stroke="#8A4630" stroke-width="1.6" fill="none"/>
      <ellipse cx="60" cy="64" rx="40" ry="13" fill="#8A4630"/><ellipse cx="60" cy="64" rx="35" ry="10" fill="#F08A3C"/>
      <ellipse cx="60" cy="62" rx="36" ry="11" fill="none" stroke="#C9AE8C" stroke-width="2.2"/>
      <g stroke="#C9AE8C" stroke-width="1.3"><path d="M28 62h64M30 58h60M30 66h60M44 52v20M60 51v22M76 52v20"/></g>
      <rect x="34" y="54" width="20" height="7" rx="2.5" fill="#B5603E" transform="rotate(-10 44 57)"/><path d="M37 57h14" stroke="#EFC7B0" stroke-width="1.5" transform="rotate(-10 44 57)"/>
      <rect x="60" y="58" width="20" height="7" rx="2.5" fill="#C9744E" transform="rotate(8 70 61)"/><path d="M63 61h14" stroke="#F3D3C0" stroke-width="1.5" transform="rotate(8 70 61)"/>
      <path d="M80 54q4-6 8 0z" fill="#C2A27C"/><path d="M83.5 54v4" stroke="#C2A27C" stroke-width="2.4"/><circle cx="54" cy="66" r="2.6" fill="#F6EFC8"/>
      <path d="M44 38q-4-6 0-12M60 34q-4-6 0-12M76 38q-4-6 0-12" stroke="#D3CABB" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M100 24l-6 36M106 26l-10 34" stroke="#9EA6AE" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  xlb: `<svg viewBox="0 0 120 120">
      <ellipse cx="60" cy="74" rx="48" ry="22" fill="#D9B57A"/>
      <ellipse cx="60" cy="66" rx="44" ry="16" fill="#C49A5E"/>
      <path d="M28 70a14 14 0 0 1 28 0zM64 70a14 14 0 0 1 28 0zM46 60a14 14 0 0 1 28 0z" fill="#FBF3E2"/>
      <circle cx="42" cy="56" r="2" fill="#EADBC0"/><circle cx="78" cy="56" r="2" fill="#EADBC0"/><circle cx="60" cy="46" r="2" fill="#EADBC0"/>
      <rect x="12" y="84" width="96" height="6" rx="3" fill="#B48B56"/></svg>`,
  scallop: `<svg viewBox="0 0 120 120">
      <path d="M60 96L18 50c4-20 22-32 42-32s38 12 42 32z" fill="#F4C2A6"/>
      <path d="M60 96L34 30M60 96V22M60 96L86 30M60 96L22 44M60 96l38-52" stroke="#E8A486" stroke-width="3"/>
      <rect x="50" y="90" width="20" height="10" rx="3" fill="#E8A486"/>
      <circle cx="94" cy="88" r="9" fill="#F2C94C"/><path d="M94 82v12" stroke="#E9B44C" stroke-width="2"/></svg>`
};
