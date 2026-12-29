;(()=>{
const actions=new Map();let seq=0
window.act3=i=>actions.get(i)?.()
function btn(t,f,c=''){actions.set(++seq,f);return b(t,'act3('+seq+')',c)}
const gold=(t,f)=>btn(t,f,'gold'),light=(t,f)=>btn(t,f,'light'),pane=t=>'<section class="pane">'+t+'</section>', pair=(a,b)=>'<div class="duo">'+pane(a)+pane(b)+'</div>',tiles=a=>'<div class="tiles">'+a.join('')+'</div>', data=t=>'<div class="datum">'+t+'</div>',status=(ok,t)=>'<div class="'+(ok?'ok':'bad')+'">'+(ok?'✓ ':'△ ')+t+'</div>',table=rows=>'<table>'+rows.map((r,i)=>'<tr>'+r.map((v,j)=>{let t=i*j?'td':'th';return '<'+t+'>'+v+'</'+t+'>'}).join('')+'</tr>').join('')+'</table>',det=(a,t)=>'<details><summary>'+a+'</summary>'+t+'</details>',bar=(a,l)=>'<div class="meterBar"><i style="width:'+Math.min(100,a/l*100)+'%;background:'+(a>l?'#dc532f':'#0c897c')+'"></i></div>',shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},range=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((a,b)=>a+b,0),close=()=>$('modal').close(),draw=(up=false)=>{close();render();if(up===true)scrollTo(0,0)},nav=n=>()=>go(n),msg=t=>pop(t+'<p>'+closeBtn()+'</p>'),name=()=>esc(s.text.student||'技術者 '+pad(s.hero+1)),hero=(w='3.3em')=>face(s.hero||0,w),talk=(who,t)=>'<div class="speak">'+(!who?hero():'')+'<div><b>'+(who||name())+'</b>'+t+'</div></div>',head=(ch,t,more='')=>'<div class="vhead">'+hero()+'<div><small>'+ch+'　／　'+name()+'</small><h1>'+t+'</h1></div><div class="push">'+more+'</div></div>',wrap=t=>hud()+'<div class="v3">'+t+'</div>',next=(t,f)=>gold(t+'　›',()=>{f();draw(true)}),advanceTo=(o,v)=>()=>{o.page=v;draw(true)},back=(o,v)=>light('‹ 戻る',advanceTo(o,v)),number=(lab,f)=>'<p><input type="number" step="any" id="ans3" aria-label="'+lab+'"> '+lab+' '+gold('決定',()=>{let v=$('ans3');if(v.value==='')return v.focus();f(+v.value)})+'</p>'
const extras=['30年間、ありがとう。','雪の日に消えた看板','焦げたにおいの正体','ブレーカーはなぜ落ちなかった？','10年後も暮らせる家','電気自動車がやってきた！','太陽光発電、本当にお得？','電気代０円の家はつくれるか？','Chromebook40台、一斉充電！','真夏の体育館を救え！','光熱費を10％削減せよ！','理想の技術室を設計せよ！','初めての後輩','正しい計算、間違った提案','答えは教えないでください！','ミナの判断は正しい？','大寒波、岳ノ町市を襲う','停電の夜に聞こえた声','残された電力はあと何時間？','72時間、町を支えろ！','捨てられた電池の行方','修理する？買い替える？','AIに電気を任せてもいい？','2040年の岳ノ町市']
const preview=()=>head('EXTRA　／　準備中','特別依頼一覧',btn('町に戻る',nav(0)))+'<div class="tiles">'+['事故調査','暮らしの再設計','学校をアップデート','先輩技術者','防災・地域課題','未来の技術者'].map((v,i)=>pane('<h2>'+v+'</h2>🔒 準備中'+extras.slice(i*4,i*4+4).map((t,j)=>'<p>EX'+pad(i*4+j+1)+'　'+t+'</p>').join(''))).join('')+'</div>'
const unlock=()=>{let n=s.level;return [n>=1,n>=2,n>=3,n>=4||s.shops?.[3]?.done,n>=4||s.shops?.[4]?.done,n>=4,n>=5]}
const xp=()=>s.level*100+sum(Object.values(s.practice||{}))+Math.max(0,done()-1)*50
const done=()=>Object.values(s.client||{}).filter(o=>o.done).length
stages.splice(0,7,'新人研修','住宅街の異変','湖畔のカフェ','商店街の事故調査','岳ノ町冬まつり','家庭の電気相談','技術者認定試験')
const oldHud=hud,oldCity=city,oldHire=hire,oldRender=render,oldGo=go,oldTitle=title,oldBoard=guidedBoard
hud=()=>oldHud().replace('工具箱','道具箱').replace('エレクエ',name()).replace('⚙ 設定','⚙').replace('>⚙',' aria-label="設定">⚙').replace('手帳</button>','手帳</button>'+b('デスク','go(13)'))
title=()=>oldTitle().replace('onclick="options()"','onclick="toggleMusic()"')
window.toggleMusic=()=>{s.audio[0]=!s.audio[0];if(s.audio[0])tone(440);save();$('status').textContent='BGM '+(s.audio[0]?'ON':'OFF')}
city=()=>oldCity().replace(/<button class="(more|exbtn)".*?<\/button>/g,'').replace('雪国の達人','認定技術者').replace('安全マスター','受験生').replace(s.level*100+' EXP',xp()+' EXP').replace('岳ノ町市</div>','岳ノ町市</div>'+b('特別依頼 ｜ 準備中','go(11)','exbtn')+(s.level>=5?b('相談 '+done()+' / 10','go(6)','more'):''))
hire=()=>oldHire().replace(/先輩のミナです。.*?<p>/,'先輩・ミナ「私はあなたの研修担当。町の電気の安全を一緒に守ろう！」<p>').replace('この人で入社する','この人で入社する').replace('先輩・ミナ',b('おまかせ','pick=Math.floor(Math.random()*8);render()')+'<p><input aria-label="呼び名" placeholder="呼び名（任意）" maxlength="10" id="nick"></p>先輩・ミナ').replace('s.hero=pick;', 's.text.student=document.getElementById(\'nick\').value.trim();s.hero=pick;')
enter=i=>{if(i>s.level)return msg('次は「'+stages[s.level]+'」です。');if(i===s.level&&s.resume?.[0]===i+1)return start(false);if(i<s.level&&i<3)return retryStage(i);go(i+1)}
const questions=['製品に電圧や電力を表示してあるのは、何を確かめるため？','なぜ家の中の電気をいくつもの回路に分けるのだろう？','同じお湯を沸かす道具にも、いろいろな機種があるのはなぜ？','事故を防ぐために、使う人が気を付けるだけで十分かな？','当たり前に電気を使えるのは、どんな工夫のおかげ？','なぜ、すべての家庭が同じ契約電流ではないのだろう？']
win=()=>{let i=pg-1,fresh=s.level===i;if(fresh){s.level++;s.trust=Math.min(100,s.trust+10);delete s.resume}save()
pop('<h2>✓ '+stages[i]+'　完了</h2>'+ (fresh?status(1,'＋100 EXP　信頼度回復'):'')+talk('ミナ',questions[i])+[data('住宅街から、朝に電気が消えるという相談が届いたよ。'),data('佐藤家の父「朝食を待たずに済むと、もっと助かるなあ」<br>ミナ「解決したって、誰にとって？　契約電流を変えると、電力量も変わるかな？」'),data('店長「これで朝のお客さんを迎えられるね！」'),data('冬まつり実行委員会から点検依頼が届きました。'),'',data('次は、技術者認定試験。')][i]+b('マップ','go(0)')+b('道具箱','go(8)')+b('次の依頼へ','enter('+s.level+')','gold'))}
go=i=>{if(i===6&&s.level>=6&&pg===0)s.list=true;if(i===2&&s.level<2&&!s.board)s.power=false;oldGo(i)}
guidedBoard=()=>{let z=s.board;if(!s.power)return '<div class="v3">'+head('佐藤家　／　仮想分電盤','電気をつけてみよう')+pane(talk('ミナ','研修用の安全確認済みモデルです。画面のスイッチを入れてね。')+gold('⚡ 主幹を入れる',()=>{s.power=true;draw()})+'<p>実際の分電盤は操作しません。</p>')+'</div>'
if(s.power===true)return '<div class="v3">'+head('佐藤家　／　家全体','契約30 Aを超える？')+pane(data('別々の回路で 12 A ＋ 10 A ＋ 10 A を同時に使います。')+btn('超えない',()=>msg('家全体の電流を足してみよう。'))+btn('超える',()=>{s.power=2;draw();msg('32 Aです。契約を超えると家全体の電気が止まることがあります。今度は一部の部屋だけ消えたら？')}))+'</div>'
let h=oldBoard();if(z.n===2&&!s.eye)return h.replace(/<div class="branchMap">.*?<\/div><\/div>/,gold('👁 技術者の目で壁の中を見る',()=>{s.eye=true;draw()}));return h}
render=()=>{
actions.clear();document.documentElement.style.setProperty('--zoom',(s.size||100)/100);s.hero??=0;s.practice??={};s.client??={};s.shops??={};s.items??=[];s.letters??={};s.titles??=[]
document.documentElement.style.setProperty('--coat',['#ffcc55','#39ccda','#f59054','#95d678','#fafafa'][s.coat||0])
if(pg<4||pg===10||pg===12){oldRender();
if(pg===10){$('nick').value=s.text.student||'';$('nick').oninput=e=>{s.text.student=e.target.value;save()}}
if(pg===3&&!sub)document.querySelector('.speech div')?.insertAdjacentHTML('afterbegin',hero('2em')+' '+name()+'　')
if(pg===0&&s.level===7)document.querySelector('.ribbon').textContent='認定技術者　'+($('app .hud button')?.textContent||'')
if(pg===1&&!sub)document.querySelector('.lessonGrid')?.insertAdjacentHTML('beforebegin',talk('','表示を読み取って、必要なときだけ計算しよう。'));return}
stopCamera();haltVoice();let page={4:street,5:festival,6:family,7:exam,8:tools3,9:journal3,11:preview,13:office}[pg]
$('app').innerHTML=wrap(page());speechButtons();if(pg===9)$('awardName').value=s.text.student||'';if(s.ruby)ruby();save()}
const badge=t=>{if(!s.titles.includes(t))s.titles.push(t)}
function alertWrong(t,k){s.wrong.push(t);s.trust=Math.max(0,s.trust-5);save();if(!s.trust){s.remedy=['安全研修',t];save();lesson()}else msg(status(false,'信頼度 −5　もう一度確かめよう')+t+(k!=null?clip(k):''))}

const shops3=[
[3,'🥐 北アルプスベーカリー','750 Wしか使っていないのに、焦げた跡があるんです。','定格1,500 W。変形したプラグの根元だけが変色。','どこで熱が出た可能性が高い？',['接触不良の箇所','容量を超えたタップ全体','店のすべての配線'],'接触が悪い部分は定格以内でも発熱します。','使用をやめ、点検・交換を依頼する','容量が余っているので継続する','差し込み部分に無理な力がかからない配置に。'],
[1,'🐠 アクアリウム・アルプス','水槽の裏、掃除がしにくいんです。','プラグのすき間にほこり。水槽の周辺は湿気が多い。','発火につながる現象は？',['トラッキング現象','分岐の容量超過','半断線'],'ほこりと湿気で小さな放電が繰り返され、炭化した部分に電流が流れます。','点検を依頼し、水がかからず掃除できる位置へ','水槽でプラグを隠す','手入れしやすい配置も、安全のための設計です。'],
[11,'✂ 美容室 風音','ドライヤーをしまうとき、本体にきつく巻いています。','記録図Ａ。コードの中の細い線が一部切れている。','図Ａでは何が起きている？',['半断線','短絡','トラッキング現象'],'残った細い線に電流が集中。異なる極が直接触れる短絡とは違います。','使用を中止し、修理相談。次から無理な曲げを避ける','角度を変えて使い続ける','毎日の片付け方と、コードの寿命はどうつながる？'],
[8,'🎄 雑貨店 森のともしび','通路に出ないよう、余った電源コードをまとめました。','棚の下に何重もの束。電飾の点灯時間は毎日６時間。','同じ電流でも束ねた状態で心配なことは？',['発生した熱がこもる','電流が小さくなる','電圧が倍になる'],'電流が流れるとコードも発熱。束の内側は熱が逃げにくくなります。','必要な長さを選び、通路を避けて伸ばす','束の上から布をかぶせる','一つの問題を解決して、別の問題を生み出していないかな？'],
[6,'🍜 らーめん岳','もうすぐ昼どきだよ。今すぐ電気を戻せないかい？','遮断直前の行き 5.00 A ／ 戻り 4.95 A。通常はどちらも5.00 A。','本来の道から外れた可能性のある電流は？',['0.05 A','0.5 A','9.95 A'],'5.00 − 4.95 ＝ 0.05 A。行きと戻りの差を検知するのが漏電遮断器。接地は漏れた電流の通り道をつくります。','離れて使用を中止し、専門業者に連絡','何度もブレーカーを入れ直す','喜んでもらうことと、大切にすることは、いつも同じとは限らないよ。'],
[9,'🔋 ALPS MOBILE','明日、冬まつりで写真を撮りたい。これ、使えますか？','相談写真ではケースが膨張。残量82％。ケーブルなし。「落としたかも」とのこと。','写真から判断してよいことは？',['原因は未確定。使用・充電は中止','落下が原因と確定','未接続なので安全'],'化学エネルギーが蓄えられています。電池の内部で短絡すると発熱することがあります。膨張の原因は写真だけでは特定できません。','販売店に相談し、明日はスマホの省電力機能を活用','撮影の間だけ使う','原因がわからなくても、今すべきことがわかる場合があるね。']]
evidence[8][2]='18012501';evidence[9][2]='20240626';evidence[9][3]='異常・発火時はどうする？'
const eye3=i=>'<div class="eye"><strong>✦ 技術者の目　架空の透視図</strong><p>'+['接触面が小さい → 局所的に発熱','ほこり ＋ 湿気 → 放電 → 炭化',wireSketch(),'熱 ↑　　束の中心 🔴　　↑ 熱<br>重なると、内側の熱が逃げにくい。',ampDiagram(),'充電時　電気 → 化学エネルギー<br>放電時　化学 → 電気エネルギー<br>内部の損傷 → 短絡 → 発熱のおそれ'][i]+'</p></div>'
function street(){let m=s.shops,i=range(6).find(i=>!m[i]?.done)??6,n=s.shopAt??i
if(n===6)return head('商店街　6 / 6','６店の相談を振り返ろう')+pane(tiles(shops3.map((a,k)=>btn('✓ '+a[1],()=>{s.shopAt=k;draw()})))+talk('ミナ','気を付けてください、で終わらせない。どんな工夫なら続けられるかな？')+gold('商店街を完了',win))
let [k,title,line,fact,q,answers,why,good,wrong,end]=shops3[n],o=m[n]??={page:0},p=o.page
let scene='<div onclick="zoom3('+k+')">'+clue(k)+'</div><small>調査資料のイメージ・タップで拡大</small>'+talk('依頼人',line)+clip(k)
let goNext=()=>{if(!o.done){s.trust=Math.min(100,s.trust+5);o.done=true;badge(title.split(' ')[0]+' 調査済み')}delete s.shopAt;draw(true)}
let right=p===0?talk('','まずは、現場の記録と証言を比べよう。')+next('ミナの調査メモを見る',()=>o.page++):
data('<b>確認できた記録</b><br>'+fact)+ (p===1?'<h2>'+q+'</h2>'+shuffle(answers).map(x=>btn(x,()=>{log(title+' '+x);if(x!==answers[0]){o.hint=true;draw();return alertWrong(why,k)}o.page++;draw()},'block')).join('')+(o.hint?eye3(n):det('✦ 技術者の目',eye3(n))):
p===2?status(1,why)+'<h2>依頼人にどう伝える？</h2>'+shuffle([good,wrong]).map(x=>btn(x,()=>{log(title+' '+x);if(x===wrong)return alertWrong('危険を避けるには、まず使用を止めて相談しよう。');o.page++;draw()},'block')).join(''):
talk('',good)+talk('先輩・ミナ',end)+gold(o.done?'一覧へ':n===5?'調査をまとめる':'次の店へ',goNext))
return head('商店街　FILE '+pad(n+1)+' / 06',title)+pair(scene,right+(p?back(o,p-1):'')+(o.done?light('一覧へ',goNext):''))}
window.zoom3=k=>pop(clue(k)+closeBtn())
const zones=[
['🎄 巨大ツリー','「頂上の星は小学生のデザインなんです」','タップは合計1,500 Wまで。電飾100 W×8、投光器200 W×3、星150 W。','容量を守るには？',['星を50 W型に変更','投光器を１台減らす','３時間だけならそのまま'],[100,200,-1],'合計1,550 W。時間を短くしても同時使用電力は変わらない。'],
['🍜 飲食エリア','源さん「別の差し口にしたよ！」','A　ラーメン1,200 W＋飲み物1,000 W ／ B　焼き菓子800 W ／ C　未使用。各回路20 A・100 V。','業者へどの案を伝える？',['飲み物をCへ','ラーメンをBへ','飲み物を同じAの別の口へ'],[0,0,-1],'Aは22 A。差し口と回路の違いを確認しよう。'],
['🎺 特設ステージ','「余ったコードは見えない所にまとめました」','電源コードは束のまま。途中をステージの脚が踏んでいる。','二つの危険をどう改善する？',['点検後、束を解き脚と通路を避ける','束だけ解く','足元に隠す'],[0,-1,-1],'熱がこもる問題と、押しつぶされる問題の両方を確認しよう。'],
['☃ 雪遊び広場','「点灯テストを始めます！」','屋内用タップのそばに雪解け水。まだ通電前。','最初にすることは？',['通電を止め、離れて担当者へ連絡','通電して様子を見る','手で持ち上げる'],[0,-1,-1],'通電を止めて人を遠ざけ、専門担当者に使用環境と機器を確認してもらおう。'],
['🎁 雑貨販売','「前に教わったことを生かしました」','650 W ／ 上限1,500 W。束・破損なし。通路を避け使用環境も適合。','今日の記録にどう書く？',['確認した範囲で問題なし','すべて交換','定格超過'],[0,-1,-1],'判定には根拠が必要。異常がない場所もあります。'],
['🎪 本部','「17時に吹奏楽部の演奏があります」','本部500 W。保護者に時刻は案内済み。顧問「演出用ライトを400 W分減らせます」','どんな合意を得る？',['演出灯の一部を減らす','無断で演奏を早める','入場口の安全灯を消す'],[400,-1,-1],'出演者の希望と来場者の安全を両立する方法を探そう。']]
function festival(){
let o=s.fete??={a:{},at:-1},i=o.at,qty=Object.keys(o.a).length,loads=[1550,3000,2200,500,650,500],w=loads.map((v,k)=>v-(k===2?(o.a[5]===0?400:0):k===0?(zones[0][4][o.a[0]]||0):0)),total=sum(w)
if(o.lit)return head('17:00　／　点灯式','岳ノ町に灯りがともった')+pane('<div class="snow" style="text-align:center"><div class="flash" style="font-size:3em">✨ 🎄 🌟 🎺 ✨</div>📩 写真が届いたよ。「あの日のバッテリーの件、ありがとう！」</div>'+talk('ミナ','何も起こらなかったことが、あなたの仕事の成果なんだよ。')+field('festival','何が安全を支えていた？（任意）')+gold('冬まつりを完了',()=>{badge('商店街の守り人');win()})+light('もう一度点検',()=>{s.fete=null;draw()}))
let t=head('16:00　／　点灯式まであと60分・時間制限なし','岳ノ町冬まつり　'+(qty+(o.checked?1:0))+' / 7')
if(i===-1)return t+pane(talk('ミナからの無線','住宅街の応援に行ってくるね。会場の点検は任せたよ！')+'<div class="snow"><h2>点検する場所を選ぼう</h2>'+tiles([...zones.map((a,k)=>btn((k in o.a?'✓ ':'')+a[0],()=>{o.at=k;draw()},k in o.a?'active':'')),btn('⚡ 電源管理テント',()=>{o.at=6;draw()},qty===6?'gold':'')])+'</div>'+data(qty===6?'電源管理テントで全体を確認しよう。':'電源を入れずに点検しよう。開始場所は自由。')+det('ミナに相談する','電源管理テントで全体の電力を確認できるよ。実行委員会本部で演出の相談もしてみて。'))
let ret=()=>{o.at=-1;draw(true)}
if(i===6)return t+pair(table([['エリア','当初 W','計画 W'],...zones.map((z,k)=>[z[0],loads[k],w[k]]),['合計',8400,total]])+bar(total,8000)+status(total<=8000,'上限8,000 W　'+Math.abs(total-8000)+' W '+(total>8000?'超過':'余裕')),talk('実行委員長','今の計画で点灯できそうですか？')+data('現地点検 '+qty+' / 6　｜　専門担当者の確認 '+(o.checked?'済':'未'))+light('点灯を保留して点検へ',()=>{badge('安全第一');log('点灯保留');ret()})+gold('専門担当者に確認を依頼',()=>{if(qty<6||total>8000)return msg('未点検は'+(6-qty)+'か所。使用電力も上限と比べよう。');o.checked=true;draw()})+(o.checked?next('点灯式へ',()=>o.lit=true):''))
let [z,a,f,q,opts,pts,h]=zones[i]
return t+pair('<h2>'+z+'</h2>'+talk('担当者',a)+data(f)+light('会場へ',ret),'<h2>'+q+'</h2>'+shuffle(range(opts.length)).map(k=>btn(opts[k],()=>{log(z+' '+opts[k]);if(pts[k]<0)return msg(h);o.a[i]=k;o.checked=false;ret()},o.a[i]===k?'active block':'block')).join('')+det('ミナに相談',h))}

// 家庭ごとの記録とシミュレーション用の仮想値。電流は冬・夏の順。
const families=[
['高橋','朝７時の大混乱','父「娘がドライヤーを使うと落ちる。40 Aにしたい」','母「朝食は遅らせたくない」長男「ストーブも使うよ」','７時 300＋1,200×3＝3,900 W。うち１台を止めると27 A。','40 Aにするだけで夏も足りる？','夏の朝は冷房２台で最大44 A。','誰にとっての解決？','🎵 音符の置物',30,39,44,6000,3600,'お弁当を10分早く作る（父も協力）',12,12,'低出力のドライヤー',5,5000],
['小林','暖かさと、電気代と。','一郎「エアコンをやめて小さいストーブにしたよ。月3,000円節約したい」','千代「朝は寒いの。居間で新聞を読みたいね」','１月680 kWh・21,600円。居間14℃、廊下6℃。窓表面7℃。','小さな電気ストーブはいくらかかる？','夏には外から熱が入ります。冬の削減額を12倍できるかな？','省エネとは我慢すること？','🍊 みかんかご',40,35,26,20000,0],
['田中','消えた３時間の仕事','父「契約を上げればオンライン会議は止まらない？」','家族「会議の時間と通信は守りたい。保存前のデータが心配」','会議時の暖房12 A、レンジ13 A、その他11 A。停電時はルーターも停止。','容量を増やせば地域の停電にも備えられる？','冷房期は最大38 A。昼の停電にも備えたい。','停電で失われるものは？','📱 スマホスタンド',30,36,38,20000,3600,'昼食準備を会議前に',13,13,'低電力調理器',6,7000],
['鈴木','夕方６時の大渋滞','母「５人で夕食を囲むと電気が消えるんです」','父「18時の食事はそのまま。炊飯は早められる」','18時に炊飯10 A、調理13 A、暖房12 A、他10 A。17時は15 A。','同じ時間だけ炊飯を早めたら電力量は？','夏の最大は42 A。食事の時刻は変えられません。','全員の願いはかなう？','💌 家族の寄せ書き',40,45,42,9000,3600,'炊飯だけ17時に',10,10,'少量用の炊飯器',5,8000],
['山本','使っていないのに高い？','本人「出張中も基本料金がかかるんです」','「固定費を月300円以上減らしたい。買い替えは避けたい」','契約40 Aで基本料1,200円。冬の最大22 A。待機電力は合計10 W。','待機電力を減らすと基本料金は変わる？','夏は30 A必要。20 Aにするなら使い方の見直しが必要です。','余裕にいくら払う？','🪴 観葉植物',40,22,30,0,-3600,'湯沸かしをずらす',10,10,'省電力ケトル',4,5000],
['中村','留守番する家族','飼い主「夏、留守中も冷房が必要です。節約できませんか」','「ペットのため、冷房は止めたくない」','夏の昼、冷房14 A・調理12 A・乾燥機8 A・その他4 A。窓から強い西日。','留守中に電源を切っていい？','冬は暖房で最大34 A。冬も冷暖房を自動停止させない。','留守中、誰が使っている？','🐕 ペットの写真',30,34,38,14000,3600,'乾燥機を別の時間へ',8,8,'日よけと断熱対策',4,9000],
['伊藤','ただいま！が重なる夜','弟「部活から戻るとまず夕食！」','姉「練習後の髪をすぐ乾かしたい。炊飯の予約はできるよ」','帰宅時に炊飯10 A・ドライヤー12 A・レンジ12 A・他5 A。','生活を変えずに負担を分散できる？','夏は冷房と重なり42 Aに。','暮らしに技術を合わせるには？','🎷 ミニ楽器',30,39,42,9000,3600,'炊飯を予約で早める',10,10,'低出力ドライヤー',5,7000],
['渡辺','足りないコンセント','祖父「差し口の数を増やせばいいかな」','「食事の時間を守りたい。設備の相談もできます」','台所AとBは同じ分岐。調理器13 A＋ケトル12 A。回路上限20 A。','家全体の契約を上げればいい？','夏は冷房が加わり家全体で42 Aに。','今の便利さは将来も安全？','🕰 木の時計',40,35,42,30000,3600,'湯沸かしを先に',12,12,'低出力ケトル',6,6000],
['清水','氷点下のオール電化住宅','母「寒い日だけ朝に止まるの。暖房は必要です」','「給湯の予約なら変えられます。入浴に間に合わせたい」','寒波時は給湯15 A、暖房20 A、調理12 A、他9 A。深夜の他の負荷は12 A。','暖房を止めずに対応するには？','夏は冷房と調理で最大43 A。','一つのエネルギーに頼ると？','🏔 スノードーム',40,56,43,18000,3600,'給湯を夜間に予約',15,12,'調理器の出力調整機能',6,9000],
['松本','３世代、３つの正解','祖母「暖かく過ごしたい」父「請求を抑えたい」','孫「夕方は勉強。家族と一緒に夕食もとりたい」','夕食時、暖房15 A、レンジ13 A、乾燥機10 A、その他12 A。','全員で合意できる変更は？','夏は最大46 A。祖母の冷房も確保しよう。','みんなにとっての最適解は？','💐 三世代の感謝状',40,50,46,13000,3600,'乾燥機を昼へ',10,10,'調理器の省電力機種',5,10000]]
const pref=['毎月の費用','時間のゆとり','快適さ','省エネ','初期費用'],meters=[20,30,40,50,60],yen=a=>a.toLocaleString('ja-JP')+'円'
function model(i,p){
let f=families[i], [a,t,d,u]=p, cost=(d?f[19]:0)+(u?(i===2?10000:24000):0),fee=360*(a-f[9]),w=f[10]-t*f[15]-d*f[18],l=f[11]-t*f[16]-d*f[18],extra=i===7?(u?13:25-12*t-6*d):0,bad=[],brief=a+' A'+(t?'・'+f[14]:'')+(d?'・'+f[17]:'')+(u?(i===2?'・予備電源':'・別回路計画'):'')
if(i===1){
let [ac,c,film,cut]=p,saveAmt=ac*2880+c*600+film*900-480*ac*c*film+cut*4320
cost=c*6000+film*8000;let temp=14+ac*4+c+film-3*cut
if(temp<18)bad.push('居間が目標18℃に'+(18-temp)+'℃不足')
if(saveAmt<3000)bad.push('節約目標に月'+(3000-saveAmt)+'円不足')
return {brief:[ac?'エアコン中心':'ストーブ中心',c?'カーテン':'',film?'窓断熱':'',cut?'暖房短縮':''].filter(Boolean).join('・'),vals:[yen(cost),temp+'℃',yen(21600-saveAmt),yen(saveAmt),saveAmt?Math.ceil(cost/saveAmt)+'か月分':'—',yen(5*saveAmt-cost)],bad}}
if(cost>f[12])bad.push('予算を'+yen(cost-f[12])+'超過')

if(fee>f[13])bad.push('年間基本料の条件に'+yen(fee-f[13])+'届かない')
if(i===7&&extra>20)bad.push('台所の分岐が'+(extra-20)+' A超過')
if(i===2&&!u)bad.push('停電時に通信するための予備電源が未確保')
if(w>a)bad.push('冬に'+(w-a)+' A超過')
if(l>a)bad.push('夏に'+(l-a)+' A超過')
return {brief,vals:[a+' A',w+' A',l+' A',yen(cost),yen(a*30),yen(fee),...(i===7?[extra+' A']:[])],bad}}

const basePlan=i=>i===1?[0,0,0,0]:[families[i][9],0,0,0],homeCode=(i,p)=>'EQ3-'+i+'-'+p.join('-')
receive=raw=>{let m=/^EQ3-([0-9])-(0|1|20|30|40|50|60)-([01])-([01])-([01])$/.exec(String(raw).trim().toUpperCase())
if(!m)return msg('EQ3 で始まる新版の提案コードを確認してください。')
let [i,...p]=m.slice(1).map(Number);if(i===1?p[0]>1:p[0]<20||p[3]&&![2,7].includes(i))return msg('家庭と設定が合いません。')
let o=s.client[s.assigned];o.peer=[i,p];log('提案比較 '+families[i][0]+'家 '+model(i,p).brief);draw()}
function matrix3(i,ps,labels,hide=false){
let r=ps.map(p=>model(i,p)),keys=i===1?['購入費','居間','月額','月の節約','回収目安','冬５か月の差引']:['契約','冬の最大','夏の最大','購入費','月の基本料','年の増減',...(i===7?['台所分岐']:[])]
return table([['比較',...labels],...keys.map((k,j)=>[k,...r.map(o=>hide&&j===(i===5?1:2)&&i!==1?'後で確認':o.vals[j])])])}
function clientList(){return head('担当記録　'+done()+' / 10','暮らしの相談窓口')+pane(tiles(families.map((f,i)=>btn((s.client[i]?.done?'✓ ':'')+f[0]+'家<br>'+f[1],()=>{s.assigned=i;s.list=false;draw(true)})))+gold('認定試験へ',nav(7)))}
function family(){
if(s.list&&s.level>=6)return clientList()
let i=s.assigned??=Math.floor(Math.random()*10),f=families[i],o=s.client[i]??={page:0,p:basePlan(i),info:[],aim:[],plans:[]},k=o.page,p=o.p,small=i===1,t=head('家庭の電気相談　CASE '+pad(i+1)+'　／　'+Math.min(k+1,5)+' of 5',f[0]+'家　'+f[1],s.level>=6?light('10家庭一覧',()=>{s.list=true;draw()}):'')
let move=(n,txt)=>gold(txt+' ›',advanceTo(o,n)),cost=small?'購入２万円以内。月3,000円節約・居間18℃以上が目標。':'購入上限 '+yen(f[12])+' ／ 年間基本料の増減 '+yen(f[13])+' 以下',givens=data(cost+'<br>教材用の仮想値。100 V・力率１、基本料30円/A・月、30円/kWh。'),aim=()=>o.aim.map(x=>pref[x]).join('と')+'を大切にして、'+(small?'暖かく節約するには？':i===4?'必要な電力を守って固定費を減らすには？':'電力の集中を改善するには？')
if(k===0)return t+pair('<div class="snow"><h2>📬 担当決定　'+f[0]+'家</h2>'+talk(f[0]+'さん',f[2])+'</div>'+talk('','まずはご家族の話と、測定記録を照らし合わせよう。')+givens,'<h2>何を調べる？</h2>'+[f[3],f[4]].map((x,j)=>btn((o.info.includes(j)?'✓ ':'')+['希望を聞く','記録を調べる'][j],()=>{if(!o.info.includes(j)){o.info.push(j);log(f[0]+'家 '+x)}draw()})+(o.info.includes(j)?data(x):'')).join('')+(o.info.length===2?move(1,'データを読む'):''))
if(k===1){
let values=small?[1200,8,30]:[f[10]*100,100],q=small?'電気ストーブの30日分の料金は？':(i===5?'夏':'冬')+'の最大電流は？',expected=small?8640:i===5?f[11]:f[10]
let left=small?table([['暖房','平均 W','時間/日'],['ストーブ',1200,8],['エアコン',600,2],['こたつ',100,10],['電気毛布',50,8]])+det('✦ 技術者の目　熱の移動','ヒートポンプは外の熱を集めて室内へ運びます。窓の断熱で熱が逃げにくくなります。')+det('サーモグラフィー記録','<div class="heat">窓 7℃　床 13℃　壁 17℃　天井 19℃</div>表面温度と室温は区別しよう。'):table([['調査対象','記録'],['契約',f[9]+' A'],['電圧','100 V'],['合計',expected*100+' W']])
return t+pair(data(f[4])+left+back(o,0),'<h2>'+q+'</h2>'+(o.read?status(true,expected+(small?'円':' A'))+talk('ミナ',f[5])+'<b>特に大切にする条件を２つ選ぼう</b><p>'+pref.map((v,j)=>btn(v,()=>{if(o.aim.includes(j))o.aim=o.aim.filter(a=>a!==j);else if(o.aim.length<2)o.aim.push(j);else return msg('選択中の条件を１つ外そう。');draw()},o.aim.includes(j)?'active':'')).join('')+'</p>'+(o.aim.length===2?data(aim())+move(2,'２案を試す'):''):number(small?'円':'A',v=>{log(q+v);if(v!==expected)return msg(small?'1.2 kW × 8時間 × 30日 × 30円':'合計の W ÷ 100 V を計算しよう。');o.read=true;draw()})+givens))}
let r=model(i,p)
if(k===2){
let toggle=(j,txt)=>btn((p[j]?'✓ ':'')+txt,()=>{let change=()=>{p[j]=1-p[j];log(f[0]+'家 '+r.brief+' → '+model(i,p).brief);draw()}
if(!small&&j===1&&!p[j])return pop(talk('',txt+'という方法はいかがですか？')+talk(f[0]+'さん',f[3]+'　その案なら試せそうです。')+gold('同意を得て反映',change)+closeBtn())
change()},p[j]?'active':'')
let control=small?['エアコン中心','厚手のカーテン 6,000円','窓断熱 8,000円','暖房時間を短縮'].map((v,j)=>toggle(j,v)).join(''):'契約 '+meters.map(a=>btn(a+'A',()=>{log('契約 '+p[0]+'→'+a+' A');p[0]=a;draw()},p[0]===a?'active':'')).join('')+'<p>'+toggle(1,f[14]+'（冬−'+f[15]+' A、夏−'+f[16]+' A）')+toggle(2,f[17]+' −'+f[18]+' A／'+yen(f[19]))+(i===2?toggle(3,'通信と保存用の予備電源 10,000円'):i===7?toggle(3,'別回路を業者に相談 24,000円'):'')+'</p>'
let err=r.bad.filter(x=>o.season||!(i===5?x.startsWith('冬'):x.startsWith('夏')))
return t+pair(talk('',aim())+control+givens+back(o,1)+(o.season?data('追加相談　'+f[6]):'')+(small?det('同じ８時間・８畳で比較','外気−5℃、室温10℃から。仮想実験。'+table([['機器','平均 W','料金','室温'],['ストーブ',1200,288,16],['エアコン',800,192,20],['こたつ',100,24,11]])+'こたつは体の周りを暖めます。居間の改善後も廊下の寒さは別途確認しよう。'):''),
matrix3(i,[basePlan(i),p],['現在','変更後'],!o.season)+status(!err.length,err.join(' ／ ')||'確認中の条件をクリア')+o.plans.map((x,j)=>light('案'+(j+1)+'を反映',()=>{o.p=x.slice();draw()})).join('')+(o.plans.length<2?gold('案'+(o.plans.length+1)+'を記録',()=>{if(o.plans.some(x=>String(x)===String(p)))return msg('１か所変えて別案にしよう。');o.plans.push(p.slice());log('比較案 '+r.brief);if(o.plans.length===2)o.season=true;draw()}):move(3,'２案を比べる')))}
if(k===3){
let code=homeCode(i,o.plans[0]),qr=qrcode(0,'M');qr.addData(code);qr.make()
return t+pair('<h2>追加相談　'+f[6]+'</h2>'+o.plans.map((a,j)=>'<p>案'+(j+1)+'　'+model(i,a).brief+'</p>').join('')+matrix3(i,o.plans,['案１','案２'])+back(o,2),'<h2>同僚の提案を読もう</h2><div class="r3">'+qr.createImgTag(4,14)+'<div>自分の案１<br><b>'+code+'</b><br>共有は設定のみ</div></div><input id="code3" placeholder="相手の EQ3 コード" maxlength="22">'+btn('読む',()=>receive($('code3').value))+btn('QR',scan)+btn('一人用の同僚例',()=>receive(i===0?'EQ3-4-30-0-0-0':'EQ3-0-40-1-0-0'))+'<div id="notice"></div><video hidden playsinline muted id="cam" style="width:100%"></video>'+(o.peer?data(families[o.peer[0]][0]+'家の案　'+model(...o.peer).brief+'<br>'+families[o.peer[0]][2]+'<br>この家でも同じ方法が使える？')+move(4,'最終案へ'):''))}
if(k===4)return t+pair(talk('ミナ','最初は「'+pref[o.aim[0]]+'」を大切にしていたよね。今はどう？')+data('選択中　'+r.brief)+matrix3(i,[o.plans[0],p],['初案','最終案'])+status(!r.bad.length,r.bad.join(' ／ ')||'条件に合っています')+light('設定を直す',advanceTo(o,2)),data('同僚　'+model(...o.peer).brief)+field('why'+i,'どの数値や願いを根拠にした？')+back(o,3)+gold('家族に提案',()=>{if(r.bad.length)return msg(r.bad.join('<br>')+'<p>「設定を直す」から改善しよう。</p>');if(!s.text['why'+i]?.trim())return msg('理由を一言残そう。');o.done=true;o.page++;if(!s.firstHome&&s.firstHome!==0)s.firstHome=i;badge(['朝の調整','ぬくもり','通信','夕食','固定費','見守り','予約','配線','雪国','三世代'][i]+'マスター');log('最終案 '+r.brief);draw(true)}))
return t+pane(talk('',r.brief)+talk(f[0]+'家からのお礼',small?'朝、二人で新聞を読むのが楽しみです。廊下の寒さも相談しますね。':'「'+f[1]+'」の相談に乗ってくれてありがとう！')+data('🎁 '+f[8]+' をデスクに飾れます。')+talk('ミナ',f[7])+gold('依頼完了',()=>{if(s.level===5)win();else{s.list=true;draw()}})+light('もう一度検討',advanceTo(o,2)))}

const qnames=['ラベルを直接読もう','表示のない電流','５分間の電力量','休憩室の１か月','電気を守る３つの装置','コンセントの秘密','新人の報告書①','新人の報告書②','新人の報告書③','電池と安全設計','分電盤の調査','回路計で測定','交流センターの配置','雨上がりの文化祭','思い出のストーブ','校外学習の充電','照明を買い替える','避難所に電気を届ける']
const maxpts=[...Array(10).fill(4),10,10,10,6,6,6,6,6],safety=[4,6,7,8,9,10,11,12,13,14,15]
function gauge(v){
let pt=(i,r)=>[170+Math.sin((i/30-.5)*1.92)*r,183-Math.cos((i/30-.5)*1.92)*r]
return '<svg viewBox="0 0 340 205" role="img" aria-label="直流３ボルトの模擬目盛。小目盛は0.1 V"><rect width="340" height="205" fill="#11394b" rx="22"/><rect x="10" y="10" width="320" height="184" rx="14" fill="#fffcdf"/>'+range(31).map(i=>'<path d="M'+pt(i,141)+' L'+pt(i,i%5?147:154)+'" stroke="#183748" stroke-width="2"/>'+(i%5?'':'<text x="'+pt(i,120)[0]+'" y="'+(pt(i,120)[1]+5)+'" text-anchor="middle" font-size="14">'+i/10+'</text>')).join('')+'<text x="170" y="135" font-size="18" text-anchor="middle">DCV　3 V</text><path d="M170 183 L'+pt(v*10,150)+'" stroke="#cd3b2c" stroke-width="3"/><circle cx="170" cy="183" r="8" fill="#122c42"/></svg>'}
const refuge=[['照明',100,6],['スマホ充電',200,4],['電気ストーブ',1000,6],['テレビ',100,6],['ラジオ',5,6],['電気毛布',500,3],['ポット',1000,.5]]
function shelter(e,o){
let h=o.h??=Array(7).fill(0),energy=sum(h.map((v,k)=>v*refuge[k][1])),power=sum(h.map((v,k)=>v?refuge[k][1]:0))
let marks=[power<=1500&&power>0,energy<=3000&&energy>0,!!o.heard,h.filter(Boolean).length>=2,!!s.text.basis?.trim(),!!s.text.left?.trim()]
return pair(data('体育館の停電。６時間を計画しよう。全機器は同時に開始し、損失は省く仮想実験。')+table([['機器','W','時間','Wh'],...refuge.map(([t,w,l],k)=>[t,w,'<select aria-label="'+t+'" onchange="hours3('+k+',+this.value)">'+range(2*l+1).map(a=>'<option '+(a/2===h[k]?'selected':'')+'>'+a/2+'</option>').join('')+'</select>',h[k]*w])])+status(marks[0],power+' / 1,500 W')+status(marks[1],energy+' / 3,000 Wh'),
btn('避難者の声を聞く',()=>{o.heard=true;log('避難者の声');draw()})+(o.heard?talk('避難者','「寒さが心配」「家族に連絡したい」「暗いのが怖い」「情報が必要です」'):'')+field('basis','どの願いを優先した？ 根拠は？')+field('left','残る問題と必要な支援は？')+gold('計画を記録する',()=>{if(!marks[0]||!marks[1])return msg('出力と電力量の両方を確認しよう。');marks[4]=!!s.text.basis?.trim();marks[5]=!!s.text.left?.trim();if(!marks[4]||!marks[5])return msg('判断理由と残る問題を記録しよう。');o.pts=sum(marks);o.a=[refuge.map(([t],j)=>t+h[j]+'h').join('、')+' '+energy+' Wh'];log(o.a[0]);examNext(e)}))}
window.hours3=(k,v)=>{s.cert.data[17].h[k]=v;log(refuge[k][0]+' '+v+'時間');draw()}
function examNext(e){e.now++;draw(true)}
function exam(){
let e=s.cert??={now:-1,data:{},queue:range(18),attempt:1,history:[]},n=e.now,i=e.queue[n],o=e.data[i]??={a:[],ok:[]},j=o.a.length,score=sum(range(18).map(k=>e.data[k]?.pts||0)),bad=range(18).filter(k=>e.data[k]?.pts!==maxpts[k]),pass=score>=80&&!bad.some(k=>safety.includes(k))
if(n<0)return head('認定試験　／　受験票','岳ノ町市電気安全サービス')+pair(talk('試験官・ミナ','困ったときは、あのとき何を確かめたのか思い出してね。')+talk('','何を、どんな順番で確かめたかも残そう。')+gold('筆記試験を始める',()=>{e.now=0;draw(true)}),table([['試験','配点'],['筆記 10問',40],['実技 ３課題',30],['判断 ５場面',30],['最終面接','採点なし']])+data('80点以上＋安全項目の全問正解で認定。時間制限なし。電卓、ルビ、読み上げ可。採点は最後にまとめて。自由文は記入の有無のみ機械判定し、内容は先生と確認。'))
if(i==null){
let rank=score>=95?'Ｓ・特級技術者':score>=90?'Ａ・上級技術者':'Ｂ・認定技術者'
if(n===e.queue.length){
if(!e.history[e.attempt-1]){e.history.push({score,bad,records:JSON.parse(JSON.stringify(e.data))});log('認定 '+score+'点')}
let retry3=()=>{e.queue=bad;bad.forEach(k=>delete e.data[k]);e.now=0;e.attempt++;draw(true)}
return head('採点結果　／　第'+e.attempt+'回',score+' / 100 点　'+(pass?rank:'再研修'))+pair(table([['課題','得点','満点'],...qnames.map((x,k)=>[(safety.includes(k)?'🛡 ':'')+x,e.data[k]?.pts||0,maxpts[k]])]),status(pass,pass?'認定基準に到達！':'80点以上、🛡 はすべて満点が必要です。')+'<h2>見直しメモ</h2>'+bad.map(k=>det(qnames[k],esc(e.data[k]?.a.join(' → '))+'<p>'+['ラベルでV、Wを探そう。','電力÷電圧','W×分÷60','kWhに直して30円を掛ける。','家全体、分岐、漏電を区別しよう。','配線図をたどろう。','同じ束の一部が切れると半断線。','接触抵抗と放熱に注目。','接地と遮断の役割を分けよう。','化学エネルギーは残る。','範囲→装置→数値→改善→確認。漏電の疑いでは再投入しない。','準備→DCV→3 V→赤を＋→小目盛0.1 V。','先に表示と回路を確認。20 Aを超えないよう分けて試験。','人を離し、担当者に連絡。','劣化した機器は使用中止。','膨張したら充電も中止。','年間消費量×年数に購入費を含める。','全員の声と時間配分を確かめよう。'][k]+'</p>')).join('')+(pass?gold('最終面接へ',()=>{e.rank=rank;examNext(e)}):'')+(bad.length?btn('見直した課題だけ再受験',retry3):'')+data('記述の内容・配慮の妥当性は手帳で振り返ろう。'))}
if(n===e.queue.length+1)return head('面接　／　採点なし','入社した日の自分へ')+pair(talk('ミナ','どの仕事が一番印象に残っている？')+stages.slice(0,6).map((x,k)=>btn(x,()=>{s.text.favorite=x;draw()},s.text.favorite===x?'active':'')).join('')+data('入社時　'+esc(s.text.before))+field('end','あの頃と比べて、今はどう？（任意）'),field('future','どんな技術者になりたい？')+'<p>電気のこと、少しは好きになった？</p>'+['もっと知りたい','身近な電気が気になる','怖さを知った','少しわかった','まだ苦手'].map(x=>btn(x,()=>{s.text.feel=x;draw()},s.text.feel===x?'active':'')).join('')+'<p>'+gold('認定式へ',()=>{if(!s.text.future?.trim()||!s.text.feel||!s.text.favorite)return msg('印象に残った仕事、今の気持ちを選び、目指す姿を一言書こう。');s.level=7;s.text.date=new Date().toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo'});badge(e.rank);delete s.resume;examNext(e)})+'</p>')
return head('認定式　／　'+score+' 点',e.rank)+pane('<center>'+hero('8em')+'<h2>'+name()+' さん、おめでとう！</h2></center>'+talk('ミナ',({'まだ苦手':'苦手と思える部分がわかるのも大事だね。','怖さを知った':'怖いと感じたら、立ち止まっていいよ。'}[s.text.feel]||'その気持ち、これからも大事にしてね。')+'<p>技術者にとって大切なのは、確かめ続けられることだから。</p><b>これからもよろしくね。私の大切な同僚さん。</b>')+gold('認定証・手帳',nav(9))+btn('会社のデスクへ',nav(13))+light('特別依頼一覧（準備中）',nav(11)))}
let title=head((i<10?'筆記':i<13?'実技':'判断')+'　'+(n+1)+' / '+e.queue.length+'　'+maxpts[i]+'点',qnames[i],n?light('‹ 前の課題',()=>{e.now--;draw(true)}):'')
if(o.pts!=null)return title+pane(data('記録済み　'+esc(o.a.join(' → ')))+btn('この課題を解き直す',()=>{delete e.data[i];draw()})+gold('次の課題へ',()=>examNext(e)))
let rev=(e.attempt-1)%2,wat=rev?960:1200,times=rev?10:5,wh=wat*times/60,volt=o.volt??=(10+Math.floor(Math.random()*7))/10,flip=o.flip??=Math.random()<.5
let record=(x,ok,last)=>{o.a.push(x);o.ok.push(ok);log(qnames[i]+' '+x);if(last){o.pts=Math.round(maxpts[i]*o.ok.filter(Boolean).length/o.ok.length);examNext(e)}else draw()}
let ask3=(q,labels,ans=0,last=true)=>'<h2>'+q+'</h2>'+shuffle(range(labels.length)).map(k=>btn(labels[k],()=>record(labels[k],k===ans,last),'block')).join('')
let section=(a,t)=>title+pair(a,(j?data('選択済み　'+esc(o.a.join(' → ')))+light('１操作戻る',()=>{o.a.pop();o.ok.pop();draw()}):'')+t)
let plate='<div class="plate"><h2>♨ 電気ケトル　TK-'+wat+'</h2>AC 100 V　50/60 Hz　'+wat+' W　1.0 L</div>'
if(i===0)return section(talk('ミナ','新しいケトルが届いたよ。底面のラベルを確認しよう。'),j===2?ask3('表示されていないのは？',['使用時の電流','電圧','消費電力']):'<h2>'+(j?'消費電力':'電圧')+'をタップ</h2><div class="plate">'+['AC 100 V','50/60 Hz',wat+' W','1.0 L'].map((x,k)=>btn(x,()=>record(x,k===j*2,false))).join('')+'</div>')
if(i<4)return section(plate+data('電熱器の教材モデル。100 V、力率１。'),['','定格で使うと電流は？',times+'分使うと何 Wh？','１回'+wh+' Wh。毎日３回、30日。30円/kWhで何円？'][i]+number(['','A','Wh','円'][i],v=>record(String(v),v===[0,wat/100,wh,wh*2.7][i],true)))
let rows=[
['主幹と分岐のある研修用分電盤','①家全体の契約超過 ②行きと戻りの差 ③分岐の過電流。順に装置をタップ。',['電流制限器','漏電遮断器','配線用遮断器']],
['配線図　① ━ A・B　／　② ━ C・D','Aの負荷を別の分岐に移せるのは？',['Cへ移す','Bへ移す','Aをタップで増設']],
[wireSketch(),'新人「図Ａは短絡です」 正しく直そう。',['半断線','接触不良','漏電']],
[clue(8),'新人「束ねたコードはどうして熱くなる？」',['発熱したコードから熱が逃げにくい','電圧が倍になる','コードが短くなり電流が消える']],
['機器 ━ 金属の外箱 ━ ① ━ 大地<br>行きと戻りの差を検知して遮断 ━ ②','①と②を順に選ぼう。',['アース線','漏電遮断器','契約電流']],
['モバイルバッテリーと電動自転車','共通する仕組みは？',['化学エネルギーを蓄え、充放電を保護回路で管理','光だけを蓄える','電源を切れば内部にエネルギーは残らない']]]
if(i<=9){let [a,q,labels]=rows[i-4],len=i===4?3:i===8?2:1;return section(a,ask3(q+(len>1?'　'+(j+1)+'つ目':''),labels,j,j===len-1))}
if(i===10){
let mode=o.mode??=Math.floor(Math.random()*3),facts=[['全部屋','電流制限器','32 A ／ 契約30 A'],['台所だけ','配線用遮断器','22 A ／ 分岐20 A'],['全部屋','漏電遮断器','行き5.00 A・戻り4.95 A']][mode],labels=['停電範囲','作動装置','測定記録']
if(j<3)return section('仮想研修施設・電源遮断中<br>'+o.a.map(x=>x+'　'+facts[labels.indexOf(x)]).join('<br>'),'<h2>範囲 → 装置 → 数値で調査しよう</h2>'+shuffle(labels.filter(x=>!o.a.includes(x))).map(x=>btn(x,()=>record(x,labels.indexOf(x)===j,false))).join(''))
return section(table(labels.map((x,k)=>[x,facts[k]])),j===3?ask3('改善を選ぼう',['同時使用を減らす','負荷を別の分岐へ','離れて使用を中止し専門家へ'],mode,false):ask3('最後の確認は？',[['家全体の合計が30 A以内','両方の分岐が20 A以内','立入を止め、専門家へ引き継ぎ済み'][mode],'そのまま再投入','見た目だけ確認']))}
if(i===11){let qs=[['測定前、最初に何を確認する？','リードの損傷と指針のゼロ位置','色だけ','すぐ接続'],['測定の種類は？','DCV','ACV','Ω'],['1.5 Vを細かく読める適切なレンジは？','3 V','0.3 V','120 V'],['赤リードをつなぐ側は？',flip?'右の＋':'左の＋',flip?'左の−':'右の−','どちらでもよい']]
return section('三和 SP-18Dを参考にした模式計器<br>乾電池１本・開放電圧'+gauge(j===4?volt:0)+data(flip?'（−）▰▰▰（＋）':'（＋）▰▰▰（−）'),j<4?ask3(qs[j][0],qs[j].slice(1),0,false):'正しい接続での測定記録です。針の値は？'+number('V',v=>record(v+' V',v===volt,true)))}
if(i===12)return title+layout3(e,o)
if(i<17){
let [a,q,r,h1,h2]=[['開演５分前。タップに水ぬれの疑い。定格内、漏電遮断器あり。','最初の判断は？','通電を止め、離れて担当者へ','定格内なら使う','先に通電して試す'],['大切な思い出の品。コードにひび、プラグは変色。','持ち主にどう伝える？','使用を中止し、専門家に相談。思い出として残す方法も相談','動く限り使う','短時間だけ使う'],['残量100％。外装に膨張。落とした可能性あり。','校外学習では？','使用・充電をやめ、販売店などに相談','一度だけ使う','押して直す'],[table([['同じ明るさ','購入費','電力'],['A',1000,40],['B',2500,20],['C',4000,10]])+'円・W。１日５時間、365日、30円/kWh。交換なし。','購入費込みで最安は１年、５年の順で？','A → C','C → C','A → B']][i-13];return section(a,ask3(q,[r,h1,h2]))}
return title+shelter(e,o)}
function layout3(e,o){
let machines=['ケトル','レンジ','加湿器','プロジェクター','PC５台','照明'],ws=[1200,1300,300,250,300,150],p=o.alloc??=Array(6).fill(0),total=[0,0]
p.forEach((v,i)=>total[v]+=ws[i])
return pair(talk('','全機器を同時に使えるように２回路へ振り分けよう。')+['表示を確認','配線図を確認'].map((t,k)=>btn((o[k]?'✓ ':'')+t,()=>{o[k]=true;log(t);draw()})).join('')+(o[1]?data('主幹 40 A → 回路①・② 各20 A。100 V・力率１。'):'')+total.map((v,k)=>'回路'+(k+1)+'　'+v/100+' A'+bar(v,2000)).join('')+gold('仮想試験して記録',()=>{let safe=Math.max(...total)<=2000;if(!safe){log('過負荷 '+total);return msg('どちらかが20 Aを超えています。配置を見直そう。')}o.pts=6+(o[0]?2:0)+(o[1]?2:0);o.a=[...machines.map((x,k)=>x+'→'+(p[k]+1))];log(o.a.join('、'));examNext(e)}),'<h2>押すと回路が切り替わります</h2>'+machines.map((x,k)=>btn(x+(o[0]?' '+ws[k]+' W':'')+'　回路'+(p[k]+1),()=>{p[k]=1-p[k];log(x+'→'+(p[k]+1));draw()},p[k]?'block active':'block')).join(''))}

const tools=[
['📟','回路計','新人研修','電圧などを測る。','乾電池の模擬目盛を読む','V'],
['⚡','クランプメーター','住宅街','導体を流れる電流を測る。','記録の合計は？ 別回路の電流','A'],
['🔌','ワットモニター','湖畔のカフェ','消費電力・電力量を調べる。','使用した電力量は？','Wh'],
['🌡','サーモグラフィー','雑貨店','表面温度を色で示す。','最も高い表面温度は？','℃'],
['🧳','絶縁抵抗計','ラーメン店','専門家が絶縁の状態を調べる。','前回からどれだけ低下した？','MΩ'],
['🖊','検電器','商店街','専門家が電圧の有無を調べる。','反応ありの記録は何か所？','か所'],
['☀','照度計','冬まつり','場所ごとの明るさを調べる。','机の上の照度の平均は？','lx']]
let training
function tools3(){
let u=unlock(),t=head('自主研修　／　信頼度は減りません','技術者の道具箱　'+u.filter(Boolean).length+' / 7',btn('デスク',nav(13)))
if(training){let [i,k,a,b1]=training,[icon,x,,desc,q,unit]=tools[i],v=a/10,results=[v,a+b1,a*b1,a+30,a-b1,b1,10*(a+b1)/2],chart=[gauge(v),data('回路① '+a+' A ／ 回路② '+b1+' A'),data(a+' W × '+b1+' 時間'),'<div class="heat">25℃　'+(a+30)+'℃　31℃</div>',data('前回 '+a+' MΩ → 今回 '+b1+' MΩ'),data(range(6).map(j=>j<b1?'🟡 反応':'⚪ 未確認').sort().join('　')),data(a*10+' lx ／ '+b1*10+' lx')][i]
return t+pair('<h2>'+icon+x+'　★'+(k+1)+'</h2>'+desc+chart+light('道具箱に戻る',()=>{training=null;draw()}),'<h2>'+q+'</h2>'+number(unit,y=>{if(y!==results[i])return msg(['０から0.1 Vずつ読もう。','２本の記録を足そう。','W × 時間','数字を比較しよう。','前回 − 今回','黄色の反応を数えよう。','２地点の合計 ÷ ２'][i]);let id=i+'-'+k,fresh=!s.practice[id];s.practice[id]=[30,50,100][k];if(k===2)badge(x+'マスター');training=null;draw();msg(status(1,'正解　'+results[i]+unit)+(fresh?'＋'+s.practice[id]+' EXP　デスクのコレクションを確認しよう。':'復習完了！'))})+data('画面の記録を読む練習です。実際の設備を操作しないでください。'))}
return t+pane('<h2>実在する道具</h2><div class="tiles">'+tools.map(([icon,x,cond,d],i)=>'<div class="datum"><b>'+icon+' '+x+'</b><p>'+d+'</p>'+(u[i]?range(3).map(k=>btn((s.practice[i+'-'+k]?'✓':'')+'★'+(k+1),()=>{if(k&&!s.practice[i+'-'+(k-1)])return msg('一つ前の★をクリアしてね。');training=[i,k,10+Math.floor(Math.random()*(k+1)*3),1+Math.floor(Math.random()*(k+2))];draw(true)})).join(''):light('🔒 '+cond+'をクリア',()=>enter([0,1,2,3,3,3,4][i])))+'</div>').join('')+'</div>')+pane('<h2>✦ 秘密道具　ゲームの中だけ</h2>'+table([['名前','能力'],['技術者の目','壁の中や熱の動きを見る'],['タイムスコープ','事故前の調査記録を再生'],['未来シミュレーター','変更後の暮らしを予測']]))}
function items(){
return [['🌿','小さな鉢植え','仕事の合間にひと休み。'],['☕','マグカップ','ミナ「今日もお疲れさま！」'],...(s.level>=5?[['🎄','冬まつりの記念写真','何も起こらなかったことが、あなたの仕事の成果なんだよ。']]:[]),...(s.level===7?[['🏆','認定トロフィー',s.cert.rank],['🖼️','ミナとの記念写真','これからもよろしくね。私の大切な同僚さん。']]:[]),...families.flatMap((f,i)=>s.client[i]?.done?[[f[8].split(' ')[0],f[0]+'家 '+f[8].split(' ')[1],f[7]+'<br>'+esc(s.text['why'+i])]]:[]),...tools.flatMap(([icon,x],i)=>s.practice[i+'-0']?[[icon,x,'自主研修の記念品　'+(s.practice[i+'-2']?'金バッジ':'練習中')]]:[])]}
function office(){
let collection=items(),level=tools.filter((_,i)=>s.practice[i+'-0']).length
function slot(k){let item=collection.find(a=>a[1]===s.items[k]);return btn('<span>'+(item?.[0]||'＋')+'</span>'+(item?.[1]||'飾る'),()=>pop('<h2>デスク　'+(k+1)+'</h2>'+(item?data(item[2])+light('しまう',()=>{s.items[k]=null;draw()}):'')+tiles(collection.map(([e,x])=>btn(e+' '+x,()=>{s.items=s.items.map(t=>t===x?null:t);s.items[k]=x;draw()})))+closeBtn()),'slot')}
return head('岳ノ町市電気安全サービス　／　'+xp()+' EXP','私のデスク',btn('道具箱',()=>{training=null;go(8)})+light('特別依頼（準備中）',nav(11)))+pair('<div class="snow"><center>'+hero('6em')+'<br>'+name()+'　'+(s.cert?.rank||'研修中')+'</center></div><div class="timber"><div class="tri">'+range(6).map(slot).join('')+'</div></div>','<h2>コレクション　'+collection.length+'点</h2>置き場所を選んで飾ろう。飾った品を押すと思い出が読めます。<h3>社員証のフレーム</h3>'+['ゴールド','水色','橙','若葉','白銀'].map((x,i)=>btn(x,()=>{let n=[0,1,3,5,7][i];if(level<n)return msg('道具の★１を'+n+'種類クリアしよう。');s.coat=i;draw()},(s.coat||0)===i?'active':'')).join('')+data('自主研修 '+level+' / 7 種類　★ '+Object.keys(s.practice).length+' / 21')+light('休憩する',()=>msg(talk('ミナ','窓の外、今日は山がよく見えるね。お茶でも飲もう。')))+btn('技術者手帳',nav(9))+btn('町へ',nav(0)))}
function journal3(){
let e=s.cert,score=e?.history.at(-1)?.score,first=e?.history[0]?.records,miss=first?range(10).filter(k=>first[k].pts!==4):[]
return head('活動報告書　／　'+xp()+' EXP','岳ノ町市　技術者手帳')+pane('<div class="hide">'+gold('印刷・PDF保存',()=>window.print())+btn('記録を書き出す',exportData)+'<label class="small">記録を開く <input type="file" accept=".json" onchange="readData(this.files[0])"></label>'+btn('タイトルへ',nav(-1))+'<p>記録はこの端末に保存されます。自動提出されません。</p><label>賞状に載せる名前　<input maxlength="20" id="awardName"></label>'+btn('名前を更新',()=>{s.text.student=$('awardName').value.trim();draw()})+(s.level===7?gold('賞状だけ印刷',printAward):'')+'</div>'+data('完了 '+s.level+' / 7　家庭 '+done()+' / 10　学習画面 約'+Math.floor(s.time/60)+'分')+s.titles.map(x=>'<span class="badge">'+esc(x)+'</span>').join('')+'<p>獲得した道具　'+tools.filter((_,i)=>unlock()[i]).map(t=>t[1]).join('・')+'</p>'+stages.map((t,k)=>(s.level>k?' ✓ ':' □ ')+t).join('　'))+(s.level===7?'<article class="award"><h1>電気安全技術者 認定証</h1>岳ノ町市電気安全サービス<br>'+hero('5em')+'<h2>'+name()+' 殿</h2>研修を修了し、電気を安全に利用するために<br>調査・判断・改善する力を示したことを認めます。<h2>'+e.rank+'　'+score+' 点</h2>'+s.text.date+'　　試験官　ミナ<br><small>エレクエ 学習修了記念</small></article>':'')+pane('<h2>考えの変化</h2>'+[['before','出発前'],['mid','住宅街'],['festival','冬まつり'],['basis','避難所の判断'],['left','残る課題'],['favorite','印象に残った仕事'],['end','今の自分'],['future','目指す姿'],['feel','今の気持ち']].map(([k,t])=>s.text[k]?'<p><b>'+t+'</b>　'+esc(s.text[k])+'</p>':'').join('')+'<p>カフェ　'+esc(s.order)+'</p>')+Object.entries(s.client).map(([k,o])=>pane('<h2>'+families[k][0]+'家</h2>'+o.aim.map(v=>pref[v]).join('・')+o.plans.map((p,j)=>'<p>案'+(j+1)+' '+model(+k,p).brief+'</p>').join('')+data((o.done?'提案':'検討中')+'　'+model(+k,o.p).brief)+'根拠　'+esc(s.text['why'+k]))).join('')+pane('<h2>認定記録</h2>'+(first?'初回筆記 満点の問題 '+(10-miss.length)*10+'％　再確認 '+miss.map(k=>qnames[k]).join('、')+e.history.map((h,k)=>'<p>第'+(k+1)+'回　'+h.score+'点</p>').join(''):'受験前')+'<h3>見直したこと</h3>'+esc([...new Set(s.wrong)].join('・'))+'<div class="hide">'+det('事故調査の映像資料',shops3.map(([i,t])=>'<h3>'+t+'</h3>'+clip(i)).join(''))+'</div>')+pane('<h2>試行錯誤の履歴</h2><ol>'+s.log.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>')}
// 比較台。入力内容を残したまま、２台を並べて変更できる。
shop=()=>{
let p=s.purchase??={page:0},a=appliances[0][p[0]],c=appliances[1][p[1]]
let menus=appliances.map((group,i)=>'<div class="r3"><span>'+applianceIcon(i)+'</span><b>'+['ケトル','トースター'][i]+'</b></div>'+table([['機種','購入','電力','時間','月額'],...group.map(([x,y,w,t],k)=>[btn((k===p[i]?'✓ ':'')+x,()=>{p[i]=k;log(['ケトル','トースター'][i]+x);draw()},p[i]===k?'active':'light'),yen(y),w+' W',t+'分',bill(group[k]).toFixed(1)+'円'])]))
let both=a&&c,cost=both?a[1]+c[1]:0,power=both?300+(p.split?Math.max(a[2],c[2]):a[2]+c[2]):0
return wrap(head('CAFE MIZUKAGAMI　／　朝の支度','ケトルとトースターを１台ずつ選ぼう',light('依頼を聞く',()=>{sub=0;draw(true)}))+'<div class="duo">'+menus.map(pane).join('')+'</div>'+pane('店長「予算は１万円。照明300 Wと合わせて2,000 Wまで。先にお湯を沸かしてもいいですよ」<br><small>教材用の機種。毎日１回、30日間、30円/kWh。基本料は別。</small>'+(both?'<div class="r3">'+[false,true].map((v,k)=>btn(k?'お湯を先に沸かす':'２台同時',()=>{p.split=v;log(v?'時間を分ける':'同時');draw()},!!p.split===v?'active':'')).join('')+'<b>月の電気代 '+(bill(a)+bill(c)).toFixed(1)+'円　準備 '+(p.split?a[3]+c[3]:Math.max(a[3],c[3]))+'分</b>'+(cost<=10000&&power<=2000?gold('店長に報告',shopDone):'')+'</div><div class="duo">'+status(cost<=10000,'購入 '+yen(cost)+(cost>10000?'　予算を'+yen(cost-10000)+'超過':''))+status(power<=2000,'最大 '+power+' W'+(power>2000?'　'+(power-2000)+' W 超過':''))+'</div>':data('選びたい機種の名前をタップしよう。'))))}
const oldOpts=options
options=()=>{oldOpts();$('modal').insertAdjacentHTML('beforeend','<p>文字サイズ　'+[90,100,115,130].map(n=>b(n+'%','s.size='+n+';render();options()',n===(s.size||100)?'active':'')).join('')+'</p>')}
const oldStart=start
start=reset=>{if(reset)training=null;oldStart(reset)}
const oldArrow=choiceOrder
choiceOrder=a=>pg===1?shuffle(range(a[2].length)):oldArrow(a)
const oldRead=readData
readData=async file=>{
if(!file)return
try{
let doc=JSON.parse(await file.text())
function check(v){if(typeof v==='string'&&/[<>]/.test(v))throw Error();if(v&&typeof v==='object')Object.entries(v).forEach(([k,a])=>{if(!/^[a-zA-Z0-9_\u3040-\u9fff-]+$/.test(k)||['__proto__','constructor','prototype'].includes(k))throw Error();check(a)})}
if(doc.key!==key)throw Error();check(doc.s)
await oldRead(file)
}catch{msg('この版で書き出した記録を選んでください。')}}


})()
