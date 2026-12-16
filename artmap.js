/* PumpQuest 1.3 — CANONICAL masks shared by every front/back art skin.
   Paths are calibrated to the locked universal 941×1672 anatomy template in a 941 × 1672 viewBox.
   Maps reflect workout LOGGING RECENCY, not actual muscle recovery or medical readiness. */
(function(root){'use strict';
 const FRONT={
  upperChest:'M368 365 Q418 363 467 378 L468 419 Q430 402 381 426 L345 411Z M484 379 Q542 361 591 368 L610 412 Q562 399 485 421Z',
  lowerChest:'M347 422 Q402 426 470 427 L469 492 Q429 506 386 483Z M487 428 Q562 422 607 422 L576 487 Q530 511 485 494Z',
  frontDelts:'M309 349 Q264 341 229 383 Q209 414 230 471 L303 459 Q323 422 345 390Z M624 381 Q659 342 702 362 Q746 387 729 457 L657 460 Q641 418 624 381Z',
  sideDelts:'M224 385 Q189 403 186 468 L215 507 L237 471Z M729 395 Q772 411 772 473 L740 507 L731 468Z',
  biceps:'M223 492 Q260 473 294 489 L283 603 Q263 654 224 633 L199 577Z M652 494 Q684 473 720 488 L747 578 Q733 638 697 637 L670 605Z',
  forearms:'M188 616 Q217 624 257 641 L225 744 L157 768 Q135 731 149 692Z M689 640 Q733 617 762 613 L790 692 Q806 727 785 761 L714 744Z',
  abs:'M419 495 L470 512 L470 696 Q434 686 405 661 L399 552Z M486 512 L532 493 L559 545 L545 659 Q518 689 485 693Z',
  obliques:'M367 498 Q388 516 401 541 L400 637 L368 613 L350 552Z M556 535 Q574 511 597 495 L616 548 L585 616 L553 641Z',
  quads:'M311 823 Q377 790 441 826 L438 1044 Q423 1135 345 1149 Q295 1104 282 1003Z M516 829 Q571 786 646 817 L673 1007 Q655 1101 605 1144 Q533 1136 520 1051Z',
  adductors:'M439 836 L464 845 L465 1071 L441 1025Z M492 846 L516 832 L515 1026 L493 1071Z',
  calves:'M288 1162 Q336 1148 377 1163 L373 1302 L337 1346 L294 1285Z M575 1161 Q625 1145 672 1162 L656 1300 L615 1343 L576 1277Z'
 };
 const BACK={
  traps:'M404 325 Q456 359 481 378 Q514 360 553 324 L551 420 Q508 433 479 455 Q447 435 409 424Z',
  rearDelts:'M382 350 Q346 351 322 389 L308 466 L392 463 L415 420Z M551 414 L574 355 Q622 348 653 398 L654 463 L572 468Z',
  sideDelts:'M320 398 Q295 411 291 455 L317 499 L348 460Z M641 397 Q674 414 673 454 L644 501 L620 455Z',
  triceps:'M306 495 Q341 466 373 490 L361 607 L302 625 L284 567Z M590 494 Q627 465 658 491 L684 570 L654 623 L600 609Z',
  forearms:'M288 624 L358 630 L332 765 L279 782 Q255 738 273 695Z M620 628 L674 620 L703 694 Q719 740 692 787 L641 768Z',
  lats:'M381 471 L433 483 L432 659 L376 716 Q356 621 365 542Z M520 484 L574 471 L591 549 Q596 643 577 713 L520 662Z',
  midBack:'M437 454 Q480 484 519 453 L520 634 L481 668 L437 633Z',
  lowerBack:'M420 662 L479 685 L539 663 L556 750 L407 749Z',
  glutes:'M378 774 L474 770 L470 866 L383 877Z M485 770 L582 772 L583 875 L487 869Z',
  hamstrings:'M369 880 Q415 857 469 874 L464 1052 L401 1115 L360 1037Z M486 877 Q541 854 588 881 L600 1041 L558 1109 L493 1051Z',
  calves:'M362 1120 L420 1124 L409 1276 L369 1321 L343 1271Z M547 1125 L605 1119 L616 1264 L582 1327 L550 1279Z'
 };
 // Original PQ2 vector character. The visible muscle plates and hit regions share the identical path data.
 function championVector(side,region,level=1,gear={},color='lime'){
 const back=side==='back';
 const silhouette=back?'M405 310 Q367 326 328 361 Q287 390 283 466 L276 569 260 710 Q247 767 279 801 L328 797 356 707 381 650 371 767 354 870 350 1043 337 1265 341 1365 320 1404 Q318 1433 355 1433 H424 L439 1388 431 1286 477 1014 526 1287 517 1390 531 1433 H604 Q643 1432 640 1408 L618 1364 622 1260 608 1040 602 870 587 767 577 650 605 712 637 797 693 801 Q727 776 711 710 L685 565 674 463 Q670 389 631 360 L551 311Z':'M405 310 Q350 328 286 344 Q214 341 184 401 L180 486 183 570 139 691 Q119 740 147 785 L205 798 Q230 784 243 746 L284 638 312 504 347 550 350 660 318 802 280 897 274 1001 281 1143 280 1285 291 1375 267 1408 Q263 1433 302 1433 H383 L402 1380 394 1282 468 1074 478 1007 492 1074 568 1282 559 1380 577 1433 H657 Q695 1433 690 1408 L669 1375 679 1285 677 1142 680 1001 674 897 644 802 614 661 616 549 648 504 669 640 712 745 Q725 784 750 798 L806 785 Q831 740 811 692 L770 570 775 486 769 402 Q741 341 672 344 L551 311Z';
 const accent={lime:'#d8f598',teal:'#72f6ed',pink:'#fe8db6',amber:'#ffc27c'}[color]||'#d8f598';
 const aura=gear.aura&&gear.aura!=='base',head=gear.head||'base',outfit=gear.outfit||'base';
 const plates=Object.entries(region).map(([id,d],i)=>`<path d="${d}" fill="url(#pq2-muscle)" stroke="#172126" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff1c7" stroke-opacity=".19" stroke-width="2" stroke-linejoin="round"/>`).join('');
 return `<g class="pq2-vector" pointer-events="none"><defs>
 <linearGradient id="pq2-skin" x1="0" x2="1" y1="0" y2=".8"><stop stop-color="#f0b67e"/><stop offset=".32" stop-color="#ba7250"/><stop offset=".72" stop-color="#824337"/><stop offset="1" stop-color="#442c30"/></linearGradient>
 <linearGradient id="pq2-muscle" x1="0" x2=".9" y1="0" y2="1"><stop stop-color="#f5c18d"/><stop offset=".36" stop-color="#c2835b"/><stop offset=".73" stop-color="#99523f"/><stop offset="1" stop-color="#623732"/></linearGradient>
 <linearGradient id="pq2-cloth" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#405756"/><stop offset=".48" stop-color="#263a3d"/><stop offset="1" stop-color="#121b22"/></linearGradient>
 <linearGradient id="pq2-hair" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#34484b"/><stop offset="1" stop-color="#152024"/></linearGradient></defs>
 <ellipse cx="478" cy="1450" rx="300" ry="33" fill="#05090a" opacity=".65"/>
 ${aura?`<g class="pq2-aura" opacity=".55" fill="none" stroke="${accent}"><ellipse cx="478" cy="765" rx="405" ry="650" stroke-width="4" stroke-dasharray="20 26"/><ellipse cx="478" cy="765" rx="425" ry="665" stroke-width="2" opacity=".5"/></g>`:''}
 ${level>=5?`<path d="M365 330 L300 255 342 365 M592 330 L657 255 614 365" fill="${accent}" opacity=".18"/>`:''}
 <path d="${silhouette}" fill="url(#pq2-skin)" stroke="#10191e" stroke-width="13" stroke-linejoin="round"/>
 <path d="M431 269 L421 331 478 363 535 331 525 269Z" fill="url(#pq2-skin)" stroke="#172126" stroke-width="8"/>
 <path d="M413 211 Q408 162 443 142 L479 132 523 145 Q554 164 547 213 L549 266 520 310 478 328 437 310 408 267Z" fill="url(#pq2-skin)" stroke="#172126" stroke-width="10"/>
 ${back?'<path d="M408 231 L404 184 426 148 471 128 514 133 552 164 555 228 532 272 499 286 459 285 426 269Z" fill="url(#pq2-hair)" stroke="#10191e" stroke-width="8"/><path d="M455 152 436 190 448 253 M492 144 507 179 503 258" fill="none" stroke="#667576" stroke-width="5" opacity=".55"/>':'<path d="M407 224 L401 177 425 144 455 138 477 112 502 142 529 135 553 166 554 218 532 205 520 173 480 194 438 180 421 224Z" fill="url(#pq2-hair)" stroke="#10191e" stroke-width="8"/><path d="M428 235 451 229 464 242 435 246Z M494 242 508 229 531 235 524 246Z" fill="#d8f598" stroke="#253531" stroke-width="4"/><path d="M477 240 468 266 484 270 M453 287 Q478 300 504 287" fill="none" stroke="#593731" stroke-width="7" stroke-linecap="round"/><path d="M435 218 462 224 M495 224 522 218" stroke="#18282b" stroke-width="8" stroke-linecap="round"/>'}
 ${plates}
 <path d="${back?'M373 721 Q480 747 584 721 L599 857 582 879 488 879 477 865 468 879 380 879 355 855Z':'M350 659 Q478 712 614 659 L645 807 646 830 519 842 479 814 438 842 311 829 310 805Z'}" fill="url(#pq2-cloth)" stroke="#142126" stroke-width="10" stroke-linejoin="round"/>
 <path d="${back?'M373 742 Q480 773 583 742':'M350 685 Q478 735 614 685'}" fill="none" stroke="#bfd58c" stroke-width="10" opacity=".9"/>
 <path d="${back?'M345 1322 427 1322 437 1390 422 1431 349 1431 321 1415 342 1374Z M550 1322 620 1322 621 1374 643 1415 602 1431 530 1431 515 1390Z':'M291 1340 393 1340 405 1388 383 1431 299 1431 267 1414 289 1376Z M568 1340 668 1340 670 1376 690 1414 659 1431 577 1431 557 1388Z'}" fill="url(#pq2-cloth)" stroke="#111a20" stroke-width="10" stroke-linejoin="round"/>
 <path d="${back?'M267 740 338 753 330 780 280 799 261 774Z M636 752 708 738 716 774 692 799 642 780Z':'M140 723 224 744 216 782 194 798 149 781 131 752Z M730 744 813 722 823 752 805 781 752 798 731 782Z'}" fill="url(#pq2-cloth)" stroke="#142126" stroke-width="8"/>
 <path d="${back?'M388 814 402 844 425 823':'M451 747 479 772 507 747 479 791Z'}" fill="none" stroke="#d8f598" stroke-width="7" stroke-linejoin="round"/>
 ${outfit!=='base'?`<path d="${back?'M270 704 L345 723 333 764 260 749Z M635 723 L710 704 720 749 647 764Z':'M142 701 L232 723 222 763 132 741Z M721 723 L810 701 821 741 731 763Z'}" fill="${outfit==='gold'?'#e7b66e':accent}" stroke="#142126" stroke-width="6"/>`:''}
 ${head==='shades'&&!back?'<path d="M419 228 L470 230 470 253 434 255 419 241Z M485 230 L537 228 537 241 522 255 485 253Z M470 236 H485" fill="#142126" stroke="#e7b66e" stroke-width="5"/>':''}
 ${head==='crown'?'<path d="M413 169 L405 109 446 139 478 89 510 139 551 109 543 169Z" fill="#e7b66e" stroke="#503c2d" stroke-width="7"/>':''}
 </g>`;
 }
 const statusClass=s=>['hot','warm','neutral','cold','untracked'].includes(s)?s:'untracked';
 function draw({side='front',skin='stormhorn',zones={},selected='',demo=false,active=true,level=1,gear={},color='lime'}={}){
  const isBack=side==='back',contract=root.PQ_SKIN_CONTRACT;
  const registered=contract?.resolve(skin);const art=registered?.[side]||'./assets/champion-stormhorn-'+side+'.webp';
  const qa=!!(root.location?.search||'').match(/(?:\?|&)artQA=1(?:&|$)/);
  const region=isBack?BACK:FRONT;
  const paths=Object.entries(region).map(([id,d])=>{
   let z=zones[id]||{label:id,status:'untracked'};let status=statusClass(z.status);
   const title=(z.label||id)+': '+(status==='cold'?`${z.days} days since last logged session`:status==='untracked'?'no logged sets':status+' · '+(z.days??0)+' days');
   return `<g class="pq-anatomy-region state-${status} ${selected===id?'is-active':''}" data-action="artZone" data-zone="${id}" role="button" tabindex="0" aria-label="${title}" style="cursor:pointer"><path class="pq-muscle-aura" d="${d}"/><path class="pq-muscle-fill" d="${d}"/><title>${title}</title></g>`;
  }).join('');
  return `<div class="pq-art-scene pq-art-${side}" aria-label="PumpQuest front-and-back character illustration with directly highlighted muscles"><svg class="pq-art-svg" viewBox="0 0 941 1672" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Tap a highlighted body region to inspect its logged training history"><defs><filter id="pq-heat-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><linearGradient id="pq-back-edge-fade"><stop offset="0%" stop-color="black"/><stop offset="13%" stop-color="white"/><stop offset="87%" stop-color="white"/><stop offset="100%" stop-color="black"/></linearGradient><mask id="pq-back-sides" maskUnits="userSpaceOnUse"><rect width="941" height="1672" fill="url(#pq-back-edge-fade)"/></mask><radialGradient id="pq-sheen"><stop stop-color="#b4f8ff" stop-opacity=".65"/><stop offset="1" stop-color="#37aaff" stop-opacity="0"/></radialGradient></defs>${/(?:\\?|&)classic=1(?:&|$)/.test(root.location?.search||'')? `<image href="${skin==='stormhorn'&&root.PQ_ART_ASSETS?.[side]||art}" width="941" height="1672" x="0" y="0" preserveAspectRatio="none"/>`:championVector(side,region,level,gear,color)}<g class="pq-heatmap ${active?'':'pq-heatmap-off'}">${paths}</g>${!isBack?'<g class="pq-eye-lights" aria-hidden="true"><ellipse cx="447" cy="250" rx="16" ry="9" fill="url(#pq-sheen)"/><ellipse cx="514" cy="249" rx="16" ry="9" fill="url(#pq-sheen)"/></g>':''}${qa&&contract?contract.guide(side):''}</svg><div class="pq-air-particles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>${demo?'<div class="pq-demo-watermark">VISUAL DEMO · NO WORKOUT ADDED</div>':''}</div>`;
 }
 root.PQ_ART={draw,FRONT,BACK,rigId:'pq-19-region-art-v1'};
})(typeof window!=='undefined'?window:globalThis);