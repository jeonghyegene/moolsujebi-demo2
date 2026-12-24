// Links tapped inside a chat or social app open in that app's own small browser. Hand them to the phone's default browser.
(()=>{
 const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/i.test(ua),android=/Android/i.test(ua),here=location.href;
 const kakao=/KAKAOTALK/i.test(ua)&&!/scrap/i.test(ua),line=/\bLine\//i.test(ua),
  other=/Instagram|FBAN|FBAV|FB_IAB|Threads|Barcelona|Twitter|TikTok|musical_ly|BytedanceWebview|NAVER\(inapp|DaumApps|everytimeApp|LinkedInApp|Snapchat/i.test(ua);
 if(!(ios||android)||!(kakao||line||other))return;
 let out='';
 if(kakao)out='kakaotalk://web/openExternal?url='+encodeURIComponent(here);
 else if(line){const u=new URL(here);if(u.searchParams.has('openExternalBrowser'))return;u.searchParams.set('openExternalBrowser','1');out=u.href}
 else if(android)out='intent://'+(()=>{const u=new URL(here),at=u.hash.replace(/^#\/?/,'');u.hash='';if(at)u.searchParams.set('to',at);return u.href.replace(/^https?:\/\//,'')})()+'#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end';
 let stay=false;try{stay=sessionStorage.getItem('mul.stay')==='1'}catch{}
 if(stay)return;
 const show=()=>{
  const el=document.createElement('div');el.id='openOut';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','openOutTitle');
  el.innerHTML='<div class="openOutCard"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 6c.6.5 1.2 1 2.500 1C7 7 7 5 9.500 5c2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1"/><path d="M2 12c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1"/><path d="M2 18c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1"/></svg>'+
   '<h2 id="openOutTitle">'+(out?'기본 브라우저에서 열게요':'기본 브라우저에서 열어 주세요')+'</h2><p>'+(out?'자동으로 안 넘어가면 아래 버튼을 눌러 주세요.':'화면 위나 아래의 메뉴(···)에서<br>‘외부 브라우저에서 열기’를 눌러 주세요.')+'</p>'+
   (out?'<a class="primary" href="'+out.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">기본 브라우저로 열기</a>':'<button type="button" class="primary" id="openOutCopy">주소 복사하기</button>')+
   '<button type="button" class="quiet" id="openOutStay">그냥 여기서 볼게요</button></div>';
  document.body.append(el);
  el.querySelector('#openOutStay').onclick=()=>{try{sessionStorage.setItem('mul.stay','1')}catch{}el.remove()};
  const copy=el.querySelector('#openOutCopy');
  if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(here);copy.textContent='복사했어요. 브라우저에 붙여 넣어 주세요'}catch{copy.textContent=here.replace(/^https?:\/\//,'')}}
 };
 // The notice goes up first, so there is something to tap if the app ignores the request.
 show();
 if(out)setTimeout(()=>{location.href=out},60)
})();
