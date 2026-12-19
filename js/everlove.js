(function(){
  // 눈 내리는 2001. 1. 7.
  var cv=document.querySelector('.flakes');
  if(cv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var cx=cv.getContext('2d'),fl=[],W,H,run=false;
    function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;fl=[];for(var i=0;i<Math.round(W/9);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,s:Math.random()*.5+.25,d:Math.random()*.6-.3});}
    function tick(){if(!run)return;cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.9)';fl.forEach(function(f){f.y+=f.s;f.x+=f.d;if(f.y>H){f.y=-4;f.x=Math.random()*W}cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill()});requestAnimationFrame(tick)}
    size();addEventListener('resize',size);
    new IntersectionObserver(function(e){run=e[0].isIntersecting;if(run)tick()}).observe(cv);
  }

  // 유튜브: 누르면 재생
  document.querySelectorAll('.yt').forEach(function(el){
    function go(){el.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+el.dataset.yt+'?autoplay=1&rel=0" title="교회 소개영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'}
    el.addEventListener('click',go);el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  });

  // 층 맞히기
  var Q=[
    ['2001년 1월 7일, 큰 눈의 무게로 예배당 지붕이 내려앉았습니다. 그 예배당은 어디였을까요?','1F','도룡동 392-3번지, 창고로 쓰던 가건물(1F)이었습니다. 두 달 뒤 다시 지은 본당에서 헌당예배를 드렸습니다.'],
    ['1993년, 교회는 대청댐에서 침례식을 했습니다. 그해 주일 예배는 어디서 드렸을까요?','B½','1992년 7월부터 1995년 8월까지 도룡동 농협 건물 반지하(B½)에서 예배했습니다.'],
    ['소그룹실을 63개나 둔 예배당은 어디일까요?','노은','2013년 입당한 노은예배당입니다. 교회는 그 이유를 ‘다음세대의 활성화’라고 적었습니다.'],
    ['1987년 11월 첫 침례식을 드렸을 때, 교회가 모이던 곳은?','B1','창립 첫해, 김풍작 집사 자택 지하(B1)였습니다. 이듬해 8월 반지하로 옮겼습니다.'],
    ['2010년 3월 늘사랑기독학교가 문을 열던 해, 교회는 어디서 예배했을까요?','1F','아직 도룡동 가건물(1F)이었습니다. 노은동 공사는 2011년 12월에 시작했습니다.'],
    ['1989년 6월, 성도현 전도사가 목사 안수를 받았습니다. 그때 교회가 있던 곳은?','B½','1988년 8월 옮긴 소방서 건너편 반지하(B½)였습니다.']
  ];
  var qi=0,score=0,qn=document.getElementById('lqN'),qq=document.getElementById('lq'),qa=document.getElementById('la'),nx=document.getElementById('lnext'),bs=[].slice.call(document.querySelectorAll('#lbtns button'));
  function show(){
    if(!qq)return;
    if(qi>=Q.length){qn.textContent='끝';qq.textContent='여섯 문제 가운데 '+score+'개를 맞혔습니다.';qa.textContent='지하 한 칸에서 노은까지, 교회는 예배 자리를 네 번 옮겼습니다.';bs.forEach(function(b){b.disabled=true;b.className=''});nx.hidden=false;nx.textContent='처음부터 다시';return}
    qn.textContent=(qi+1)+' / '+Q.length;qq.textContent=Q[qi][0];qa.textContent='';nx.hidden=true;
    bs.forEach(function(b){b.disabled=false;b.className=''});
  }
  bs.forEach(function(b){b.addEventListener('click',function(){
    var q=Q[qi];if(!q)return;var ok=b.dataset.f===q[1];if(ok)score++;
    bs.forEach(function(x){x.disabled=true;if(x.dataset.f===q[1])x.className='ok'});if(!ok)b.className='no';
    qa.textContent=(ok?'맞습니다. ':'답은 '+q[1]+'. ')+q[2];nx.hidden=false;nx.textContent=qi<Q.length-1?'다음 문제':'결과 보기';
  })});
  if(nx)nx.addEventListener('click',function(){if(qi>=Q.length){qi=0;score=0}else qi++;show()});
  show();

  // 40주년 기념주일(추정 2027. 3. 7.)까지 남은 주일: 한국 시간 자정 기준
  var ul=document.getElementById('sundays');
  if(ul){
    var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-').map(Number);
    var today=Date.UTC(p[0],p[1]-1,p[2]),goal=Date.UTC(2027,2,7),days=Math.round((goal-today)/864e5);
    var dow=new Date(today).getUTCDay(),d=today+((7-dow)%7)*864e5,list=[];
    while(d<=goal){list.push(d);d+=7*864e5}
    var html='';list.forEach(function(t,i){var x=new Date(t),last=t===goal;html+='<li'+(last?' class="goal"':'')+'><b>'+(x.getUTCMonth()+1)+'. '+x.getUTCDate()+'.</b>'+(last?'40주년':(i===0&&t===today?'오늘':'주일'))+'</li>'});
    ul.innerHTML=html;
    var sc=document.getElementById('sunCount');
    if(days>0&&sc)sc.textContent='주일 '+list.length+'번, '+days+'일';
    else if(days===0&&sc)sc.textContent='오늘입니다';
    else if(sc){sc.textContent='지나간 날';ul.innerHTML=''}
  }
})();
