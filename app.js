'use strict'
const {tt, yt, replays, apps} = JSON.parse(document.querySelector('#records').textContent)
const {name:artist,email,companies:co,market,brands,school,event:festival} = person
const root = document.querySelector('#root')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const work = [
 ['live','라이브커머스','구성·연출','멜킨스포츠','Live commerce'],
 ['shopping','쇼핑 숏폼','기획·연출·AI 생성·편집',market,'Shopping shorts'],
 ['tiktok','글로벌 틱톡','촬영·편집','롯데홈쇼핑','Global TikTok'],
 ['promo','홍보영상','입찰 제안·구성·3D·편집','한국전력연구원 · 남재건설','Brand film'],
 ['education','금융·법률 교육영상','대본·현장 연출·편집','우리은행 × EBS · 법무부','Educational films'],
 ['series','교육 시리즈','멀티캠 촬영·편집','서울시교육청','Education series'],
 ['kids','어린이 영어 영상','촬영·편집·애니메이션','노부영','English for kids'],
 ['apps','개인 앱','UI/UX 설계·개발','취미픽 · 액티비티 로그 외','Personal apps']
]
const notes = {
 naknak:['질문 13개로 찾은 취미를 네 단계로 시작하는 앱','화면마다 할 일 하나, 나머지는 한 줄 링크로 낮춤','추천에서 끝내지 않고 4단계 시작까지, 할 일 아래 입문 영상·동호회 링크','가입 없이 바로 시작, 답과 기록은 기기 안에만 저장'],
 activity:['오늘의 컨디션에 맞춘 운동과 식단, 기록 분석','두 번 누르면 오늘 루틴, 운동 중에는 동작 하나와 버튼 하나','분석은 첫 줄 결론, 해석과 근거는 눌러서 확인','숫자와 버튼 이름마다 한 가지 뜻, 운동 끝 숫자에 기준 표시'],
 look:['매일 새 구도로 찍은 옷 사진을 한 달 달력과 룩북으로','오늘의 구도 예시 아래에 촬영 버튼 배치','날짜별 사진과 연속 기록을 한 달 단위로 표시','월말 룩북을 한 장으로 저장'],
 habit:['매일 습관을 체크할 때마다 네 단계로 자라는 토끼','토끼의 모습과 다음 단계까지 남은 횟수를 함께 표시','마지막 체크 뒤 완료 상태로 버튼 변경','꾸미기와 최근 15주 기록을 탭으로 분리'],
 mealprep:['한 끼 예산에 맞춘 일주일 도시락과 장보기 목록','인원·기간·한 끼 예산을 정한 뒤 예상 비용과 비교','장보기 목록에서 집에 있는 양념 제외','두 메뉴의 조리 순서를 다섯 단계로 통합'],
 jobanimal:['흥미에 맞는 직업 선택부터 매일의 진로 준비까지','흥미 유형에 맞는 직업에서 준비 단계로 연결','오늘 할 일과 예상 시간을 함께 표시','주간 일정과 목표일까지 남은 날짜를 한 화면에 배치']
}
const icon = (type='right') => {
 const paths={right:'M5 12h14m-6-6 6 6-6 6',left:'M19 12H5m6 6-6-6 6-6',down:'M12 4v16m-6-6 6 6 6-6',out:'M5 19 19 5M6 5h13v13',mail:'M2 5h20v14H2zM2 6l10 8 10-8',close:'M5 5l14 14M5 19 19 5'}
 return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="${paths[type]}"/></svg>`
}
const img=(path,alt='')=>`<img draggable="false" src="img/${path}" alt="${alt}">`
const rule=s=>`<div class="rule">${s}</div>`
const mail=(text=email)=>`<a class="pill" href="mailto:${email}">${icon('mail')}${text}</a>`
const outside=(url,label,cls='')=>`<a class="external ${cls}" href="${url}" target="_blank" rel="noopener">${label}${icon('out')}</a>`
const brief=(heading,desc)=>`<div class="brief"><h2>${heading}</h2><p>${desc}</p></div>`
const date=d=>d.slice(5).replace('-','.')
const tab=(labels,selected)=>`<div class="tabs">${labels.map((l,i)=>`<button data-tab="${i}" aria-pressed="${selected===i}">${l}</button>`).join('')}</div>`
const head=(key,name,meta)=>`<div class="intro">${rule(work.find(w=>w[0]===key)[4])}<h1>${name}</h1><p>${meta}</p></div>`
const tryable=id=>['naknak','mealprep','jobanimal'].includes(id)
function header(path) {
 const isApp=path.startsWith('apps/'), back=isApp?(path.endsWith('/try')?path.slice(0,-4):'apps'):''
 return `<header><a class="logo" href="#/">Video Portfolio<span>.</span></a>
 <nav>${path?`<a class="back" data-back href="#/${back}">${icon('left')}${back==='apps'?'앱 목록':back?'화면 보기':'홈'}</a>`:''}
 ${!isApp?'<a href="#/apps">개인 앱</a>':''}
 <a href="#/career">경력·연락처</a></nav></header>`
}
function home() {
 return `<section class="hero">
 <div><h1>${artist}<span>영상 PD</span></h1>
 <h2>라이브커머스 · 숏폼 · 홍보·교육 영상</h2>
 <p>시청자의 이해와 구매를 위한 방송 구성과 대본 설계<br>현장 연출부터 촬영·편집까지</p>
 <div class="actions"><button class="pill primary" data-work>작품 보기 ${icon('down')}</button>${mail('이메일')}</div></div>
 <a class="reel" href="#/tiktok" aria-label="롯데홈쇼핑 글로벌 틱톡 보기">
 <div>${[15,31,17].map(n=>img('tt_'+n+'.jpg')).join('')}</div>
 <span>롯데홈쇼핑 · 글로벌 틱톡 ${icon('out')}</span></a></section>
 <section id="work" tabindex="-1">${rule('Selected work')}
 ${work.map(([key,title,role,brand])=>`<a class="line" href="#/${key}"><strong>${title}</strong><span>${role}</span><span>${brand}</span>${icon()}</a>`).join('')}</section>`
}
function live() {
 return head('live','멜킨스포츠','네이버 쇼핑 라이브 &nbsp;·&nbsp; 2026.03 – 06 &nbsp;·&nbsp; '+co[1]+' 라이브 PD')+
 `<section class="below">${rule('방송 다시 보기')}<div class="covers">${replays.map(r=>outside(r.url,img(r.cover.slice(4),'멜킨스포츠 방송')+date(r.date))).join('')}</div></section>
 <section class="split"><div class="stills">${[1,2,3,4].map(n=>img('p08_'+n+'.png','방송 화면 '+n)).join('')}</div>
 <div>${brief('운동기구 시연 뒤 가격 안내','사양·할인 중심에서 집에서 쓰는 상황 중심으로 전환. 달리기 입문자 등 구매층에 맞춘 시연과 제품 근접 촬영. 내구성·디자인 소개 후 방송 말미에 할인 가격 안내.')}
 ${brief('방송 준비와 현장 연출','마케터와 제품 선정, 마케터·MD와 가격 및 기획 협의. 방송 구성·대본·쇼호스트 섭외·제품 진열·카메라·연출.')}
 <div class="result"><strong>회당 매출 평소의 2~3배, <span>회당 1,000만 원</span></strong><p>네이버 쇼핑 라이브 앵콜 편성 · 방송 시간대 조정</p></div></div></section>`
}
function shopping(){
 return head('shopping',market,'2026.10 – 11 &nbsp;·&nbsp; '+co[3]+' &nbsp;·&nbsp; 기획·연출·AI 생성·편집')+
 `<section class="shopping">${brief('브랜드별 쇼핑 숏폼 5편','오픈마켓 앱 공개작')}
 <div class="clips deals">${brands.split('·').map((b,i)=>`<figure><div class="player">${play('video/om_'+(i+1)+'.mp4','om_'+(i+1)+'.jpg',b)}</div><figcaption><b>${b}</b></figcaption></figure>`).join('')}</div></section>`
}
function clips(i){
 const list=tt.filter(t=>i===0?t.pick:i===1?t.series==='뷰티 숏폼':t.series==='Drawing Seoul')
 const sub=['직접 촬영·편집한 대표작','입점 브랜드 숏폼 · POV, 루틴, 페이퍼아트','이태원·홍대·종로 · 각 4편 촬영, 총 9편 편집'][i]
 return `<p>${sub}</p><div class="clips ${i?'':'picks'}">${list.map((t,j)=>{
 const label=i===0?['헤어 마스크','뷰티 파우치','종로 EP.02'][j]:i===2?['이태원','홍대','종로'][Math.floor(j/4)]+' EP.0'+(j%4+1):''
 return `<figure><div class="player">${play(t.embed,t.thumb.slice(4),label||date(t.date)+' 뷰티 숏폼')}</div>
 <figcaption>${label?'<b>'+label+'</b>':''}<div>${date(t.date)} 게시 <span>${t.role}</span></div></figcaption></figure>`
 }).join('')}</div>`
}
function tiktok(i) {
 return head('tiktok','롯데홈쇼핑 글로벌 틱톡','2026.06 – 09 &nbsp;·&nbsp; '+co[2]+' &nbsp;·&nbsp; @seoulundercover.beauty')+
 `<p>서울 뷰티 소개 영상 33편 중 24편 참여 &nbsp;·&nbsp; 촬영·편집 12편, 촬영 12편</p>
 ${tab(['대표작','뷰티 숏폼','Drawing Seoul'],i)}<section id="panel">${clips(i)}</section>`
}
const play=(url,src,title)=>`<button class="poster" data-play="${url}" aria-label="${title} 재생">${img(src)}<span></span></button>`
const filmData={
 promo:[
 ['한국전력연구원','사업 홍보영상','입찰 제안 기획·대본·영상 구성','에너지 기술을 설명하는 3D 모션 제작은 외주 업체와 협업.','나라장터 입찰 제안 선정으로 제작 수주','09',[3,1,2,4,5,6],[0]],
 ['남재건설','시공법 설명영상','기획·3D·종합편집','목재로 짜던 천장과 문틀 보강을 철제 부품으로 바꾼 시공법 소개. 부품이 끼워지는 순서대로 3D 장면 구성.','㈜라이브나우 · 2026.12 · 3분 54초 · AI 도구 활용','17',[1,2,3,4,5,6],[11]]],
 education:[
 ['우리은행 × EBS','외국인 금융교육영상','이틀 촬영을 하루로 단축','공항과 학교 등 촬영지 동선을 미리 조정. 오전 7시 집결, 밤 10시 30분 촬영 종료. 배우 출연료 하루분 절감.','대본·로케이션 섭외·현장 연출, 필요시 카메라 담당. 클라이언트·카메라·배우와 현장 조율. 1·2편 가편집과 후반 편집.','10',[2,1,4,6,3,5],[1,2,3]],
 ['법무부','북한이탈주민 법률교육영상','법률 용어를 그림으로 설명','법무부 요청에 따른 도슨트 편집 구현. 레퍼런스 조사·대본·연출, 편집 분담.','내부 교육용 비공개 영상 · 요청 시 공유','11',[4,3,6],[]]],
 series:[
 ['서울시교육청','궁금해요, 생쓰','멀티캠 촬영·편집','서울시교육청과 협업. 1·2편은 교육청 대본을 자막과 연출에 맞춰 수정.','서울시교육청TV 공개 시리즈 4편','12',[3,6,1,2,4,5],[4,5,6,7]]],
 kids:[
 ['노부영','마더구스 율동영상','기획 참여·촬영·편집','포토샵·애프터 이펙트로 그래픽 제작. 판매용 원본 비공개.','03 Ten Terrible Dinosaurs','13',[6,3,7,5,2,1],[8]],
 ['노부영','드림알파벳·드림사이트워드','촬영·편집·글자와 그림 애니메이션','원어민 선생님의 수업과 율동 장면 촬영·편집.','본인 촬영·편집본 기반 출판사 공식 하이라이트','14',[3,1,4,'15_4','15_2','15_3'],[9,10]]]
}
function films(key,i){
 const rows=filmData[key]
 const title=work.find(w=>w[0]===key)[1]
 return head(key,title,key==='promo'?co[0]+' · '+co[3]+' &nbsp;·&nbsp; 2023 – 2026':co[0]+' &nbsp;·&nbsp; 공공·교육 영상 제작 &nbsp;·&nbsp; 2023 – 2025')+
 (rows.length>1?tab({promo:['한국전력연구원','남재건설'],kids:['마더구스','드림알파벳·사이트워드'],education:['우리은행 × EBS','법무부']}[key],i):'')+
 `<section id="panel">${filmPanel(rows[i])}</section>`
}
function filmPanel([client,title,role,body,more,num,scenes,video]){
 const files=scenes.map(n=>{
 const base=typeof n==='string'?n:num+'_'+n
 return 'p'+base+'.jpeg'
 })
 return `<div class="feature"><div class="featureText"><b>${client}</b><h2>${title}</h2>
 <h3>${role}</h3><p>${body}</p><p>${more}</p>
 <div class="actions">${video.map(n=>`<button class="pill" data-episode="${yt[n].embed}"><i></i>${n===8?'영상 보기':n===9?'드림알파벳':n===10?'드림사이트워드':yt[n].label}</button>`).join('')}</div></div>
 <div class="screen"><div class="player">${video.length?play(yt[video[0]].embed,files[0],title):img(files[0],title)}</div>
 <div class="strip">${files.map((f,n)=>`<button aria-label="장면 ${n+1} 보기" aria-pressed="${!n}" data-still="${f}">${img(f)}</button>`).join('')}</div></div></div>`
}

function catalog(){
 return head('apps','개인 앱 UI/UX','Claude·ChatGPT·Codex 활용 &nbsp;·&nbsp; 1인 기획·설계·코딩·테스트·스토어 등록')+
 `<div class="catalog">${Object.entries(apps).map(([id,a])=>`<a class="card" href="#/apps/${id}">
 <div>${img('apps/'+id+'/s'+({naknak:3,habit:3,jobanimal:1,look:1}[id]||1)+'.png',a.name+' 대표 화면')}</div>
 <div><h2>${appIcon(id)}${a.name}</h2><p>${notes[id][0]}</p><span>${tryable(id)?'체험 가능':''}${icon()}</span></div></a>`).join('')}</div>
 <div class="method"><p><b>제작 순서</b>유사 앱 조사 → 화면 시안 → 외부 AI 점검 → 흐름 테스트 → 출시 전 점검 → 구글 플레이 공개</p>
 <p><b>화면 원칙</b>한 화면에 한 가지 일. 첫 줄은 결론, 이유는 눌러서 확인. 다른 기능은 탭으로 분리.</p>
 <details><summary>테스트와 출시 기준</summary><p>빈 입력·두 번 누르기·뒤로 가기·좁은 화면에서 흐름 확인</p><p>화면 완성 → 흐름 테스트 → 보안·데이터 → 업로드 전 점검표</p></details></div>`
}
const appIcon=id=>img('apps/'+id+'/icon.png').replace('<img ','<img class="appIcon" ')
const appImage=(id,n)=>img('apps/'+id+'/s'+(n+1)+'.png',apps[id].captions[n])
function detail(id,n){
 const a=apps[id], [summary,...points]=notes[id]
 const note=id==='look'?'사진은 AI로 만든 예시':''
 return `<section class="detail">
 <div class="appTitle">${rule('App UI/UX')}<h1>${appIcon(id)}${a.name}</h1><p>${summary}</p>
 ${tryable(id)?`<a class="pill primary" href="#/apps/${id}/try">직접 써 보기 ${icon()}</a>`:''}</div>
 <figure class="viewer"><div class="phone ${['jobanimal','habit','naknak'].includes(id)?'long':''}">${appImage(id,n)}</div>
 <div class="controls"><button aria-label="이전 화면" data-step="-1">${icon('left')}</button>
 <span aria-live="polite"><b>${n+1}</b> / 5</span>
 <button aria-label="다음 화면" data-step="1">${icon()}</button></div>
 <figcaption aria-live="polite">${a.captions[n]}</figcaption></figure>
 <div class="design">${rule('화면 설계')}<ul>${points.map(p=>'<li>'+p+'</li>').join('')}</ul>
 ${note?'<p>'+note+'</p>':''}
 <div class="actions">${a.links.filter(l=>!l.includes('github.io/')).map(l=>outside(l,l.includes('apple.com')?'App Store':l.includes('google.com')?'Google Play':'웹에서 열기','pill')).join('')}</div>
 </div></section>`
}
function demo(id,preview=!navigator.onLine){
 const a=apps[id],url=a.links.at(-1)
 return `<section class="demo"><div>${rule('직접 써 보기')}<h1>${a.name}</h1>
 <p>${preview?'스토어 화면 그림':notes[id][0]}</p>
 <div class="actions">${preview?'<button class="pill primary" data-demo="retry">실제 앱 다시 열기</button>':''}${outside(url,'새 창에서 열기')}</div></div>
 ${preview?`<div class="phone ${['jobanimal','naknak'].includes(id)?'long':''}">${appImage(id,0)}</div>`:
 `<div class="phone interactive"><iframe title="${a.name} 직접 써 보기" src="${url}"></iframe></div>`}</section>`
}
function career(){
 const jobs=[
 ['2023.10 – 2025.07','제작팀 PD','공공기관·기업 홍보영상과 교육영상 제작<br>나라장터 입찰 제안 기획'],
 ['2026.03 – 2026.06','라이브 PD','멜킨스포츠 네이버 쇼핑 라이브 구성·대본·섭외·카메라·연출'],
 ['2026.06 – 2026.09','PD','롯데홈쇼핑 글로벌 틱톡 뷰티 숏폼·Drawing Seoul 촬영·편집'],
 ['2026.09 – 재직 중','AI 영상 PD',market+' 5편 기획·연출·AI 생성·편집<br>'+festival+' 달리기 행사 롱폼·숏폼 편집<br>제품 소개 영상 기획·3D·종합편집']]
 return `<section class="career">${rule('Experience & contact')}
 <div class="identity"><h1>${artist} <span>영상 PD</span></h1>${mail()}</div>
 ${jobs.map(([period,role,desc],i)=>`<div class="job"><time>${period}</time><strong>${co[i]}</strong><b>${role}</b><p>${desc}</p></div>`).join('')}
 <a class="more" href="#/apps">개인 앱 6개 기획·개발 및 구글 플레이 출시 ${icon()}</a>
 <div class="skills">${[['학력·자격·어학',school+' 신학과 학사 (2016 – 2022)','멀티미디어콘텐츠제작전문가 (2025.12)','TOEIC 900 (2025.11)'],['영상 제작','프리미어 프로 · 애프터 이펙트','포토샵 · 블렌더'],['기획·대본','Claude · ChatGPT'],['이미지·영상·음성','나노 바나나 · Kling','ElevenLabs']].map(([h,...lines])=>brief(h,lines.join('<br>'))).join('')}</div></section>`
}
function showDemo(preview){
 if(!root.querySelector('.demo'))return
 root.querySelector('main').innerHTML=demo(path.split('/')[1],preview)
 motion(root.querySelector('.demo'),[{opacity:0},{opacity:1}],300)
}
addEventListener('offline',()=>showDemo(true))
const screens={live,shopping,tiktok,apps:catalog,career}
for(const key of Object.keys(filmData))screens[key]=i=>films(key,i)
let path='', current={}, observer, revision=0
history.scrollRestoration='manual'
reduced.addEventListener('change',()=>{
 if(reduced.matches)document.getAnimations().forEach(animation=>animation.finish())
 reveal()
})
function motion(node,frames,ms,easing='ease-out'){
 if(reduced.matches)return Promise.resolve()
 return node.animate(frames,{duration:ms,easing}).finished.catch(()=>{})
}
function reveal(){
 observer?.disconnect()
 if(reduced.matches)return
 observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   observer.unobserve(e.target)
   motion(e.target,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],500)
  }
 })
 root.querySelectorAll('section,.catalog,.skills,.card,.line,figure,.below,.posters').forEach(el=>{
  if(el.getBoundingClientRect().top>=innerHeight && !el.parentElement.closest('[data-appear]')){
   el.dataset.appear=''
   observer.observe(el)
  }
 })
}
async function render(state,first=false){
 const rev=++revision
 observer?.disconnect()
 if(!first)await motion(root,[{opacity:1},{opacity:0}],120,'ease-in')
 if(rev!==revision)return
 current=state||{}
 path=location.hash.slice(2)
 const [,id,mode]=path.split('/')
 let html
 if(Object.hasOwn(screens,path))html=screens[path](current.tab||0)
 else if(path.startsWith('apps/')&&Object.hasOwn(apps,id))html=mode==='try'&&tryable(id)?demo(id):detail(id,current.slide||0)
 else {path='';html=home()}
 root.innerHTML=header(path)+`<main tabindex="-1">${html}</main>
 <footer>${path?'<a href="#/" data-index>작품 목록 '+icon()+'</a>':'<a href="#/career">경력·연락처 '+icon()+'</a>'}${mail()}</footer>`
 for(const button of root.querySelectorAll('nav a'))if(button.hash===location.hash)button.setAttribute('aria-current','page')
 document.title=root.querySelector('h1').innerText.replace('\n',' · ')+' | Video Portfolio'
 if(!first)root.querySelector('main').focus({preventScroll:true})
 if(current.index&&!path&&current.y==null)root.querySelector('#work').scrollIntoView()
 else scrollTo(0,current.y||0)
 reveal()
 if(!first)await motion(root,[{opacity:0},{opacity:1}],180)
}
function save(){
 current.y=scrollY
 history.replaceState(current,'')
}
function go(to,index=false){
 save()
 history.pushState({from:path,index},'',to)
 render(history.state)
}
addEventListener('popstate',()=>render(history.state))
addEventListener('pagehide',save)
let timer
addEventListener('scroll',()=>{
 clearTimeout(timer)
 const rev=revision
 timer=setTimeout(()=>{if(revision===rev)save()},100)
})
function slide(step){
 const box=root.querySelector('.viewer')
 if(!box)return
 const id=path.split('/')[1], n=((current.slide||0)+step+5)%5
 current.slide=n
 save()
 const phone=box.querySelector('.phone')
 phone.innerHTML=appImage(id,n)
 box.querySelector('b').textContent=n+1
 box.querySelector('figcaption').textContent=apps[id].captions[n]
 motion(phone,[{opacity:.25,transform:'translateX('+step*18+'px)'},{opacity:1,transform:'none'}],280)
}
let start
root.addEventListener('touchstart',e=>{start=e.target.closest('.viewer')&&e.touches.length===1?e.touches[0]:null},{passive:true})
root.addEventListener('touchend',e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY)*1.4)slide(dx<0?1:-1)
 start=null
})
addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')slide(-1)
 if(e.key==='ArrowRight')slide(1)
 if(e.key==='Escape')stop()
})
function stop(restore=true){
 const player=root.querySelector('.playing')
 if(!player)return
 player.querySelector('iframe,video').remove()
 player.querySelector('.close').remove()
 player.classList.remove('playing')
 if(restore){
  player.querySelector('.poster').focus({preventScroll:true})
  player.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
  motion(player,[{opacity:0},{opacity:1}],280)
 }
 root.querySelectorAll('[data-episode]').forEach(b=>b.removeAttribute('aria-pressed'))
}
function playVideo(btn){
 stop(false)
 const player=btn.closest('.player')||root.querySelector('.player')
 const url=btn.dataset.play||btn.dataset.episode
 // 유튜브 임베드는 파일로 연 페이지(file://)에서 오류 153을 내서, 그때만 유튜브 새 창으로 연다
 if(location.protocol==='file:'&&url.includes('youtube')){open('https://www.youtube.com/watch?v='+url.split('/embed/')[1].split(/[?&]/)[0],'_blank','noopener');return}
 player.classList.add('playing')
 const title=btn.getAttribute('aria-label')||btn.textContent
 player.insertAdjacentHTML('beforeend',(url.endsWith('.mp4')
  ?`<video title="${title}" src="${url}" poster="${player.querySelector('img').src}" controls playsinline preload="metadata"></video>`
  :`<iframe title="${title}" src="${url}" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>`)
  +`<button class="close" aria-label="재생 닫기">${icon('close')}</button>`)
 player.querySelector('video')?.play().catch(()=>{})
 root.querySelectorAll('[data-episode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.episode===url))
 motion(player,[{opacity:.2},{opacity:1}],280)
 player.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})
}
root.addEventListener('click',async e=>{
 const el=e.target.closest('a,button')
 if(!el||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const d=el.dataset, href=el.getAttribute('href')
 if(href?.startsWith('#/')){
  e.preventDefault()
  const target=href.slice(2)
  if('back' in d&&current.from===target)history.back()
  else if(path!==target)go(href,'index' in d)
  else scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
 }else if('work' in d){
  const list=document.querySelector('#work')
  list.focus({preventScroll:true})
  list.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
 }else if('demo' in d)showDemo(d.demo==='preview'||!navigator.onLine)
 else if('step' in d)slide(+d.step)
 else if('tab' in d&&+d.tab!==(current.tab||0)){
  const panel=root.querySelector('#panel'),i=+d.tab
  current.tab=i
  save()
  root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===el))
  await motion(panel,[{opacity:1},{opacity:0}],120,'ease-in')
  if(!panel.isConnected||current.tab!==i)return
  panel.innerHTML=path==='tiktok'?clips(i):filmPanel(filmData[path][i])
  motion(panel,[{opacity:0},{opacity:1}],180)
  reveal()
 }else if('play' in d||'episode' in d)playVideo(el)
 else if(el.matches('.close'))stop()
 else if('still' in d){
  stop(false)
  root.querySelectorAll('[data-still]').forEach(b=>b.setAttribute('aria-pressed',b===el))
  root.querySelector('.player img').src='img/'+d.still
  motion(root.querySelector('.player'),[{opacity:.15},{opacity:1}],280)
 }
})
if(!location.hash)history.replaceState({},'','#/')
render(history.state,true)

