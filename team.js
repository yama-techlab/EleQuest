const homes=[
 // name, wish, hour, fixed, summer, winter, second device, A, shared, contract, budget, k deadline, second earliest, additional load start
 ['共働きの家','出勤前、朝食を遅らせたくありません。',6,3,3,10,'ドライヤー',12,0,30,3600,25,10,6],
 ['雪見通りの二人暮らし','冬も暖房をつけたまま、ゆっくり朝食をとりたいです。',7,3,4,13,'トースター',10,1,30,6000,40,5,0],
 ['駅前の一人暮らし','家賃もあるので、毎月の固定費を減らせますか？',7,2,5,9,'ドライヤー',11,0,40,0,30,0,4],
 ['在宅勤務の家','オンライン会議の前にお茶を用意したいんです。',9,6,7,9,'電子レンジ',13,0,30,6000,20,10,0],
 ['部活帰りのきょうだい','帰ったらすぐに温かい夕食を食べたいです。',18,4,6,10,'電子レンジ',14,1,30,3000,35,15,5],
 ['赤ちゃんのいる家','お湯が必要な時間は決まっています。',8,4,6,11,'トースター',10,0,30,6000,20,5,3],
 ['三世代の家','みんなの朝食の時間が重なります。',6,7,8,13,'電子レンジ',13,1,40,3600,30,10,2],
 ['犬と暮らす家','夏の冷房は止めずに、出かける支度をしたいです。',8,4,13,7,'ドライヤー',12,0,30,6000,30,5,0],
 ['旧街道の家','台所の二つのコンセントで同時に使えません。',17,3,4,9,'卓上調理器',13,1,30,0,35,10,6],
 ['趣味の工房がある家','制作の合間の休憩に、お茶も軽食も楽しみたいです。',15,6,8,11,'トースター',10,0,30,5400,25,10,4]
]
const priorities=['費用','時間のゆとり','節電','家族の希望'], pad=n=>String(n).padStart(2,'0'),seas=['夏','冬']
const initial=id=>[homes[id][9],2,2,2,2,0,0]
const current=()=>s.jobs[s.id], count=()=>Object.values(s.jobs).filter(j=>j.done).length
function assign(id){
 s.id=id;s.jobs[id]??={p:initial(id),phase:0,i:1,pre:3,post:3,choice:1}
 save()
}
function face(n,w='2.4em'){
 return '<span class="face" style="width:'+w+';background-position:'+((67+258*(n%4))/1444*100)+'% '+((140+366*Math.floor(n/4))/648*100)+'%"></span>'
}
let pick=2
function hire(){
 return '<div class="wrap"><h1>岳ノ町市電気安全社　｜　入社手続き</h1><div class="paper cols"><section><h2>主人公を選ぼう</h2><div class="heroes">'+Array.from({length:8},(_,n)=>b(face(n,'100%')+'技術者 '+pad(n+1),'pick='+n+';render()',n===pick?'active':'')).join('')+'</div></section><section class="idcard">'+face(pick,'min(14vw,155px)')+'<h2>新人技術者 '+pad(pick+1)+'</h2>先輩のミナです。練習・実験は何度でも試せるよ。商店街と認定試験の誤答は信頼度 −10。０になったら安全研修で復帰しよう。<p>能力は全員同じ。担当家庭は抽選だよ。</p>'+b('この人で入社する','s.hero=pick;go(12)','gold')+'</section></div></div>'
}
function timeAt(id,j){return pad(homes[id][2])+':'+pad(j*5)}
function calc(id,p,i){
 let [name,msg,h,f,u,w,dev,a,shared,contract,budget,end,early,at]=homes[id],k=p[1+i*2],d=p[2+i*2],len=duration(p)
 let rows=Array.from({length:10},(_,t)=>{
 let x=t>=k&&t<k+len?(low(p)?6:12):0,y=t>=d&&t<d+2?a:0,base=f-p[6]+(i?w:u)+(t>=at&&t<at+2?4:0)
 return [base,x,y,x+y+base,shared?x+y:Math.max(x,y)]
 })
 let max=Math.max(...rows.map(r=>r[3])),branch=Math.max(...rows.map(r=>r[4])),wh=rows.reduce((v,r)=>v+r[3],0)*100/12
 return {rows,max,branch,wh,late:(k+len)*5>end,early:d*5<early,ok:max<=p[0]&&branch<=20}
}
const fee=p=>p[0]*45
function verdict(id,p){
 let h=homes[id],r=seas.map((v,i)=>calc(id,p,i)),bad=[],wishes=[]
 r.forEach((m,i)=>{
 if(m.max>p[0])bad.push(seas[i]+'の家全体が契約を超過')
 if(m.branch>20)bad.push(seas[i]+'の分岐回路が20 A超')
 if(!agreed(id,p,i))wishes.push(seas[i]+'の開始時刻は家族の候補外です')
 if(m.late)wishes.push(seas[i]+'のお湯が '+((p[1+i*2]+duration(p))*5-h[11])+' 分遅れます')
 if(m.early)wishes.push(seas[i]+'の'+h[6]+'はまだ使う人がいません')
 })
 let cost=(p[0]-h[9])*540
 if(cost>h[10])bad.push('年の基本料増額が '+(cost-h[10])+' 円超過')
 if(buy(p)>caps[id])bad.push('購入費が '+(buy(p)-caps[id])+' 円超過')
 if(id===2&&cost>=0)wishes.push('固定費は下がっていませんね')
 return {bad,wishes,cost,ok:!bad.length}
}
function brief(id,p){
 let h=homes[id],v=verdict(id,p)
 return p[0]+' A・基本料 '+fee(p)+'円/月（年差 '+(v.cost>0?'+':'')+v.cost+'円）'+(low(p)?'／600 W型':'／1200 W型')+(volume(p)?'／少量沸かす':'／通常量')+(p[6]?'／空室消灯':'')+'\n'+seas.map((n,i)=>{
 let m=calc(id,p,i)
 return n+'　お湯 '+timeAt(id,p[1+i*2])+'・'+h[6]+' '+timeAt(id,p[2+i*2])+' 開始 → 最大 '+m.max+' A／対象回路の最大 '+m.branch+' A／'+Math.round(m.wh)+' Wh'
 }).join('\n')+'\n'+([...v.bad,...v.wishes].join('・')||'容量・予算・時間の希望を満たす')
}
function wish(id){
 let h=homes[id]
 return '<b>「'+h[1]+'」</b><br>お湯は '+timeAt(id,h[11]/5)+' までに。'+h[6]+'は '+timeAt(id,h[12]/5)+' 以降に開始。<br>現在 '+h[9]+' A　基本料金の増額は年 '+h[10]+' 円まで。'
}
function optionList(vals,n,fn){return '<select onchange="'+fn+'">'+vals.map((t,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+t+'</option>').join('')+'</select>'}
function edit(k,v){
 let j=current();if(k===5&&[1,3].some(x=>j.p[x]+duration([0,0,0,0,0,v])>10))return retry('候補を選び直そう','この開始時刻では50分の記録範囲を超えます。夏冬の家族案を選び直そう。');j.diff=null;j.p[k]=v
 log(pad(s.id+1)+' '+(j.first?'再検討':'試行')+'　'+brief(s.id,j.p));render()
}
function steps(n){current().fullResearch=false;current().details=false;current().review=false;window.speechSynthesis?.cancel();current().phase=n;render();window.scrollTo(0,0)}
function desk(){
 if(s.id==null)assign(Math.floor(Math.random()*10))
 let id=s.id,j=current(),h=homes[id],p=j.p,i=j.i,m=calc(id,p,i),v=verdict(id,p),q=j.phase
 let top='<div class="paper consult"><div class="row"><h2>依頼 '+pad(id+1)+'　'+h[0]+'</h2>'+b('依頼一覧 '+count()+'/10','roster()')+'</div><div class="trail">'+['聞き取り','診断・初案','技術者ミーティング','最終提案','報告'].map((n,k)=>'<span class="'+(q===k?'on':'')+'">'+(k+1)+' '+n+'</span>').join('')+'</div>'
 if(q===0&&j.fullResearch)return top+b('１つずつ進める画面に戻る','current().fullResearch=false;freshView()','gold')+familyGoal(id,journal(j))+investigation(id,j)+'</div>'
 if(q===0)return top+familyWalk(id,j)+'</div>'
 if(q===2)return top+meeting()+'</div>'
 if(q===4)return top+report(id)+b('再相談して改善','reopen()','gold')+b('別の家庭へ','roster()')+' '+b('認定試験へ','enter(5)','gold')+' '+b('手帳へ','go(9)')+'</div>'
 if(!j.details)return top+simplePlan(id,j)+'</div>';top+=b('１つずつ進める画面へ','current().details=false;render()');let ts=Array.from({length:10},(_,a)=>timeAt(id,a)),idx=1+2*i
 let grid=['時刻',...ts.map(t=>t.slice(3)),'他の機器',...m.rows.map(r=>r[0]),'ケトル',...m.rows.map(r=>r[1]),h[6],...m.rows.map(r=>r[2]),'家全体',...m.rows.map(r=>r[3]),h[8]?'共用回路':'２回路の大きい方',...m.rows.map(r=>r[4])]
 return top+familyGoal(id,journal(j))+planBar(j)+'<div class="seasoncols"><section><div class="row">'+seas.map((n,k)=>b(n+'の記録','current().i='+k+';render()',k===i?'active':'')).join('')+'<b>'+h[2]+'時台・５分ごとの電流（A）</b></div>'+bars(id,p,i)+'<div class="scroller"><div class="tgrid">'+grid.map((x,k)=>k%11===0?'<strong>'+x+'</strong>':'<span class="'+(k>55&&x>20||k>44&&k<55&&x>p[0]?'over':k>44||k>22&&x?'slot':'')+'">'+(x||'–')+'</span>').join('')+'</div></div><div class="hint"><b>最大 '+m.max+' / '+p[0]+' A　｜　対象回路の最大 '+m.branch+' / 20 A</b><br>50分間で '+Math.round(m.wh)+' Wh（約 '+(m.wh/1000).toFixed(2)+' kWh・'+(m.wh*.03).toFixed(1)+'円）</div>'+
 controls(id,j)+'<details><summary>配線・料金・計算のしくみ</summary>'+wiring(id)+'他の機器は冷暖房（夏 '+h[4]+' A・冬 '+h[5]+' A）と常時 '+h[3]+' A（空室灯 1 A 込み）、'+timeAt(id,h[13])+' から10分間の 4 A。<br>100 V・力率１で一定と仮定。５分ごとの A × 100 V × 5/60 時間を合計。教材用の架空料金は基本料 45円/A・月、従量分 30円/kWh。実際の遮断時刻や月全体の料金は推定しません。</details>'+
 '<details><summary>変更前の記録と比較</summary><div class="log">'+brief(id,initial(id))+'</div></details>'+b('変更前に戻す','usePlan(-1)')+' '+b('考えるヒント','pop("家全体と分岐回路のどちらが上限を超えたかな？ 同じ量のお湯を別の時間に沸かすと、電力量はどうなる？<p></p>"+closeBtn())')+'</section><section>'+wish(id)+conditions(id,p)+plans(id,j,q===3)+
 (q===1?field('why'+id,'初案の根拠は？ 数値と願いを結び付けよう。')+b('初案を記録して相談へ','freezePlan()','gold'):
 proofBox(id,j)+'<details><summary>同僚の家での結果を見る</summary>'+compare()+'</details>'+b('同僚案を元に試す','usePlan(-2)')+' '+b('初案に戻す','usePlan(-3)')+'<label>同僚案をどうした？'+optionList(decisions,j.choice,'current().choice=+this.value;save()')+'</label><label>最終的に重視したこと'+optionList(priorities,j.post,'current().post=+this.value;save()')+'</label>'+field('final'+id,'数値と家族の希望から、採用・変更した理由や残る課題を説明しよう。')+b('提案を選び直す','steps(2)')+b('家族に報告する','finishJob()','gold'))+'</section></div>'+alternatives(id,j)+'</div>'
}
function wiring(id){let h=homes[id];return '現状のケトル 12 A と'+h[6]+' '+h[7]+' A は'+(h[8]?'同じ分岐回路':'それぞれ別の分岐回路')+'。各回路は20 A、各コンセントは15 Aまで。他の機器は別回路で各回路の上限内。<br>'}
function freezePlan(){
 let j=current()
 if((j.saved||[]).length<2)return retry('依頼人と相談しよう','画面下の「この案を相談・保存」で違う２案を比べよう。')
 if(!seas.every((_,i)=>agreed(s.id,j.p,i)))return retry('家族の候補を確認','両季とも家族が認めた開始時刻を選ぼう。')
 if(!s.text['why'+s.id]?.trim())return pop('提案の根拠を入力しよう。'+closeBtn())
 j.first=j.p.slice();log('初案 '+brief(s.id,j.first));steps(2)
}
const decisions=['そのまま採用','一部を取り入れる','採用しない']
function encode(id,p){
 let a=[id,p[0]/10,...p.slice(1)].join('')
 return 'EQ'+a+'-'+String(+a%97).padStart(2,'0')
}
function validPlan(p){return Array.isArray(p)&&p.length===7&&p.every(Number.isInteger)&&[30,40,50].includes(p[0])&&[0,1,2,3].includes(p[5])&&[0,1].includes(p[6])&&[1,2,3,4].every(k=>p[k]>=0&&p[k]<=(k%2?10-duration(p):8))}
function receive(raw,sample=false){
 let a=raw.trim().toUpperCase().replace(/[\s-]/g,''),id=+a[2],p=[+a[3]*10,...a.slice(4,10).split('').map(Number)]
 if(!/^EQ\d{10}$/.test(a)||!validPlan(p)||encode(id,p).replace('-','')!==a){$('notice').textContent='コードを確認してください。';return}
 stopCamera()
 let j=current();j.src=id;j.peer=p;j.sample=sample
 log('同僚 '+encode(id,p)+' を検証 '+brief(s.id,p));render();$('result').scrollIntoView({block:'center'})
}
function example(){
 let id=(s.id+1)%10,p=offers(id).map(([k,d])=>[id===2?30:homes[id][9],k,d,k,d,1,1]).find(a=>{let v=verdict(id,a);return v.ok&&!v.wishes.length})
 receive(encode(id,p),true)
}
function meeting(){
 let j=current(),code=encode(s.id,j.first),qr=qrcode(0,'M');qr.addData(code);qr.make()
 return '<div class="cols"><section><h2>提案書を交換しよう</h2>同じ方法でも、家が変わるとどうなるかな？<div class="row">'+qr.createImgTag(6,24)+'<div><b class="big">'+code+'</b><br>共有は家庭番号と設定値のみ。<br>根拠は直接聞いてみよう。</div></div><label>相手のコード<input id="code" placeholder="EQ…" maxlength="24"></label>'+b('検証する','receive($("code").value)','gold')+' '+b('QRを読む','scan()')+' '+b('一人で学ぶ・同僚の見本','example()')+'<div id="notice" role="status"></div><video hidden playsinline muted id="cam" style="width:100%"></video><p>時刻は各家庭の開始からの分数、２台目はその家の機器に読み替えます。</p></section><section id="result">'+compare()+(j.peer?'<b>何が違った？ 配線、使う時間、家族の希望に注目しよう。</b>'+b('最終案を考える','steps(3)','gold block'):'相手の案を読み込もう。')+'</section></div>'
}
let stream
function stopCamera(){stream?.getTracks().forEach(t=>t.stop());stream=null}
window.addEventListener('pagehide',stopCamera)
async function scan(){
 let el=$('cam'),msg=$('notice')
 if(stream){stopCamera();el.hidden=true;return}
 try{
 let st=await navigator.mediaDevices.getUserMedia({video:{width:640},audio:false})
 if(!el.isConnected){st.getTracks().forEach(t=>t.stop());return}
 stream=st;el.hidden=false;el.srcObject=st;await el.play()
 let c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true})
 c.width=el.videoWidth;c.height=el.videoHeight
 msg.textContent='相手のQRを映そう。再度押すと停止。'
 function tick(){
 if(stream!==st)return
 g.drawImage(el,0,0);let r=jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height)
 if(r)receive(r.data)
 if(stream===st)setTimeout(tick,240)
 }
 tick()
 }catch{stopCamera();msg.textContent='カメラが使えません。文字コードで交換できます。'}
}
function finishJob(){
 let j=current(),v=verdict(s.id,j.p)
 if(!v.ok||v.wishes.length)return pop(conditions(s.id,j.p)+closeBtn())
 if(j.diff!==proof(j,s.id)[1])return pop('比較表の最終案から初案を引こう。増減の向きと単位も確かめよう。'+closeBtn())
 if(!s.text['final'+s.id]?.trim())return pop('根拠を残そう。'+closeBtn())
 if(j.choice===0&&String(j.p)!==String(j.peer))return pop('同僚案と最終案の設定を比較して、採用の選択を確かめよう。'+closeBtn())
 
 j.done=true;log('最終案 '+brief(s.id,j.p));steps(4);if(s.level===4)win()
}
function report(id){
 let j=s.jobs[id],v=verdict(id,j.p)
 return '<h2>'+pad(id+1)+' '+homes[id][0]+'</h2>'+wish(id)+investigationReport(id,j)+plans(id,j,true)+(Number.isFinite(j.diff)?'<p>数値で確認　'+metrics[proof(j,id)[0]]+'の差 '+j.diff+' '+units[proof(j,id)[0]]+'</p>':'')+'<div class="log hint">初案（'+priorities[j.pre]+'）\n'+brief(id,j.first)+'\n'+esc(s.text['why'+id])+'</div><div class="log">'+(j.sample?'同僚見本':'同僚')+'・'+homes[j.src][0]+' → 自分の担当先で検証\n'+brief(id,j.peer)+'\n'+decisions[j.choice]+'</div><div class="log hint">最終案（'+priorities[j.post]+'）\n'+brief(id,j.p)+'\n'+esc(s.text['final'+id])+'</div><p>１か月後の声「'+later(id,j)+'」</p>'
}
function roster(){
 pop('<h2>岳ノ町市　'+count()+' / 10 件完了</h2>'+(count()?'最初の依頼を達成！ ほかの家庭も選べます。':'最初の依頼を完了すると全家庭が開きます。')+homes.map((h,k)=>count()||k===s.id?b((s.jobs[k]?.done?'✓ ':'')+pad(k+1)+' '+h[0],'assign('+k+');go(5)','block'):'<div>🔒 '+h[0]+'</div>').join('')+closeBtn())
}
function readNow(){
 if(!window.speechSynthesis)return pop('端末の読み上げが利用できません。'+closeBtn())
 let syn=window.speechSynthesis
 if(syn.speaking){syn.cancel();return}
 let root=($('modal').open?$('modal'):$('app')).cloneNode(true)
 root.querySelectorAll('.hud,rt,select,.print,svg,.hide').forEach(n=>n.remove())
 let arr=root.textContent.replace(/(\d)\s*(kWh|Wh|A|V|W)/g,(_,n,u)=>n+({kWh:'キロワットアワー',Wh:'ワットアワー',A:'アンペア',V:'ボルト',W:'ワット'})[u]).match(/[\s\S]{1,100}/g)||[]
 arr.forEach(t=>{let u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.93;syn.speak(u)})
}
function ruby(){
 let dict={電力量:'でんりょくりょう',消費電力:'しょうひでんりょく',電力:'でんりょく',電流:'でんりゅう',電圧:'でんあつ',定格:'ていかく',分岐回路:'ぶんきかいろ',回路:'かいろ',分電盤:'ぶんでんばん',遮断器:'しゃだんき',漏電:'ろうでん',感電:'かんでん',契約:'けいやく',短絡:'たんらく',接触不良:'せっしょくふりょう',経年劣化:'けいねんれっか',根拠:'こんきょ',提案:'ていあん',調査:'ちょうさ',依頼:'いらい',検証:'けんしょう',超過:'ちょうか',配線:'はいせん',容量:'ようりょう',予算:'よさん',同僚:'どうりょう'}
 let re=new RegExp(Object.keys(dict).join('|'),'g'),w=document.createTreeWalker($('app'),NodeFilter.SHOW_TEXT),a=[]
 while(w.nextNode())if(!w.currentNode.parentElement.closest('svg,textarea,select,.hud,.pin,.tgrid,button'))a.push(w.currentNode)
 for(let t of a)if(t.data.search(re)>=0){let e=document.createElement('span');e.innerHTML=esc(t.data).replace(re,k=>'<ruby>'+k+'<rt>'+dict[k]+'</rt></ruby>');t.replaceWith(e)}
}
function bars(id,p,i){
 let m=calc(id,p,i),base=calc(id,initial(id),i),y=a=>125-2*a
 return '<svg role="img" aria-label="５分ごとの家全体の電流。灰色は変更前、青は提案、赤は契約超過" viewBox="0 0 600 152" style="width:100%;display:block;background:#f0f5f4;border-radius:12px">'+[0,20,40,60].map(a=>'<path d="M40 '+y(a)+'h550" stroke="#cedcde"/><text x="8" y="'+(y(a)+6)+'" font-size="13">'+a+'</text>').join('')+m.rows.map((r,k)=>'<g transform="translate('+(44+k*55)+',0)"><rect width="19" y="'+y(base.rows[k][3])+'" height="'+(2*base.rows[k][3])+'" fill="#a0b4bd"/><rect x="20" width="19" y="'+y(r[3])+'" height="'+2*r[3]+'" fill="'+(r[3]>p[0]?'#bc4422':'#007b83')+'"/><text x="19" text-anchor="middle" y="143" font-size="13">'+timeAt(id,k)+'</text></g>').join('')+'<path d="M40 '+y(p[0])+'h550" stroke="#883013" stroke-width="2" stroke-dasharray="5 4"/></svg><small>家全体（A）　左 灰＝変更前　右＝提案　破線＝契約 '+p[0]+' A</small>'
}
const evidence=[
['喫茶店','２つのプラグとタップの表示に注目','191216','たこ足配線で異常発熱（0:47）','800 W ＋ 1000 W','合計 1800 W','上限 1500 W を 300 W 超過'],
['古書店','本棚の裏で何がたまっている？','2022022401','トラッキングによる発火（0:33）','ほこりと湿気','小さな放電の繰り返し','炭化した部分が電気を通す'],
['家具店','家具が動くとコードに何が起こる？','1052','転倒したロッカーによる短絡','家具の重さ','被覆の損傷','短絡や感電のおそれ'],
['パン屋','焦げたのは全体？ 一か所？','2020122401','変形したプラグと接触不良（0:36）','合計は上限内','接触部分に異常','一部分だけでも発熱'],
['花屋','窓の結露と映像の洗浄液に共通する危険は？','2020122402','洗浄液がタップに浸入（0:31）','液体が器具の近くに','内部に入り込む可能性','感電・発火のおそれ'],
['食堂','一つだけ位置が違うレバー。調査記録を見よう。','','','回路の上限 20 A','行き 24 A ／ 戻り 24 A','差は 0 A、上限より 4 A 大きい'],
['クリーニング店','水たまりだけでは原因は決まらない。電流を比べよう。','','','行き 5.00 A','戻り 4.95 A','差 0.05 A ＝ 50 mA'],
['弁当店','金属の本体から出ている緑の線に注目。','','','機器の内部で絶縁が劣化','金属部分への漏電のおそれ','アースは大地への通り道'],
['雑貨店','収納中の束をこのまま通電したら？','015012902','束ねたコードの発火','電流が流れる','コードから熱が出る','束の内側に熱がこもる'],
['携帯ショップ','ケースの合わせ目に変化はある？','22033001','モバイルバッテリーの異常発生時の対処','外装の浮き','電池の膨らみの疑い','使用中止。離れて先輩技術者に知らせる'],
['時計店','古いタップの表面に注目。','','','長期間使った樹脂','表面にひび割れ','安全に使えるか専門家に相談'],
['修理店','切れている線と、つながっている線を探そう。','1511','半断線で発火（0:28）','細い導線が複数','一部だけ切れる','残った線に電流が集中']
]
cases[0]=['タップの発熱','映像では煙が出ました。店のタップは合計1500 Wまで。800 Wと1000 Wを同時に使ったときの判断は？',['１口ずつなら上限内','合計で300 W超える','合計で500 W超える'],1,'合計1800 W。タップ全体で上限を300 W超える。実際の事故の原因は映像だけで断定できない。']
cases[8]=['棚の下','店主は「束のまま使っても、合計が上限内なら平気」と言う。映像から何を伝える？',['束の内側に熱がこもり得る','束ねると消費電力が小さくなる','束の外側だけを見れば判断できる'],0,'束ねたまま使用すると熱が逃げにくい。使用を止めて先輩技術者に相談しよう。']
function clip(k){
 let [shop,cue,id,title,...frames]=evidence[k]
 return (id?'<a class="official" href="https://www.nite.go.jp/jiko/chuikanki/poster/kaden/'+id+'.html" target="_blank" rel="noopener noreferrer">▶ NITE映像　'+title+' ↗</a>':'')+'<button class="block" onclick="replay(this,'+k+')">▷ 教材アニメを再生'+(id?'（通信不要）':'')+'</button><div aria-live="polite"></div>'
}
function replay(btn,k){
 btn.nextElementSibling.innerHTML='<div class="motion">'+evidence[k].slice(4).map((x,i)=>'<div style="animation-delay:'+i*1.8+'s">'+(i+1)+'　'+x+'</div>').join('')+'</div>'
}
function clue(k){return '<div role="img" aria-label="'+evidence[k][1]+'" class="clue" style="background-position:'+((k%4)*100/3)+'% '+(50*Math.floor(k/4))+'%"></div>'}
function sceneCase(){let e=evidence[step];return '<div class="cols incident"><section class="paper"><h2>現場 '+pad(step+1)+'　'+e[0]+'</h2>'+clue(step)+'<b>'+e[1]+'</b>'+clip(step)+'<small>挿絵は相談場面のイメージ。事故の再現はしません。</small></section><section class="paper">'+ask(cases)+'</section></div>'}
function archive(){return evidence.map((e,k)=>'<details><summary>'+pad(k+1)+'　'+e[0]+' ｜ '+cases[k][0]+'</summary>'+clue(k)+e[1]+clip(k)+cases[k][4]+'</details>').join('')}
const metrics=['契約電流','夏の最大','冬の最大','夏の分岐最大¹','冬の分岐最大¹','夏の電力量','冬の電力量','夏の使用料','冬の使用料','月の基本料','年の基本料','購入費']
const units=['A','A','A','A','A','Wh','Wh','円','円','円','円','円']
function dataAt(id,p){
 let a=calc(id,p,0),z=calc(id,p,1)
 return [p[0],a.max,z.max,a.branch,z.branch,Math.round(a.wh),Math.round(z.wh),+(a.wh*.03).toFixed(1),+(z.wh*.03).toFixed(1),fee(p),fee(p)*12,buy(p)]
}
function matrix(columns,ref=0){
 let ds=columns.map(([n,id,p])=>dataAt(id,p))
 return '<div class="scrolltbl"><table class="cmp"><thead><tr><th>比較項目</th>'+columns.map(c=>'<th>'+c[0]+'</th>').join('')+'<th>差</th></tr></thead><tbody>'+metrics.map((label,k)=>{
 let delta=+(ds.at(-1)[k]-ds[ref][k]).toFixed(1)
 return '<tr><th>'+label+' ('+units[k]+')</th>'+ds.map((a,i)=>'<td class="'+(k>0&&k<=4&&a[k]>(k<3?a[0]:20)?'exceed':'')+'">'+a[k].toLocaleString('ja-JP')+'</td>').join('')+'<td class="'+(delta>0?'up':delta<0?'down':'')+'">'+(delta>0?'↑ +':delta<0?'↓ ':'')+delta.toLocaleString('ja-JP')+'</td></tr>'
 }).join('')+'</tbody></table></div><small>差 ＝ '+columns.at(-1)[0]+' − '+columns[ref][0]+'（表示値）。赤い背景は容量超過。¹ 対象２台の回路。電力量・使用料は各50分間、料金は教材用。</small>'
}
function plans(id,j,final){
 let cols=[['変更前',id,initial(id)]]
 if(j.first)cols.push(['初案',id,j.first])
 if(j.peer)cols.push(['同僚案',id,j.peer])
 cols.push([final?'最終案':'現在案',id,j.p])
 return matrix(cols,j.first?1:0)
}
function compare(){
 let j=current(),id=s.id
 if(!j.peer)return matrix([['変更前',id,initial(id)],['初案',id,j.first]])
 return '<h3>同じ案を別の家で試す</h3>'+homes[j.src][0]+' → '+homes[id][0]+matrix([['同僚宅',j.src,j.peer],['担当宅',id,j.peer]])+'<details><summary>同僚の設定と判定</summary><div class="log">'+brief(id,j.peer)+'</div></details><h3>担当宅で２案を比べる</h3>'+matrix([['初案',id,j.first],['同僚案',id,j.peer]])
}
function proof(j,id){
 let a=dataAt(id,j.first),z=dataAt(id,j.p),k=[1,2,5,6,10].find(k=>a[k]!==z[k])??2
 return [k,z[k]-a[k]]
}
function proofBox(id,j){
 let [k,d]=proof(j,id)
 return '<div class="recap">'+metrics[k]+'　初案 '+dataAt(id,j.first)[k]+units[k]+' → 最終案 '+dataAt(id,j.p)[k]+units[k]+'</div><label>数値で確認　'+metrics[k]+'の差は何'+units[k]+'？<br><small>最終案 − 初案。減った場合は負の数、同じなら 0。</small><input type="number" id="diff" value="'+(Number.isFinite(j.diff)?j.diff:'')+'" oninput="current().diff=this.value===\'\'?null:+this.value;save()"></label>'
}
function certificate(){
 return '<div class="hide"><label>賞状に載せる名前（ニックネーム可）<input maxlength="24" id="student" oninput="s.text.student=this.value;nameCard();save()"></label><small>名前は端末の記録・書き出したJSON・PDFに含まれます。提案コードには含まれません。</small></div>'+
 (s.level<6?'<p class="hint">認定試験を終えると、ここに賞状が届きます。</p>':'<article id="award"><div>◆　岳ノ町市電気安全社　◆</div><h2>技術者認定証</h2><strong id="who"></strong>　殿<p>あなたは電気の安全に関する研修を修め、<br>暮らしに合った使い方を数値に基づいて提案しました。<br>ここにその努力をたたえ、岳ノ町市の電気安全技術者に認定します。</p><small>エレクエ　学習達成証　｜　'+esc(s.text.date||'認定済み')+'　｜　家庭 '+count()+' 件　追加調査 '+stars()+' 件</small></article><div class="hide">'+b('賞状だけ印刷・PDF保存','printAward()','gold')+'</div>')+honors()
}
function nameCard(){if($('who'))$('who').textContent=s.text.student?.trim()||'技術者 '+pad(s.hero+1)}
function printAward(){document.body.classList.add('certonly');window.print()}
window.addEventListener('afterprint',()=>document.body.classList.remove('certonly'))
const events=['朝食会の保温器','来客用の照明','早朝の洗濯','会議用の機器','夕食の炊飯','加湿器の追加','親戚の集まり','留守番中の冷房強化','店先の照明','作品の乾燥']
function stars(){return events.filter((_,i)=>s.ex?.[i]?.ok).length}
function honors(){
 let rows=[[s.level>=4,'事故調査員'],[s.level>=6,'認定技術者'],[s.round.filter(Boolean).length===12,'一発合格'],[count()>=3,'暮らしの相談員'],[count()===10,'全地区担当'],[stars()>=1,'電力予報士'],[stars()>=5,'時間調整の達人'],[stars()===10,'岳ノ町マスター']]
 return '<h3>獲得称号　'+rows.filter(x=>x[0]).length+' / 8</h3><div class="badges">'+rows.map(([ok,t])=>'<span class="'+(ok?'earned':'')+'">'+(ok?'★ ':'◇ ')+t+'</span>').join('')+'</div>'+events.map((t,i)=>s.ex?.[i]?.ok?'<div>✓ '+t+'　最大 '+s.ex[i].peak+' A　'+timeAt(i,s.ex[i].bk)+'／'+timeAt(i,s.ex[i].bd)+'</div>':'').join('')
}
let exid=0
function challenge(i){
 if(s.level<6)return pop('技術者認定試験で解放されます。'+closeBtn())
 s.ex??={};exid=i;s.ex[i]??={k:2,d:2};go(11)
}
function task(i,k,d){
 let h=homes[i],season=i===7?0:1,add=2+i%5,start=i%6,r=calc(i,[50,k,d,k,d,1,1],season)
 let values=r.rows.map((a,t)=>a[3]+(t>=start&&t<start+3?add:0))
 return {peak:Math.max(...values),values,pass:!r.early&&!r.late&&r.branch<=20,branch:r.branch,add,start,season}
}
function target(i){
 let best=100
 for(let k=0;k<10;k++)for(let d=0;d<9;d++){let r=task(i,k,d);if(r.pass)best=Math.min(best,r.peak)}
 return best
}
function exPage(){
 let i=exid,h=homes[i],e=s.ex[i],r=task(i,e.k,e.d),times=Array.from({length:10},(_,j)=>timeAt(i,j)),m=target(i),cap=Math.max(30,Math.ceil(m/10)*10)
 return hud()+'<div class="wrap"><h1>特別依頼　｜　ピークを最小に　'+stars()+' / 10</h1><section class="paper"><div class="row">'+events.map((n,k)=>b((s.ex[k]?.ok?'✓ ':'')+pad(k+1),'challenge('+k+')',i===k?'active':'')).join('')+'</div><h2>'+h[0]+'　｜　'+events[i]+'</h2>'+seas[r.season]+'の別の日。家族が指定した時間帯内で、機器の予約案を試算する研修です。'+times[r.start]+' から15分間、独立した回路で '+r.add+' A 増えます。契約は '+cap+' A 固定。空室は消灯し、必要な分だけ沸かします。<p>'+wiring(i)+'お湯は '+timeAt(i,h[11]/5)+' まで、'+h[6]+'は '+timeAt(i,h[12]/5)+' 以降に開始。</p><div class="hint">家族が許可した時間と回路の条件を守って、家全体の最大電流を最小にしよう。'+(e.ok?'　★ 達成！ 最小 '+m+' A':'')+'</div><div class="scrolltbl"><table class="cmp"><tr><th>開始時刻</th>'+times.map(t=>'<th>'+t+'</th>').join('')+'</tr>'+['他の機器（追加分込み）','ケトル',''+h[6]].map((n,j)=>'<tr><th>'+n+' (A)</th>'+r.values.map((v,t)=>'<td>'+[v-(t===e.k?12:0)-(t>=e.d&&t<e.d+2?h[7]:0),t===e.k?12:0,t>=e.d&&t<e.d+2?h[7]:0][j]+'</td>').join('')+'</tr>').join('')+'</table></div><div class="row"><label>ケトル 5分 '+optionList(times,e.k,'changeEX(0,+this.value)')+'</label><label>'+h[6]+' 10分 '+optionList(times.slice(0,9),e.d,'changeEX(1,+this.value)')+'</label></div><label>予測した最大電流（A）<input id="forecast" type="number"></label>'+b('試運転する','runEX()','gold')+' '+b('手帳で称号を見る','go(9)')+'<div id="response"></div></section></div>'
}
function changeEX(k,x){let e=s.ex[exid];e[k?'d':'k']=x;render()}
function runEX(){
 let i=exid,e=s.ex[i],r=task(i,e.k,e.d),m=target(i),x=$('forecast').value
 if(!x)return $('response').textContent='最も大きい合計電流を予測しよう。'
 let pass=r.pass&&+x===r.peak&&r.peak===m
 if(pass)Object.assign(e,{ok:true,peak:m,bk:e.k,bd:e.d})
 let desc=events[i]+'　'+timeAt(i,e.k)+'／'+timeAt(i,e.d)+'　予測 '+Number(x)+' A → 計算結果 '+r.peak+' A'
 s.log.push('特別依頼 '+desc);save();render()
 $('response').innerHTML='<div class="hint">'+desc+'<br>各時刻の合計（A）　'+r.values.join(' ／ ')+'<br>'+(pass?'★ 最小値を達成！':!r.pass?'開始時刻・完了時刻と分岐の上限を確認しよう。':+x!==r.peak?'同じ時刻の３行を足して、最も大きい値を探そう。':'あと '+(r.peak-m)+' A 下げられる。どこに空きがある？')+'</div>'
}

let mic=null, targetBox=null
function haltVoice(){
 const r=mic;mic=null
 if(r){r.onresult=r.onend=r.onerror=null;try{r.abort()}catch{}}
}
$('modal').addEventListener('close',()=>{if(!$('modal').open){haltVoice();if($('draftV'))$('modal').replaceChildren()}})
window.addEventListener('pagehide',haltVoice)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mic)voiceEnd('画面を離れたので停止しました。')})
function speechButtons(){
 document.querySelectorAll('#app textarea').forEach((t,i)=>{
 t.id='note'+i
 let el=document.createElement('button');el.className='dict hide';el.textContent='🎙 音声入力';el.onclick=()=>voice(t);t.parentNode.nextElementSibling.after(el)
 })
}
function voice(t){
 targetBox=t;window.speechSynthesis?.cancel()
 pop('<h2>音声で下書き</h2><b id="promptV"></b><p>ブラウザの音声認識を使います。音声が外部に送られる場合があります。名前などは話さないでください。教材に録音は残りません。</p><div class="row">'+b('マイクを開始','listen()','gold')+b('停止','mic?.stop()')+'</div><p id="listening" role="status"></p><div id="partial"></div><textarea id="draftV" aria-label="認識した文" placeholder="ここで直してから追記できます"></textarea><p>元の文章は残ります。数字・単位を確認しよう。</p>'+b('確認して追記','insertVoice()','gold')+closeBtn()+'<p><small>使えない場合は下書き欄に文字を入力できます。Chromebook の音声入力が有効なら、入力欄で検索キー＋Dも使えます。</small></p>')
 $('promptV').textContent=t.parentNode.innerText
 $('listening').textContent=window.SpeechRecognition||window.webkitSpeechRecognition?'開始を押して、短く区切って話そう。':'このブラウザでは直接認識できません。端末の音声入力を利用してください。'
}
function voiceEnd(msg){haltVoice();if($('listening')){$('listening').textContent=msg;$('partial').textContent='';$('draftV').readOnly=false}}
function listen(){
 if(mic)return
 try{
 const R=window.SpeechRecognition||window.webkitSpeechRecognition
 let r=mic=new R();r.lang='ja-JP';r.continuous=false;r.interimResults=true
 $('draftV').readOnly=true;$('listening').textContent='マイクを準備中…'
 r.onstart=()=>{if(mic===r)$('listening').textContent='● 聞き取り中　話し終えたら少し待ってね'}
 r.onresult=e=>{if(r!==mic)return;let tmp=''
 for(let i=e.resultIndex;i<e.results.length;i++){let a=e.results[i];if(a.isFinal)$('draftV').value+=a[0].transcript;else tmp+=a[0].transcript}
 $('partial').textContent=tmp}
 r.onend=()=>voiceEnd('停止しました。追加で話すか、下書きを直してください。')
 r.onerror=e=>voiceEnd(({'not-allowed':'マイクが許可されていません。','no-speech':'声を聞き取れませんでした。',network:'認識サービスに接続できません。','audio-capture':'マイクを確認してください。'})[e.error]||'認識できません。端末の音声入力も使えます。')
 r.start()
 }catch{voiceEnd('認識を開始できません。端末の音声入力を使ってください。')}
}
function insertVoice(){
 let t=targetBox,d=$('draftV').value.trim()
 if(mic||!d){$('listening').textContent='停止後、下書きに文があるか確認してください。';return}
 let value=(t.value?t.value+'\n':'')+d
 if(value.length>t.maxLength){$('listening').textContent='文字数が多いため、下書きを短くしてください。';return}
 t.value=value;t.dispatchEvent(new Event('input',{bubbles:true}));$('modal').close();t.focus()
}
const types=['記録で確認した事実','聞き取った話','自分の仮説','依頼人の願い','まだ不明']
const cards=['店主は「昨日も消えた」と話した','店主の希望は「朝食を待たせずに出したい」','測定表には最大 22 A とある','どの回路が切れたかは未確認','同時使用が原因かもしれない']
function classify(){
 return '<section class="paper"><h2>ミナの調査メモ　｜　確かめたことはどれ？</h2><details><summary>分類の例を見る</summary>「昨日暑かったと聞いた」は聞き取った話。「暑さのせいかも」は自分の仮説。「涼しくしたい」は願い。何を伝える文かで分けよう。</details><div class="cols"><section>'+cards.map((c,i)=>'<label id="card'+i+'" draggable="true" ondragstart="event.dataTransfer.setData(\'text/plain\',\''+i+'\')">'+c+optionList(['選択する',...types],s.sorts?.[i]||0,'sortIt('+i+',+this.value)')+'</label>').join('')+'</section><section>'+types.map((t,i)=>'<div class="hint" ondragover="event.preventDefault()" ondrop="event.preventDefault();sortIt(+event.dataTransfer.getData(\'text/plain\'),'+(i+1)+')">'+t+'<br><small>'+cards.filter((c,k)=>s.sorts?.[k]===i+1).join('、')+'</small></div>').join('')+'</section></div>'+b('整理を確認','sortDone()','gold')+'</section>'
}
function sortIt(i,k){if(!cards[i])return;(s.sorts??=[])[i]=k;render()}
function sortDone(){
 let i=[2,4,1,5,3].findIndex((a,k)=>s.sorts?.[k]!==a)
 if(i>=0){$('card'+i).querySelector('select').focus();return retry(''+(i+1)+' 枚目「'+cards[i]+'」をもう一度',['誰が話した情報かな？','実現したい生活はどれ？','表に書かれた数値だよ。','調査を続けないと分からないね。','まだ確かめていない予想だね。'][i])}
 s.sorted=true;win()
}
const scenes=['同じ回路で２台を使う','契約だけを40 Aに変更','隣の差し口に移動','回路を分け、別室で暖房も使う','電流の行きと戻りが違う']
const outcomes=['新たな遮断はない','回路①だけが切れる','回路②だけが切れる','契約容量の超過で全体が遮断','漏電の疑いで全体が遮断']
function boardInit(n){
 s.board={guided:true,n,on:[1,1,1,1,1],devices:[1,1,+(n===3)],amps:n===1?40:30,pred:-1}
 s.rooms[0]=n===3?[2,1]:n===2?[1,0]:[0,1]
}
function boardData(){
 let z=s.board,{a}=setup(),m=[0,0,z.devices[2]*10]
 a.forEach((x,i)=>m[+(x===2)]+=z.devices[i]*(i?10:12))
 let load=m.map((v,i)=>z.on[0]&&z.on[1]&&z.on[i+2]?v:0),sum=load.reduce((v,w)=>v+w,0)
 let outcome=z.n===4?4:load[0]>20?1:load[1]>20?2:sum>z.amps?3:0
 return {load,sum,outcome}
}
function boardChange(kind,k){
 let z=s.board
 if(z.n===4||z.result!=null)return
 if(kind===0)z.on[k]^=1
 if(kind===1)z.devices[k]^=1
 if(kind===2)z.amps=k
 z.pred=-1;render()
}
function trial(){
 let z=s.board,r=boardData()
 if(z.pred<0)return retry('先に予想しよう','遮断される範囲に注目しよう。')
 z.result=r.outcome
 log((scenes[z.n]||'自由実験')+'　'+setup().a.map(k=>'ABC'[k]).join('・')+'　'+r.load.join(' / ')+' A　契約'+z.amps+' A　予想 '+outcomes[z.pred]+' → '+outcomes[r.outcome])
 if(z.pred!==z.result)s.missed=true
 render()
}
function boardNext(){
 let z=s.board
 if(z.openLab)return returnLab();if(z.n===5)return
 ;(s.observed??=[])[z.n]=true
 if(z.n===4){boardInit(5);chosen=0;show=true}else boardInit(z.n+1)
 render();window.scrollTo(0,0)
}
function panel(){if(s.board?.n===5)return '';
 if(!s.board)boardInit(0)
 let z=s.board,{sum,load}=boardData(),res=z.result,free=z.n===5,locked=res!=null||z.n===4
 let switches=['契約 '+z.amps+' A','漏電検出','① A・B','② C','③ 別室'].map((t,i)=>{
 let trip=[3,4,1,2,99][i]===res,on=z.on[i]&&!trip
 return '<button '+(locked?'disabled':'')+' class="breaker '+(trip?'trip':on?'live':'')+'" onclick="boardChange(0,'+i+')">'+t+'<i></i>'+(trip?'遮断':on?'入':'切')+'</button>'}).join('')
 return '<div class="board"><strong>'+(free?'自由実験　２台を同時に使える配置へ':(z.n+1)+' / 5　'+scenes[z.n])+'</strong><div class="switches">'+switches+'</div>家全体の合計 ／ 契約上限　'+sum+' / '+z.amps+' A<br>'+load.map((a,i)=>'①②③'[i]+' '+a+' / 20 A').join('　')+'<p>'+(z.n===4?ampDiagram()+'故障記録の再生専用。行きと戻りに差があり、漏電遮断器の作動条件を満たした想定。':'家全体と各回路には別々の上限があるよ。A・Bは①、Cは②。大きい方の上限だけで判断していいかな？')+'</p>'+
 (!locked?'<div class="row">'+['ケトル 12 A','トースター 10 A','暖房 10 A'].map((t,i)=>b(t+' '+(z.devices[i]?'入':'切'),'boardChange(1,'+i+')',z.devices[i]?'active':'')).join('')+b('契約を'+(70-z.amps)+' Aで試す','boardChange(2,'+(70-z.amps)+')')+'</div>':'')+
 (res==null?'<label>このまま使うと、どこが切れる？'+optionList(['予想を選ぶ',...outcomes],z.pred+1,'s.board.pred=+this.value-1;save();boardTip()')+'</label>'+b('仮想試験を実行','trial()','gold'):'<div class="outcome">'+judge(z)+'<br><b>結果　'+outcomes[res]+'</b><br>'+['選んだ負荷は各上限内。切った回路には通電しません。','①の合計は '+load[0]+' A。契約変更でも分岐は20 Aまで。②③は影響を受けません。','②の負荷が上限を超えました。','各回路は範囲内でも合計 '+sum+' A。家全体の容量を超えました。','電流の差を検出。実物は触らず、離れて先輩技術者に知らせ、専門家に相談します。'][res]+'</div>'+
 (!free?b(z.openLab?'比較実験に戻る':z.n===4?'調査完了｜家族への提案へ':'次の実験へ｜'+scenes[z.n+1],'boardNext()','gold'):res===0&&z.on.every(Boolean)&&z.devices[0]&&z.devices[1]?b('この計画を報告する','explainBoard()','gold'):'２台と全回路を入れた状態で容量内にしよう。'))+' '+b('この実験を初期化','resetBoard('+z.n+');render()')+'<small class="block">教材の簡略モデル。分岐→契約の順に判定。実物の作動時間や順序とは異なります。実際の分電盤には触れません。</small></div>'
}
function explainBoard(){
 pop('<h2>なぜ２台を同時に使えた？</h2>'+['差し口を離すと消費電力が下がった','別の分岐回路に負荷を分けた','契約を変えると各分岐の上限も上がった'].map((t,i)=>b(t,'reasonBoard('+i+')','block')).join('')+closeBtn())
}
function reasonBoard(i){
 log('分電盤の説明 '+(i===1?'○':'再検討'))
 if(i!==1)return retry('配置は成功！ 仕組みを再確認','２台の合計は22 Aのまま。配線を表示して、①②の数値を比べよう。')
 s.boardOK=true;if(s.level===1&&!s.midpoint){$('modal').close();s.midpoint=true;render();return}win()
}
const clients=[
 ['契約を上げてもらえますか？','ケトルとドライヤーは別々に使っているつもりです。','娘「私が髪を乾かす間に、父がお湯を沸かしていました」','水筒用の湯を早めに用意するのはできます。','炊飯器'],
 ['暖房を止めるしかないですか？','冬だけ台所の電気が切れる気がします。','家族「夏にもパンを焼きながらお湯を沸かすと切れました」','暖房は変えず、トーストを先にするのもいいです。','保温器'],
 ['もっと節電したいです。','料金は使った量だけで決まりますよね？','本人「明細を見ると使わない月にも基本料が出ていますね」','固定費が下がるならお湯を先に用意できます。','炊飯器'],
 ['仕事中の停電が心配です。','会議中はパソコンしか使いません。','同居人「その裏で私はレンジで朝食を温めています」','会議前にお茶ができれば、先に沸かして構いません。','プリンター'],
 ['夕食を早く用意したいです。','私が帰る前は、誰も家電を使っていないと思います。','兄「僕が先に帰ってお湯を沸かしたよ。レンジを使い始めたときも、まだ沸かしていたよ」','レンジは帰宅後。お湯は兄に頼めます。','炊飯器'],
 ['毎月の負担を減らしたいです。','お湯は大切なので無理に減らせません。','家族「余分な分も毎回沸かしていました。必要な量は確保したいです」','お湯を先に用意して、パンを後にするのは可能です。','加湿器'],
 ['契約を増やした方がよいですか？','父「固定費を増やしたくありません」','祖母「暖かさを守りたい」 母「食事を遅くしたくない」 中学生「お湯は先に用意できるよ」','みんなで相談しました。朝食前にお湯だけ先にできます。','炊飯器'],
 ['留守中も使用量が多いのは無駄ですか？','留守の間、家電はほぼ使っていないと思います。','家族「犬のために冷房をつけています。これは止められません」','冷房は維持して、身支度と湯沸かしの順番なら選べます。','除湿機'],
 ['コンセントを増やしてほしいです。','差し口は二つあるのに台所だけ止まります。','家族「隣の差し口も同じ回路だと図面で初めて知りました」','今の設備のまま、お湯を先に用意する案も考えられます。','保温器'],
 ['工房でもお茶と軽食を楽しみたいです。','作業を休んでいる時間は機械も休んでいます。','本人「そういえば自動乾燥が続いています」','お茶を先にするか、パンを先にするか、どちらも試せます。','乾燥機']
]
const caps=[5000,6000,0,8000,5500,4000,6500,7500,0,5000]
const volume=p=>p[5]%2,low=p=>p[5]>=2,duration=p=>(2-volume(p))*(low(p)?2:1),buy=p=>low(p)?5000:0
function offers(id){
 let h=homes[id],a=Math.max(2,h[12]/5)
 return [[2,a],[0,a],[Math.min(4,h[11]/5-2),Math.max(h[12]/5,1)],[1,Math.max(a,3)],[3,4]].filter(([k,d],i,ar)=>(k+2)*5<=h[11]&&ar.findIndex(t=>String(t)===String([k,d]))===i)
}
function agreed(id,p,i){return offers(id).some(([k,d])=>p[1+2*i]===k&&p[2+2*i]===d)}
function facts(id){
 let h=homes[id],c=clients[id],a=initial(id),r=seas.map((n,i)=>calc(id,a,i)),t=timeAt(id,h[13])
 return [['聞き取り',c[1]],['記録',seas.map((n,i)=>n+'の最大 '+r[i].max+' A（'+timeAt(id,r[i].rows.findIndex(x=>x[3]===r[i].max))+'）').join('・')],
 ['配線図',h[6]+'とケトルは'+(h[8]?'同じ回路':'別の回路')+'。分岐上限20 A。'],['定格','ケトル1200 W・'+h[6]+' '+h[7]*100+' W。'+c[4]+'は '+t+' から10分間400 W。'],
 ['契約',h[9]+' A・月額基本料 '+fee(a)+' 円'],['再確認',c[2]],['願い',h[1]+' '+c[3]],['費用','初期費用 '+caps[id]+' 円、基本料の増額は年 '+h[10]+' 円まで。'],['調査記録','家全体と各回路の両方を比べた。'],['季節比較',seas.map((v,i)=>v+'の最大 '+r[i].max+' A').join('・')+'。５分平均より短い変化は未確認。']]
}
function journal(j){return j.notes??={seen:[],fav:[],tab:0,scale:0,season:1}}
function mark(k){let n=journal(current());if(!n.seen.includes(k)){n.seen.push(k);log(facts(s.id)[k].join('　'))}}
function visit(tab,k=-1){
 let n=journal(current());n.tab=tab;if(k>=0)mark(k);render();document.querySelector('.familyGoal')?.scrollIntoView({block:'start'})
}
function fav(k){let n=journal(current());n.fav=n.fav.includes(k)?n.fav.filter(x=>x!==k):[...n.fav,k];save();render();document.querySelector('.investGuide')?.scrollIntoView({block:'start'})}
function notesList(id,j,print=false,subset=null){
 let n=journal(j),f=facts(id)
 return (subset||n.seen).map(k=>'<div id="fact'+id+'-'+k+'" class="fact '+(n.fav.includes(k)?'picked':'')+'">'+(print?(n.fav.includes(k)?'★ ':''):b(n.fav.includes(k)?'★ 選択済み':'☆ 根拠にする','fav('+k+')',n.fav.includes(k)?'active':''))+' <b>'+f[k][0]+'</b>　'+(k===8&&n.panelNote?esc(n.panelNote):k===1?(n.peakNote?esc(n.peakNote):'５分ごとの記録を開いた。最大値を調べよう。'):f[k][1])+'</div>').join('')||'調査すると情報が追加されます。'
}
function changeScale(scale,i){
 let n=journal(current());n.scale=scale;n.season=i
 if(scale===3){mark(1);n.viewed??=[];if(!n.viewed.includes(i))n.viewed.push(i);if(n.viewed.length===2)mark(9)}
 render()
}
function recordView(id,n){
 let i=n.season,k=n.scale,h=homes[id],p=initial(id),r=calc(id,p,i),vals=r.rows.map(t=>t[3]).concat([h[3]+h[i+4],h[3]+h[i+4]])
 let avg=arr=>arr.reduce((a,b)=>a+b,0)/arr.length,day=Array.from({length:24},(_,t)=>t===h[2]?avg(vals):h[3]+(t<5?0:h[i+4])+(t>=17&&t<=20?3:0))
 let total=day.reduce((a,x)=>a+x/10,0)
 let data=[Array.from({length:30},(_,t)=>[t+1+'日',total+((t%5)-2)*.3]),day.map((a,t)=>[t+'時',a]),[[h[2]+'時台',avg(vals)]],vals.map((v,t)=>[timeAt(id,t),v])][k]
 let unit=k?' A':' kWh',max=Math.max(...data.map(x=>x[1]),k?h[9]:0)
 return '<div class="recap"><b>調べること</b>　'+(k===3?'電流が最大になる時間はいつ？　その時間に何が重なったか、家族に聞こう。':'１時間の平均だけで、短い時間の使いすぎが分かるかな？')+'</div><h3>使用記録　｜　'+(k===0?'日ごとの電力量':'平均電流')+'</h3><div class="row">'+seas.map((t,x)=>b(t,'changeScale('+k+','+x+')',i===x?'active':'')).join('')+['１か月','15日の１日',h[2]+'時台','５分ごと'].map((t,x)=>b(t,'changeScale('+x+','+i+')',x===k?'active':'')).join('')+'</div><small>架空の代表月。15日の記録を拡大。相談で再現するのは最初の50分間。平均値から瞬間の変化は断定できない。</small><div class="trace">'+data.map(([t,a])=>'<div><b>'+t+'</b><i style="width:'+a/max*100+'%;background:'+(k&&a>h[9]?'#c3461c':'#00797c')+'"></i><strong>'+Number(a.toFixed(2))+unit+'</strong></div>').join('')+'</div>'+(k===3?traceCheck(n):'時間の重なりを確かめるには、どの間隔がよい？')
}
const apps=['聞き取り','使用記録','配線図','家電調査','契約書','仮想分電盤','調査ノート']
function investigation(id,j){
 let n=journal(j),h=homes[id],c=clients[id],f=facts(id),seen=k=>n.seen.includes(k),a=n.tab
 let menu='<div class="apps">'+apps.map((t,i)=>b(t,'visit('+i+','+[-1,-1,2,3,4,-1,-1][i]+')',a===i?'active':'')).join('')+'</div>'
 let ask=(k,title,ready=true,tip='')=>ready?b((seen(k)?'✓ ':'')+title,'visit(0,'+k+')',seen(k)?'block heard':'block')+(seen(k)?'<p class="bubble">'+f[k][1]+'</p>':''):'<p class="locked">🔒 '+tip+'</p>'
 let body=''
 if(a===0)body=(n.peakNote?'<div class="recap">調べた記録　'+esc(n.peakNote)+'</div>':'')+ask(0,interview[id][0])+(seen(5)?'<h3>記録を見て、もう一度聞いたこと</h3>':'')+ask(5,interview[id][1],!!n.peakNote,'５分ごとの記録から聞き直せることを探そう。')+ask(6,'大事にしたいこと、試してもいい使い方は？',seen(0)&&seen(5),'最初の聞き取りと記録の再確認で解放')+ask(7,'初期費用と、年間の基本料の増額はどこまで？',seen(4)||seen(0),'まずは状況や契約を確認しよう。')
 if(a===1)body=recordView(id,n)
 if(a===2)body='<h3>分電盤からたどろう</h3><div class="diagram">契約側<br>├ ①　ケトル'+(h[8]?' ＋ '+h[6]:'')+'<br>├ ②　'+(h[8]?'対象機器なし':h[6])+'<br>└ その他　冷暖房・照明など（複数回路）</div>'+wiring(id)
 if(a===3)body='<h3>銘板と運転記録</h3>'+f[3][1]+'<p>冷暖房　夏 '+h[4]*100+' W ／ 冬 '+h[5]*100+' W<br>常時 '+h[3]*100+' W（空室灯100 W込み）</p>'+knowledge()
 if(a===4)body='<h3>契約明細</h3>'+f[4][1]+'<p>教材単価　基本料 45円/A・月、使用料 30円/kWh。契約変更は分岐回路の上限に影響しません。</p>'+b('増額できるか聞く','visit(0,7)')
 if(a===5)body=homeTest(id,n)
 if(a===6)body=notepad(id,j)
 return menu+'<div class="work"><section>'+body+'</section><aside>'+checklist(id,j)+'</aside></div>'
}
function knowledge(){return '<details><summary>研修で学んだことを使う</summary>100 V・力率１の教材モデル。1200 W ÷ 100 V ＝ 12 A。同じ回路なら同時に流れる電流を足す。電力量は W × 時間。1200 W を５分と600 W を10分では、どちらも100 Wh。ピークが小さくなっても節電とは限らない。</details>'}
function homeTest(id,n){
 let h=homes[id],p=initial(id),i=n.season
 p[0]=n.testA||h[9]
 let r=calc(id,p,i)
 return '<h3>今の使い方で契約だけ変えたら？</h3><div class="row">'+seas.map((t,k)=>b(t,'changeScale(0,'+k+')',k===i?'active':'')).join('')+[30,40,50].map(x=>b(x+' A','journal(current()).testA='+x+';render()',x===p[0]?'active':'')).join('')+'</div>'+bars(id,p,i)+limit('家全体',r.max,p[0],'A')+limit('対象の分岐',r.branch,20,'A')+'<h3>上限と比べて、正しい診断は？</h3>'+['どちらも容量内','家全体のみ超過','分岐のみ超過','両方が超過'].map((t,k)=>b(t,'logPanel('+k+')')).join('')+(n.panelNote?'<p>'+esc(n.panelNote)+'</p>':'')+knowledge()
}
const guesses=['契約電流が足りない','同じ分岐への集中','漏電','今の情報では決められない']
function notepad(id,j){
 let n=journal(j)
 return '<h3>調査ノート　｜　２つの根拠を使おう</h3>'+chosenFacts(id,j)+field('gap'+id,'① 問題　家族の話と記録を比べると、何が困る？')+field('task'+id,'② 課題　どんな願いを、どの条件を守って実現する？')+'<details><summary>さらに書く（任意）</summary>'+field('goal'+id,'実現したい暮らし')+field('hyp'+id,'自分の仮説と根拠')+field('unknown'+id,'まだ分からないこと・次に調べたいこと')+'</details><label>自分が最初に重視すること'+optionList(priorities,j.pre,'current().pre=+this.value;save()')+'</label>'+b('調査結果を確認して提案へ','checkNotes()','gold')
}
function checkNotes(){
 let id=s.id,n=journal(current()),todo=facts(id).filter((_,k)=>!n.seen.includes(k)).map(t=>t[0])
 if(nextInquiry(n))return current().fullResearch?doInquiry():walkTo(0);if(!n.peakNote)return retry('使用記録で確かめよう','５分ごとの記録の最大値を読み取って、依頼人に聞き直そう。')
 if(todo.length)return retry('まだ確かめたい情報','未確認　'+todo.join('・')+'。記録は夏冬の５分間隔を確認し、仮想分電盤では結果を記録しよう。')
 if(n.fav.length<2||!n.fav.some(x=>[0,5,6,7].includes(x))||!n.fav.some(x=>[1,2,3,4,8,9].includes(x)))return retry('根拠を選ぼう','聞き取った情報と、数値や図で確かめた情報の両方に★を付けよう。')
 if(['gap','task'].some(k=>!s.text[k+id]?.trim()))return retry('ノートを確認','①問題と②課題の２つに、短く考えを残そう。')
 steps(current().back||1)
}
function limit(t,val,cap,u,when=''){
 let d=val-cap,fmt=x=>x.toLocaleString('ja-JP')+' '+u
 return '<div class="limit '+(d>0?'bad':'')+'"><strong>'+(d>0?'！':'✓ ')+t+'</strong><span>'+fmt(val)+' ／ '+fmt(cap)+'</span><b>'+(d>0?fmt(d)+' 超過':d===0?'上限ちょうど':'余裕 '+fmt(-d))+'</b>'+(d>0?'<small>'+when+'</small>':'')+'</div>'
}
function cafeCheck(){
 let [p,x,y]=amount(),[a,b1,c]=s.cafe
 return '<h2>注文と予算の確認</h2>'+limit('購入費',p,10000,'円','必要な機器と台数を見直そう。')+limit('開店前',x,2000,'W','照明300 Wも合計に含む。')+limit('開店時',y,2000,'W','同じ時間帯の機器を調べよう。')+'<p>'+(!b1?'！ トーストの機器が未選択。':'✓ トースト　')+(!(a||c)?'！ 飲み物の機器が未選択。':'✓ 飲み物')+'</p>'
}
function conditions(id,p){
 let h=homes[id],v=verdict(id,p),cost=v.cost
 return '<h3>条件チェック　｜　現在値 ／ 上限</h3>'+limit('機器購入',buy(p),caps[id],'円','初期費用の予算超過')+limit('年の基本料増額',Math.max(0,cost),h[10],'円','予算超過。月の差 '+cost/12+' 円 × 12。')+(cost<0?'年 '+(-cost)+' 円の削減。':'')+seas.map((t,i)=>{
 let r=calc(id,p,i),at=k=>timeAt(id,r.rows.findIndex(row=>row[k]===(k===3?r.max:r.branch)))
 return limit(t+'・全体',r.max,p[0],'A',at(3)+' 家全体の同時使用を確認。')+limit(t+'・分岐',r.branch,20,'A',at(4)+' 同じ分岐の２台が重なっています。契約変更では変わりません。')
 }).join('')+'<div class="'+(v.wishes.length?'warn':'hint')+'">'+(v.wishes.join('<br>')||'✓ 家族が認めた候補・希望時間に一致')+'</div>'
}
function setPair(k){
 let j=current(),id=s.id,u=1+2*j.i
 j.p.splice(u,2,...offers(id)[k]);j.diff=null;log('家族案 '+brief(id,j.p));render()
}
function controls(id,j){
 let p=j.p,i=j.i,h=homes[id],u=i*2+1
 return '<h3 id="editZone">'+seas[i]+'　家族からの候補</h3><p>「'+clients[id][3]+'」</p>開始時刻　ケトル ／ '+h[6]+'<div class="row">'+offers(id).map(([k,d],n)=>b(timeAt(id,k)+' ／ '+timeAt(id,d),'setPair('+n+')',k===p[u]&&d===p[u+1]?'active':'')).join('')+'</div><small>担当者は候補を比較します。暮らし方を決めるのは家族です。</small><h3>両季共通の提案</h3><div class="row">'+[30,40,50].map(x=>b(x+' A','edit(0,'+x+')',x===p[0]?'active':'')).join('')+b('必要な分だけ沸かす','edit(5,'+(p[5]^1)+')',volume(p)?'active':'')+b('空室の照明を消す','edit(6,'+(1-p[6])+')',p[6]?'active':'')+b('600 W型に交換・5,000円','edit(5,'+(p[5]^2)+')',low(p)?'active':'')+'</div><p>ケトル '+(low(p)?600:1200)+' W × '+duration(p)*5+'分 ／ '+h[6]+' 10分。低電力型は同量で時間２倍のモデル。</p>'+knowledge()
}
function feedback(id,p){
 let v=verdict(id,p),h=homes[id]
 return v.bad.length?'見直したい条件　'+v.bad.join('、'):v.wishes.length?v.wishes.join('。'):low(p)?'電流は小さくなりました。沸かす時間と購入費も確認します。':v.cost>0?'生活時間は守れますね。月々の追加 '+v.cost/12+' 円をどう考えたらいいですか？':p.slice(1,5).some(t=>t!==2)?'この順番なら試せそうです。忙しい日にも続けられるか気になります。':'今のリズムで続けられそうです。'
}
function holdPlan(){
 let j=current();j.saved??=[];if(j.saved.some(p=>String(p)===String(j.p)))return retry('この案は保存済み','開始時刻や契約など、条件を１つ変えてから相談しよう。')
 if(!j.saved.some(p=>String(p)===String(j.p))){if(j.saved.length===3)return retry('３案を保存済み','不要な案を外してから記録しよう。');j.saved.push(j.p.slice());log('相談 '+brief(s.id,j.p)+'　'+feedback(s.id,j.p))}
 render()
}
function alternatives(id,j){
 let a=j.saved||[]
 return '<section class="variants"><h3>依頼人に相談　'+a.length+' 案保存（２案で次へ・最大３案）</h3>'+b('この案を相談・保存','holdPlan()')+' '+b('調査に戻る','journal(current()).tab=6;current().back=current().phase;steps(0)')+(a.length?matrix(a.map((p,k)=>['案'+(k+1),id,p]))+a.map((p,k)=>'<div class="bubble">案'+(k+1)+'「'+feedback(id,p)+'」 '+b('この案を反映','usePlan('+k+');planJump(0)')+b('外す','current().saved.splice('+k+',1);render()')+'</div>').join(''):'<p>費用や使い勝手が違う２案を相談しよう。最大３案まで比較できます。</p>')+'</section>'
}
function usePlan(k){
 let j=current();j.p=(k===-1?initial(s.id):k===-2?j.peer:k===-3?j.first:j.saved[k]).slice();j.diff=null;log('比較用に適用 '+brief(s.id,j.p));render()
}
function intro(id,j){
 let n=journal(j)
 return '<div class="cols"><div class="town"><b>岳ノ町市　依頼 '+pad(id+1)+'</b></div><section><h2>'+homes[id][0]+'</h2><div class="bubble">「'+clients[id][0]+'」</div>この話だけで、対策を決められる？　まずは今の予想を１つ選ぼう。'+guesses.map((t,k)=>b(t,'guess('+k+')','block')).join('')+'</section></div>'
}
function guess(k){
 let n=journal(current());n.guess=k;log('第一印象 '+guesses[k]);render()
 pop('<h2>'+(k===3?'何を調べたら分かる？':'まずは予想として残そう')+'</h2>依頼だけでは断定できないよ。話と記録を照らし合わせて、説明できることを増やそう。'+closeBtn())
}
function investigationReport(id,j){
 let n=journal(j)
 return '<details open><summary>調査から課題へ</summary>第一印象　'+esc(guesses[n.guess]||'未記録')+notesList(id,j,true)+['goal','gap','hyp','unknown','task'].map((k,i)=>'<p><b>'+['願い','問題','仮説と根拠','未確認','課題'][i]+'</b>　'+esc(s.text[k+id])+'</p>').join('')+(j.saved?.length?matrix(j.saved.map((p,k)=>['案'+(k+1),id,p])):'')+'</details>'+(j.history||[]).map(x=>'<div class="log hint">前回の提案　'+brief(id,x.p)+'\n'+esc(x.why)+'\n'+esc(x.reply)+'</div>').join('')
}
function later(id,j){
 let p=j.p,v=verdict(id,p)
 return (v.cost>0?'毎月 '+v.cost/12+' 円の増額は少し気になります。':v.cost<0?'月 '+(-v.cost/12)+' 円の固定費が減りました。':'基本料は変わりませんでした。')+(low(p)?'沸くまで待つのが長い日があります。':p.slice(1,5).some(k=>k!==2)?'予定どおり使えた日は助かりました。忙しい日は順番を合わせるのが難しいです。':'今の時間を守れました。別の方法と費用を比べてみたいです。')
}
function reopen(){
 let j=current(),id=s.id
 ;(j.history??=[]).push({p:j.p.slice(),why:s.text['final'+id],reply:later(id,j)})
 j.done=false;j.diff=null;s.text['final'+id]='';log('再相談 '+later(id,j));steps(3)
}
function moreBadges(){
 let js=Object.values(s.jobs),ok=t=>js.some(t),rows=[[ok(j=>j.notes?.seen.includes(5)),'名探偵'],[ok(j=>j.notes?.seen.includes(9)),'データ分析官'],[!!s.boardOK,'仮説検証の達人'],[ok(j=>j.notes?.seen.includes(6)),'聞き上手'],[!!s.boardOK,'配線マスター'],[ok(j=>j.saved?.length===3),'提案の達人'],[ok(j=>j.done&&j.history?.length),'信頼される技術者']]
 return '<h3>調査の称号</h3><div class="badges">'+rows.map(([ok,t])=>'<span class="'+(ok?'earned':'')+'">'+(ok?'★ ':'◇ ')+t+'</span>').join('')+'</div>'
}
function extraValid(v){
 let int=(x,b)=>Number.isInteger(x)&&x>=0&&x<=b,arr=(a,f)=>Array.isArray(a)&&a.every(f)
 if(v.lessonIndex!=null&&!int(v.lessonIndex,5))return false
 let p=v.purchase
 if(p&&(!int(p.page,2)||(p.page>0&&!int(p[0],2))||(p.page>1&&!int(p[1],2))))return false
 if(v.observed&&!Array.isArray(v.observed))return false
 if(v.sorts&&!arr(v.sorts,k=>k==null||int(k,5)))return false
 let z=v.board
 if(z&&(!int(z.n,5)||!arr(z.on,k=>int(k,1))||z.on.length!==5||!arr(z.devices,k=>int(k,1))||z.devices.length!==3||![30,40].includes(z.amps)||!int(z.pred+1,5)||z.result!=null&&!int(z.result,4)))return false
 return Object.values(v.jobs).every(j=>{
 let n=j.notes
 return (!n||(n.walk==null||int(n.walk,5))&&int(n.tab,6)&&int(n.scale,3)&&int(n.season,1)&&arr(n.seen,k=>int(k,9))&&arr(n.fav,k=>int(k,9))&&(!n.viewed||arr(n.viewed,i=>int(i,1)))&&(!n.testA||[30,40,50].includes(n.testA)))&&(!j.saved||arr(j.saved,validPlan))&&(!j.history||arr(j.history,x=>validPlan(x.p)))&&(!j.back||[1,3].includes(j.back))
 })
}
function logPanel(k){
 let n=journal(current()),id=s.id,p=initial(id),i=n.season;p[0]=n.testA||p[0]
 let r=calc(id,p,i),answer=+(r.max>p[0])+2*(r.branch>20)
 let names=['どちらも容量内','家全体のみ超過','分岐のみ超過','両方が超過']
 log('診断 '+seas[i]+' '+p[0]+' A　'+names[k]+'　'+(answer===k?'○':'再確認'))
 if(k!==answer)return retry('容量の見方','家全体は契約値、対象の分岐は20 Aと比べよう。上限と同じなら超過ではないよ。')
 n.panelNote=seas[i]+'・契約 '+p[0]+' A で試算。全体 '+r.max+' A、対象の分岐 '+r.branch+' A。'+names[k]+'。'
 visit(5,8)
}
function interrogate(){
 let n=journal(current()),id=s.id,h=homes[id],i=n.season,p=initial(id),r=calc(id,p,i)
 let avg=(r.rows.reduce((a,x)=>a+x[3],0)+2*(h[3]+h[i+4]))/12
 let value=$('peakAnswer').value
 if(!value||Number(value)!==r.max)return retry('５分ごとの記録をもう一度','最も長い棒の値を読み取ろう。単位は A だよ。')
 n.peakNote=peakCaption(id,i);n.verified=i
 log(n.peakNote);visit(0,5);document.querySelector('.work h3')?.scrollIntoView({block:'center'})
}
function traceCheck(n){if(n.peakNote)return peakReview(n)
 return '<label>この時間帯で一番大きい電流は何 A？　数字を入力<input type="number" id="peakAnswer"></label>'+b('この時間について聞く','interrogate()','gold')+(n.peakNote?'<p>'+esc(n.peakNote)+'</p>':'')
}
function archiveInProgress(){
 return Object.keys(s.jobs).filter(k=>!s.jobs[k].done).map(k=>'<h3>調査中　'+homes[k][0]+'</h3>'+investigationReport(+k,s.jobs[k])+'<p>初案の根拠　'+esc(s.text['why'+k])+'</p><p>提案の下書き　'+esc(s.text['final'+k])+'</p>').join('')
}

const interview=[
 ['お湯を沸かす時間と身支度の時間は重なりますか？','ご家族にも聞いてみて、実際はどうでしたか？'],
 ['どの季節に、どこで電気が切れますか？','冬以外にも同じことがありましたか？'],
 ['電気料金は何で決まると考えていますか？','明細を見直して、何に気づきましたか？'],
 ['会議中は何を使っていますか？','同じ時間に、ほかの方は何をしていますか？'],
 ['帰宅前に家電を使う人はいますか？','電流が大きくなった時間、レンジのほかに何を使っていましたか？'],
 ['お湯の量は減らせそうですか？','毎回、沸かしたお湯を使い切っていますか？'],
 ['契約を見直すときに気になることは？','ほかのご家族が大切にしたいことは？'],
 ['留守の間も使っている家電はありますか？','ご家族にも確認して、止められない家電はありましたか？'],
 ['差し口はいくつありますか？　どこが止まりますか？','配線図を見て、気づいたことはありますか？'],
 ['休憩中、工房の機械はどうなっていますか？','自動で動き続ける機能はありませんか？']
]
const promptIdea='家でいくつもの電気器具を使うとき、何を大切にして、どう使う？'
function sampleHint(k){
 return '書き出しの例　'+({before:'私は〇〇を大切にしたい。だから…',end:'今も〇〇は大切。これからは…',basis:'〇〇の実験で、△△を変えると…だったから。',goal:'この家では〇〇を守りたい。',gap:'〇〇と聞いたが、記録では…',hyp:'〇〇の数値から、原因は…と考える。',unknown:'まだ〇〇が分からない。次は…',task:'〇〇さんが△△できるように…',cafe:'予算と電力の両方を考えて…',why:'〇〇を△△にすると、最大電流が…',final:'最初の案と比べると…',wish:'〇〇を同時に使うと…'}[k.replace(/\d+$/,'')]||'私が注目したのは…')
}
function beforeWork(){return '<div class="wrap"><h1>出発前の１分メモ</h1><section class="paper"><h2>'+promptIdea+'</h2>ミナ「正解を当てる必要はないよ。今の考えを最後に読み返そう。」'+field('before','今の考えを一言。迷ったら、分からないことを書いてもいいよ。')+'<p>'+b('主人公を選び直す','go(10)')+' '+b('記録して町へ','beginWork()','gold')+' '+b('今は分からない','beginWork(true)')+'</p></section></div>'}
function beginWork(unsure){
 if(!s.text.before?.trim()){
  if(!unsure)return document.querySelector('#app textarea').focus()
  s.text.before='今は分からない'
 }
 s.started=true;go(0)
}
function reflection(){return '<section><h2>自分の考えを比べよう</h2><b>'+promptIdea+'</b><div class="guide"><strong>出発前</strong>'+esc(s.text.before||'出発前の記録なし')+'</div>'+(s.text.mid?'<div class="guide">住宅街での気づき　'+esc(s.text.mid)+'</div>':'')+field('end','① 今の考えは？　変わったこと、変わらなかったことを書こう。')+field('basis','② そう考えた根拠は？　実験の結果、数値、依頼人の言葉から１つ挙げよう。')+'</section>'}
function ampDiagram(){return '<div class="flowamp"><b>電源</b><b>行き　5.00 A →<br>← 戻り　4.95 A</b><b>機器</b><span>差は 0.05 A。別の道に流れた可能性があるよ。</span></div>'}
function tip(t){return '<div class="guide hide"><strong>ミナ</strong>'+t+'</div>'}
function support(a){if(a===cases[11])return wireSketch()
 let html=''
 if(pg===1)html=tip(['電流（A）＝ 電力（W）÷ 電圧（V）<br>例　600 W ÷ 100 V ＝ 6 A','同時に使う機器の電流を足して、上限と比べよう。<br>例　6 A ＋ 9 A ＝ 15 A。20 Aまであと5 A。','① W ÷ 1000 で kW、合計の分数 ÷ 60 で時間に直す。<br>② kW × 時間 ＝ kWh。これに単価を掛ける。<details><summary>別の例を見る</summary>600 W を毎日10分、６日使うと、0.6 kW × 1時間 × 30円/kWh ＝ 18円。</details>'][step])
 if(a===watch[1]&&pg===4)html+=ampDiagram()
 return html
}
function reviewBack(){
 if(sub&&pg===1){sub=0;step=train.length-1}
 else if(pg===3)sub=0
 else if(step>0)step--
 render();window.scrollTo(0,0)
}
function boardTip(){
 let z=s.board,el=$('boardtip')
 if(!el)return
 let done=z.result!=null,free=z.n===5
 let msg=done?(free?(z.result===0&&z.on.every(Boolean)&&z.devices[0]&&z.devices[1]?'結果を確かめたら「この計画を報告する」へ。':'「この実験を初期化」して、機器の配置を変えてみよう。'):'予想と結果を比べて、下の金色のボタンで進もう。'):(z.pred<0?(free?'２台の配置を決めてから、下の欄で予想を選ぼう。':'まずはそのまま、下の欄で予想を１つ選ぼう。'):'「仮想試験を実行」で確かめよう。')
 el.innerHTML=tip(msg+b('操作へ ↓','jumpAction()'))
 let board=document.querySelector('.board')
 board.querySelectorAll('.nextfocus').forEach(x=>x.classList.remove('nextfocus'))
 let target=done?(board.querySelector('button.gold')||board.querySelector('[onclick^="boardInit"]')):z.pred<0?board.querySelector('select'):board.querySelector('button.gold')
 target?.classList.add('nextfocus')
}
function jumpAction(){document.querySelector('.nextfocus')?.scrollIntoView({block:'center'})}
function coach(){if(pg===1&&sub||pg===3||pg===5&&!current()?.fullResearch||pg===2&&!s.board.openLab)return;
 let root=document.querySelector('#app .wrap'),put=(msg)=>root?.querySelector('h1')?.insertAdjacentHTML('afterend',tip(msg))
 let back=b('‹ 前の問題へ','reviewBack()')
 if(pg===0&&s.level<7){document.querySelector('.pin.active')?.classList.add('nextfocus');document.querySelector('.ribbon').textContent='岳ノ町市　▶ '+stages[s.level]+'へ'}
 if(pg===1&&!sub||pg===4||pg===6){
 put((step?back+' ':'')+(pg===1?'答えを１つ選ぼう。式は問題の下にあるよ。':pg===4?'新人技術者として判断しよう。商店街と認定試験では誤答で信頼度が10下がるよ。':'誤答で信頼度 −10。手帳の正答率は各問の初回回答で計算するよ。'))
 if(pg===1)document.querySelector('.choices').parentElement.style.order='-1'
 }
 if(pg===1&&sub){
 let i=cards.findIndex((_,k)=>!s.sorts?.[k]),n=cards.filter((_,k)=>s.sorts?.[k]).length
 put(back+' '+n+' / 5 枚　'+(i<0?'「整理を確認」を押そう。':(i+1)+' 枚目の下の「選択する」を押して、文の種類を選ぼう。')+b('操作へ ↓','jumpAction()'))
 document.querySelector(i<0?'[onclick="sortDone()"]':'#card'+i+' select')?.classList.add('nextfocus')
 }
 if(pg===2&&s.board.n<5){root.querySelector('h1').insertAdjacentHTML('afterend',experimentGoal()+'<div id="boardtip"></div>');boardTip()}
 if(pg===3&&sub)put(b('‹ 依頼を聞き直す','reviewBack()')+' 問題　朝食を出したいが、予算と電力には上限がある。<br>課題　１万円以内でトーストと飲み物を用意しよう。照明を含めて、どちらの時間も 2000 W 以内に。')
 if(pg===5){
 let j=current(),n=journal(j),q=j.phase,head=document.querySelector('.trail')
 if(!q&&n.guess!=null){
 guideInquiry(n)
 }else if(q&&q<4)head.insertAdjacentHTML('afterend',tip(['','家族が試せる条件で２案を記録し、初案を選ぼう。「この案を相談・保存」で比べられるよ。','別の技術者の案を読み込もう。一人のときは見本を使えるよ。','担当家庭で２案を比べ、数値と家族の希望を根拠に提案しよう。'][q]))
 }
 if(pg===7)put('問題　雪の日に暖房と加湿器を一緒に使いたい。　課題　２台を同時に使っても各回路が20 A以内になる配置を探そう。')
}

function missionBanner(problem,task,cls=''){
 return '<div class="missionBanner '+cls+'"><div><b>問題</b><span>'+problem+'</span></div><div><b>課題</b><span>'+task+'</span></div></div>'
}
function experimentGoal(){if(s.board.openLab)return '<div class="invest">自由実験　'+b('比較実験に戻る','returnLab()','gold')+'</div>';
 let z=s.board
 return missionBanner('朝、お湯を沸かしながらパンを焼くと、電気が切れてしまう。','どんなときに、どこが切れる？　５つの実験で調べ、最後に２台を同時に使う方法を提案しよう。')+
 '<div class="invest">調査 '+(z.n+1)+' / 5　'+['２台を同じ回路につなぐと、どこが止まる？','契約を 30 A から 40 A に上げるだけで解決する？','A と B を入れ替えると、流れる電流は変わる？','回路を分けても、別室の暖房を加えたらどうなる？','別の故障記録も確認しよう。行きと戻りの電流が違うときは？'][z.n]+'</div>'
}
function mission(t){if(s.midpoint&&s.level===1)return middleNote();
 let box=document.createElement('div');box.innerHTML=t
 let z=s.board,{a}=setup(),{load,sum}=boardData(),done=z.result!=null,ok=done&&z.result===0
 let over=load.findIndex(x=>x>20)
 let count=['回路①','回路②','家全体'].map((label,i)=>{
 let x=i===2?sum:load[i],cap=i===2?30:20
 return '<div class="limitBox '+(x>cap?'high':'')+'"><span>'+label+'</span><strong>'+x+' / '+cap+' A</strong><span>'+(x>cap?(x-cap)+' A 超過':'範囲内')+'</span></div>'
 }).join('')
 let machine=['ケトル','トースター'][chosen]
 let result=done?'<div class="res '+(ok?'yes':'no')+'" role="status">'+judge(z)+'<br><b>配置の判定　'+(ok?'成功！ ２台を同時に使えた':'未解決。回路①が 2 A 超過')+'</b><br>'+(ok?'初めは①に22 A。今は①に'+load[0]+' A、②に'+load[1]+' A。合計は同じ22 Aだよ。':'答えを選び直すだけでは電流は変わらないよ。機器を１台選び、別の差し口を押そう。')+'</div>':''
 let action=ok?b('この計画を報告する　›','explainBoard()','gold block'):done?b('配置を変えて再挑戦','editPlacement()','gold block'):'<label>② この配置で使うと？　予想は外れても大丈夫'+optionList(['予想を選ぼう',...outcomes.slice(0,2)],z.pred+1,'s.board.pred=+this.value-1;save();updateTrialButton().disabled=s.board.pred<0')+'</label><button id="runTrial" class="gold block" onclick="trial()" '+(z.pred<0?'disabled':'')+'>③ 仮想試験を実行</button>'
 return '<div class="wrap breakfast"><div class="jobTitle">住宅街の異変　｜　調査完了　›　朝食の相談に答えよう</div>'+
 missionBanner('「朝、お湯を沸かしながらパンを焼くと、電気が切れるんです。」','契約は30 Aのまま。差し口だけを変えて、２台を同時に使える配置を見つけよう。')+
 '<div class="layout"><section><div class="stepLine">① 機器を選ぶ → A・B・C を押す　｜　選択中　'+machine+'</div>'+box.querySelector('.room').outerHTML+
 '<div class="wireKey">'+b(show?'配線を隠す':'配線を表示','show=!show;render()')+' '+(show?'橙は①、青は②。A・Bの入れ替えも試せるよ。':'配線を表示して、線の行き先を見よう。')+'</div></section>'+
 '<section class="briefing"><b>今の配置　 ケトル → '+ 'ABC'[a[0]]+'　 トースター → '+'ABC'[a[1]]+'</b><div class="loadGrid">'+count+'</div><div class="targets">合格条件　各回路は20 A以内、家全体は30 A以内。<br>ケトル12 A・トースター10 Aは両方とも「入」。</div>'+result+action+
 '<div class="smallOps">'+b('最初の配置に戻す','boardInit(5);chosen=0;render()')+b('考えるヒント','placementHint()')+'</div><small>画面の中だけの実験です。実物の配線には触れません。</small></section></div></div>'
}
function editPlacement(){s.board.result=null;s.board.pred=-1;show=true;render();document.querySelector('.machine.active')?.focus()}
function placementHint(){pop('<h2>差し口と回路の違い</h2><p>差し口が違っても、同じ線につながる機器の電流は足し合わせるよ。</p><p>最初は A と B で 12 A ＋ 10 A ＝ 22 A。線をたどって、どこで合流するか確かめよう。</p>'+closeBtn())}
function peakCaption(id,i){
 let p=initial(id),r=calc(id,p,i),h=homes[id],times=r.rows.flatMap((x,k)=>x[3]===r.max?[timeAt(id,k)]:[])
 let avg=(r.rows.reduce((a,x)=>a+x[3],0)+2*(h[3]+h[i+4]))/12
 return seas[i]+'　１時間平均 '+avg.toFixed(1)+' A ／ ５分平均の最大 '+r.max+' A（'+times.join('・')+' 開始）'
}
function peakReview(n){
 let id=s.id,i=n.season,r=calc(id,initial(id),i),cap=homes[id][9]
 let comparison=r.max>cap?'契約 '+cap+' A を '+(r.max-cap)+' A 超えている。':'契約 '+cap+' A 以内。分岐回路の上限も確認しよう。'
 return '<div class="recap">✓ 最大値の入力は完了。再入力は不要です。<br>'+peakCaption(id,i)+'<br>'+comparison+'</div>'+
 (n.seen.includes(9)?'<div class="seasonReview"><b>同じ使い方でも、季節でどう違う？</b>'+seas.map((x,k)=>'<div>'+x+'の最大　'+calc(id,initial(id),k).max+' A　／　契約 '+cap+' A</div>').join('')+'</div>':b('もう一方の季節も比べる','changeScale(3,'+(1-i)+')','gold'))+
 b('家族の返事を見る','visit(0)')+' '+b('配線図で回路を確認','visit(2,2)')
}
function familyGoal(id,n){
 let h=homes[id],j=current()
 let issues=['別々に使っているつもりでも、朝に電気が切れる。','暖房を止めたくないのに、台所の電気が切れる。','毎月の固定費を抑えたいが、必要な電流が分からない。','会議中に家電を使うと、仕事が中断しそうで心配。','帰宅後すぐに夕食を用意したいが、家電を一緒に使うと電気が切れる。','お湯は必要だが、毎月の電気代が気になる。','朝食の準備が重なる。契約を増やすと固定費が心配。','留守中の使用量が気になるが、止められない家電がある。','差し口は２つあるのに、台所の電気が切れる。','休憩中に湯沸かしと軽食の準備をすると、電気の使いすぎが心配。']
 let tasks=['朝食と身支度を出勤に間に合わせる','暖房を保って朝食を作る','固定費を下げながら身支度をする','会議前にお茶を用意する','帰宅後すぐに温かい夕食を出す','必要なお湯を確保し、無駄を減らす','家族の朝食の時間と暖かさを守る','必要な冷房を保って身支度をする','今ある設備で２台を使う','作業の合間にお茶と軽食を用意する']
 return missionBanner(issues[id],tasks[id]+'には？　'+(j.phase?'夏も冬も予算と電流の上限を守れる案を比べよう。':'家族の話と使用記録を比べ、何を改善すればよいか見つけよう。'),'familyGoal')
}
function updateTrialButton(){return $("runTrial")}

function judge(z){
 return '<b>'+(z.pred===z.result?'✓ 予想は正解':'予想と結果を比べよう')+'</b>　'+outcomes[z.pred]+(z.n===5?'<br>実験結果　'+outcomes[z.result]:'')
}
let rotation={}
function choiceOrder(a){let ids=a[2].map((_,i)=>i),r=(rotation[pg]||0)%ids.length;return ids.slice(r).concat(ids.slice(0,r))}
function retryStage(i){
 rotation[i+1]=((rotation[i+1]||0)+1)%3
 if(i===0){s.sorts=[];s.lessonIndex=0}
 if(i===1)boardInit(0)
 if(i===2){s.cafe=[0,0,0];delete s.purchase}
 if(i===6)s.rooms[2]=[0,1]
 go(i+1)
}
function calculator(){
 if($('calcDock'))return $('calcDock').remove()
 let x=document.createElement('aside')
 x.id='calcDock';x.className='hide';x.setAttribute('aria-label','電卓')
 x.innerHTML='<div class="calcTop"><strong>電卓　⠿ 移動</strong><button id="side">左へ</button><button id="shut">閉じる</button></div><div class="math"><input type="number" step="any" aria-label="左の数" id="ca" placeholder="数値"><select id="op" aria-label="演算"><option>÷</option><option>×</option><option>＋</option><option>−</option></select><input type="number" step="any" id="cb" aria-label="右の数" placeholder="数値"></div><output id="ans">２つの数を入力</output>'
 document.body.append(x)
 $('shut').onclick=()=>x.remove()
 let left=false
 $('side').onclick=()=>{left=!left;x.style.left=left?'8px':'auto';x.style.right=left?'auto':'8px';$('side').textContent=left?'右へ':'左へ'}
 x.oninput=()=>{let a=$('ca').valueAsNumber,b=$('cb').valueAsNumber,r=[a/b,a*b,a+b,a-b][$('op').selectedIndex];$('ans').textContent=Number.isNaN(a+b)?'２つの数を入力':Number.isFinite(r)?'＝ '+Number(r.toFixed(8)):'計算できません'}
 let head=x.querySelector('strong')
 head.onpointerdown=e=>{head.setPointerCapture(e.pointerId);let dx=e.clientX-x.offsetLeft,dy=e.clientY-x.offsetTop
 head.onpointermove=v=>{if(!head.hasPointerCapture(v.pointerId))return;x.style.right=x.style.bottom='auto';x.style.left=Math.max(0,Math.min(innerWidth-x.offsetWidth,v.clientX-dx))+'px';x.style.top=Math.max(0,Math.min(innerHeight-x.offsetHeight,v.clientY-dy))+'px'}}
 $('ca').focus()
}
const talkIDs=[0,5,6,7],dataIDs=[1,9,2,3,4,8],sequence=[0,1,5,6,7,9,2,3,4,8]
const labels=['最初の聞き取り','５分ごとの最大値','家族への再確認','大切にしたいこと','費用の上限','夏冬の比較','配線図','家電の表示','契約書','仮想分電盤の診断']
function surveyed(n,k){return n.seen.includes(k)&&(k!==1||!!n.peakNote)}
function nextInquiry(n){
 for(let k of sequence)if(!surveyed(n,k))return [k,labels[sequence.indexOf(k)]]
 if(!talkIDs.some(k=>n.fav.includes(k)))return [10,'家族の言葉を１つ選ぶ']
 if(!dataIDs.some(k=>n.fav.includes(k)))return [11,'記録や数値を１つ選ぶ']
 return null
}
function guideInquiry(n){
 let [k,msg]=nextInquiry(n)||[12,'問題と課題をまとめる']
 let words=['最初に家族の話を聞こう。','使用記録の一番長い棒は何 A？ 数字を入力して聞き直そう。','どの機器が同じ回路にある？','家電の電力や電流を調べよう。','家全体の上限は何 A？','家族にもう一度聞こう。','家族の願いを聞こう。','費用をどこまで増やせるか聞こう。','家全体と分岐の上限を比べ、診断を１つ選ぼう。','まだ見ていない季節の５分ごとの記録を開こう。','調査ノートに引用する言葉の「☆ 根拠にする」を押そう。','言葉と比べたい数値や記録にも★を付けよう。','★を付けた資料から、問題と課題を１文ずつ書こう。']
 document.querySelector('.familyGoal').insertAdjacentHTML('afterend','<div class="guide investGuide"><strong>次にすること</strong>'+words[k]+b(msg+' ›','doInquiry()','gold')+'</div>')
}
function doInquiry(k){
 let n=journal(current())
 if(k==null)k=nextInquiry(n)?.[0]??12
 if(k===5&&!n.peakNote)k=1
 if(k===6&&!n.seen.includes(5))k=n.peakNote?5:1
 if((k===6||k===7)&&!n.seen.includes(0))k=0
 if(k===9&&!n.viewed?.length)k=1
 if(k===10||k===11)return focusTask(document.getElementById('source'+k))
 let a=[0,1,2,3,4,0,0,0,5,1,0,0,6][k]
 n.tab=a
 if(k===1||k===9)changeScale(3,k===9?1-n.viewed[0]:n.season)
 else visit(a,[2,3,4].includes(k)?k:-1)
 let el=document.querySelector('.work section')
 if(talkIDs.includes(k))el=el.querySelector('[onclick="visit(0,'+k+')"]')||el
 if(k===1)el=$('peakAnswer')||el
 if(k===8)el=el.querySelector('h3:last-of-type')||el
 if(k===12)el=el.querySelector('textarea')||el
 focusTask(el)
}
function focusTask(el){
 if(!el)return
 el.scrollIntoView({block:el.offsetHeight>innerHeight*.8?'start':'center'})
 el.classList.add('nextfocus')
 if(el.matches('button,input,textarea'))el.focus({preventScroll:true})
}
function checklist(id,j){
 let n=journal(j),missing=sequence.filter(k=>!surveyed(n,k))
 let choices=[talkIDs,dataIDs].map((group,i)=>{
 let ids=group.filter(k=>surveyed(n,k)),title=['家族の言葉','記録・数値'][i]
 return '<section class="source" id="source'+(10+i)+'"><b>'+(ids.some(k=>n.fav.includes(k))?'✓ ':'□ ')+title+'</b>'+(ids.length?notesList(id,j,false,ids):'<p>調べた内容がここに入ります。</p>')+'</section>'
 }).join('')
 return '<h3>調査メモ　'+(10-missing.length)+' / 10</h3>'+(missing.length?'<b>未確認 ／ 押すと移動</b><div class="todo">'+missing.map(k=>b('□ '+labels[sequence.indexOf(k)],'doInquiry('+k+')')).join('')+'</div>':'<b>✓ 調査完了</b>')+'<p>★を付けると調査ノートに引用されます。２種類から１つずつ選ぼう。</p>'+choices+b('調査ノートを書く','doInquiry(12)','gold block')
}
function chosenFacts(id,j){
 let n=journal(j)
 return '<div class="recap"><b>★ 選んだ根拠</b>'+[talkIDs,dataIDs].map((group,i)=>{
 let a=group.filter(k=>n.fav.includes(k))
 return a.length?notesList(id,j,true,a).replaceAll('id="fact','id="quote'):b(['言葉を選ぶ','記録を選ぶ'][i],'doInquiry('+(10+i)+')')
 }).join('')+'</div>'+(nextInquiry(n)?b('残りの調査へ　'+nextInquiry(n)[1],'doInquiry()'):'')
}
function toolQuiz(k){
 let questions=[['配線に流れる電流を調べる道具は？',2],['温度の高い部分を色で見つけたい。どれを使う？',3],['ラジオを作る前に乾電池の電圧を測りたい。どれを使う？',5]]
 let a=questions[k]
 if(!a){log('工具箱　道具選び３問完了');return pop('<h2>✓ 道具選び完了</h2>次はラジオ製作で回路計の目盛りを読もう。'+closeBtn())}
 pop('<h2>道具選び　'+(k+1)+' / 3</h2>先輩の作業に合う道具を選ぼう。未入手の道具も試せるよ。<p>'+a[0]+'</p>'+[5,2,3].map(i=>b(names[i],'toolAnswer('+k+','+i+','+a[1]+')','block')).join('')+closeBtn())
}
function toolAnswer(k,i,r){pop('<h2>'+(i===r?'正解！':'用途を確認しよう')+'</h2>'+names[i]+'　'+notes[i]+b(i===r?'次へ':'再挑戦','toolQuiz('+(k+(i===r))+')','gold block')+closeBtn())}
function planBar(j){
 let n=j.saved?.length||0
 return '<div class="planbar">'+b('① 条件を変える','planJump(0)')+b('② 相談・保存　'+n+'案','planJump(1)')+b(j.phase===1?'③ 初案の根拠へ':'③ 差を計算して報告','planJump(2)')+'</div>'
}
function planJump(i){
 let el=document.querySelector(['#editZone','.variants','#diff, .seasoncols textarea'][i])
 if(i===2&&current().phase===3)el=$('diff')
 focusTask(el)
}
document.addEventListener('dragover',e=>{let t=e.target.closest('.outlet');if(t)t.classList.add('aim')})
document.addEventListener('dragleave',e=>e.target.closest('.outlet')?.classList.remove('aim'))
document.addEventListener('dragend',()=>document.querySelectorAll('.aim').forEach(t=>t.classList.remove('aim')))

// 2.2  一つの画面で一つの判断
const miniSteps=[
 ['店主「朝はお客さんを待たせたくない」','何を伝えている？',['店主の願い','測った数値'],0,'「こうしたい」という気持ちが、願いだよ。'],
 ['「昨日も電気が切れた」と店主が話した。','何から分かった？',['記録を見た','人から聞いた'],1,'聞いた話は、いつ、どこで起きたかを調べる手がかりになる。'],
 ['記録表には「最大 22 A」とある。','これはどちら？',['記録で確かめたこと','自分の予想'],0,'表にある数値は、記録で確かめられるね。'],
 ['「２台を一緒に使ったせいかもしれない」','原因はもう決まった？',['確かめた','まだ予想'],1,'調べて確かめられる予想を「仮説」と呼ぶよ。'],
 ['どの回路が切れたかは、まだ調べていない。','今の段階で言えることは？',['回路①が切れた','どの回路かは分からない'],1,'分からないことが見つかったね。次は回路ごとの記録を見よう。']
]
function freshView(){render();window.scrollTo(0,0)}
function focusLine(label,title){return '<div class="focusLine"><span>'+label+'</span><strong>'+title+'</strong></div>'}
function memoPractice(){
 let k=s.lessonIndex||0,a=miniSteps[k]
 if(k>=5)return '<div class="paper lean">'+focusLine('調査メモ　5 / 5','最初の現場に向かおう')+'<p>家族の話を聞いたら、数値で予想を確かめよう。</p>'+b('研修を完了','win()','gold')+'</div>'
 return '<section class="lean paper">'+focusLine('ミナの調査メモ　'+(k+1)+' / 5',k<2?'ミナと一緒に、言葉を分けよう':'今度は自分で見分けよう')+
 (k<2?'<p class="soft">ミナ「'+(k?'誰が話したかに注目しよう。':'例を見よう。「涼しくしたい」は願い。「室温28℃」は測った数値だよ。')+'」</p>':'')+'<blockquote>'+a[0]+'</blockquote><h2>'+a[1]+'</h2><div id="memoActions">'+a[2].map((v,i)=>b(v,'memoAnswer('+i+')')).join(' ')+'</div><div id="memoHint" role="status"></div><p>'+b('‹ 前へ',k?'s.lessonIndex--;freshView()':'reviewBack()','quiet')+'</p></section>'
}
function memoAnswer(i){
 let k=s.lessonIndex||0,a=miniSteps[k],ok=i===a[3]
 log('調査メモ '+a[0]+'　'+a[2][i]+(ok?' ○':' 再確認'))
 if(!ok){$('memoHint').innerHTML=tip(a[4]+'　もう一度選んでみよう。');return}
 s.lessonIndex=k+1;s.sorted=k===4;save()
 $('memoActions').innerHTML='<p class="soft">✓ '+a[2][i]+'　'+a[4]+'</p>'+b(k===4?'研修を完了':'次のメモへ',k===4?'win()':'freshView()','gold')
 $('memoHint').innerHTML=''
}
const labCards=[
 ['２台を同時に使うと？','トースターを追加','契約30 A、回路①は20 Aまで','①に 12 A ＋ 10 A。合計22 Aは20 Aを超えるよ。',[0,1]],
 ['契約だけ上げれば解決する？','契約 30 A → 40 A','２台の位置と電流、各回路の上限','家全体に余裕が増えても、回路①の上限は20 Aのまま。',[1,0]],
 ['隣の差し口に移すと？','調査１の A と B を交換','契約30 A、２台の電流','AとBは同じ回路。入れ替えても①に22 Aが流れようとする。',[0,1]],
 ['回路を分けた後、暖房も使うと？','別室の暖房 0 A → 10 A','契約30 A、２台は別々の回路','①10 A ＋ ②12 A ＋ ③10 A ＝ 32 A。家全体で2 A超過。',[0,3]],
 ['行きと戻りの電流が違うと？','故障時の記録と正常時の記録','同じ機器、行きは 5.00 A','戻りが 0.05 A 少ない。別の道へ流れた可能性がある。今回は漏電遮断器が作動した記録だよ。',[1,4]]
]
function prepareRound(){
 if(pg!==2)return
 if(!s.board)boardInit(0)
 let z=s.board
 if(z.n<5&&!z.guided)boardInit(z.n)
}
function resetBoard(n){let free=s.board.openLab;boardInit(n);if(free)s.board.openLab=true}
function returnLab(){boardInit(s.board.n);freshView()}
function guidedBoard(){
 let z=s.board,k=z.n,a=labCards[k],r=boardData(),end=z.result!=null
 let data=[[[12,0,0],30],[[22,0,0],30],[[22,0,0],30],[[10,12,0],30]][k]
 let chart=k===4?'<h3>故障記録を比べよう</h3><p>正常　行き 5.00 A ／ 戻り 5.00 A</p>'+ampDiagram()+'<p>実物に触れず、現場を離れて専門家に相談します。</p>':
 '<div class="branchMap"><div>①　A・B<br>'+[0,1].filter(i=>s.rooms[0][i]<2).map(i=>['ケトル','トースター'][i]+' → '+'ABC'[s.rooms[0][i]]).join('<br>')+'</div><div>②　C<br>'+(k===3?'ケトル → C':'未使用')+'</div><div>③　別室<br>暖房 '+(k===3?'入':'切')+'</div></div><table class="briefTable"><tr><th>比べる場所</th><th>変更前</th><th>変更後</th><th>上限</th></tr>'+
 ['回路①','回路②','回路③','家全体'].map((v,i)=>'<tr><th>'+v+'</th><td>'+(i===3?data[0].reduce((a,b)=>a+b):data[0][i])+' A</td><td><b>'+(i===3?r.sum:r.load[i])+' A</b></td><td>'+(i===3?(k===1?'30 → ':'')+z.amps:20)+' A</td></tr>').join('')+'</table><small>ケトル12 A、トースター10 A。表は使用に必要な電流。</small>'
 return '<div class="wrap compact">'+focusLine('住宅街　調査 '+(k+1)+' / 5',a[0])+'<div class="twins"><div class="paper">'+chart+'</div><div class="paper"><div class="constant"><b>変えるもの</b>'+a[1]+'</div><div class="constant"><b>同じにするもの</b>'+a[2]+'</div>'+
 (end?'<div class="soft" role="status">'+judge(z)+'<br><b>結果　'+outcomes[z.result]+'</b><br>'+a[3]+'</div>'+b(k===4?'自分で配置を考える ›':'次の実験へ ›','boardNext()','gold block')+b('予想をやり直す','returnLab()','quiet'):
 '<h3>'+(k===4?'どちらの記録？':'変えた後の結果を予想しよう')+'</h3>'+a[4].map(i=>b(outcomes[i],'s.board.pred='+i+';trial()','block')).join('')+'<details><summary>ミナのヒント</summary>'+(k===4?'行きと戻りを引き算しよう。':'変更後と上限を、同じ行で比べてみよう。')+'</details>')+'</div></div>'+(k<4?b('自由にブレーカーを試す（任意）','boardInit('+k+');s.board.openLab=true;freshView()','quiet'):'')+'<p class="whiteNote">画面上の簡略モデル。実際に切れるまでの時間は機器によって異なります。</p></div>'
}
function middleNote(){return '<section class="wrap paper lean">'+focusLine('住宅街　解決！','ミナ「最初の考えと比べて、今はどう？」')+'<p class="soft">出発前　'+esc(s.text.before||'記録なし')+'</p>'+field('mid','気づいたことを一言（任意）')+b('住宅街を完了','delete s.midpoint;win()','gold')+'</section>'}
cases[11]=['半断線と短絡','図Ａでは、コードの中の細い線が何本か切れています。この状態の名前は？',['半断線','短絡'],0,'Ａは半断線。Ｂのように異なる極の線が直接つながると短絡。']
function wireSketch(){return '<svg viewBox="0 0 320 104" role="img" aria-label="図Ａ 同じ束の一部が途切れた状態。図Ｂ 異なる極の線が接触した状態" style="width:100%;max-height:150px"><rect width="320" height="104" rx="10" fill="#eef5f5"/><g fill="#163949" font-size="14"><text x="15" y="21">Ａ　一部が切れる</text><text x="175" y="21">Ｂ　２本が接触</text></g><g fill="none" stroke-width="5" stroke-linecap="round"><path stroke="#b95712" d="M14 45H65L69 38M87 45H143M14 57H143M14 69H65L71 78M87 69H143M14 81H143M179 43H220L239 61L259 43H302"/><path stroke="#006a91" d="M179 79H220L239 61L259 79H302"/></g></svg>'}
const appliances=[
 [['標準',3000,1000,6],['時短',4500,1200,4],['低出力',5600,800,7]],
 [['標準',4000,900,5],['時短',5300,1100,4],['低出力',4700,700,7]]
]
function applianceIcon(i){
 return '<svg viewBox="0 0 100 70" width="72" height="51" aria-hidden="true"><g stroke="#164553" stroke-width="4" fill="#f1d094" stroke-linejoin="round">'+(i?'<rect x="5" y="13" width="90" height="48" rx="9"/><rect x="13" y="21" width="59" height="31" rx="4" fill="#1a5260"/><path stroke="#ffc256" d="M20 42H65"/><circle cx="83" cy="30" r="5" fill="white"/>':'<path fill="none" stroke-width="7" d="M60 16Q99 8 82 47L65 50"/><path d="M26 16L6 10 24 36Q10 64 34 64H61Q79 64 65 16Z"/><path d="M32 8H57M46 26V50"/>')+'</g></svg>'
}
function bill(a){return a[2]*a[3]/60*30/1000*30}
function selectDevice(i,k){let p=s.purchase;p[i]=k;p.page=i+1;log(['ケトル','トースター'][i]+' '+appliances[i][k][0]);freshView()}
function shop(){
 let p=s.purchase??={page:0},i=p.page
 let t=focusLine('湖畔のカフェ　'+(i+1)+' / 3',['お湯を沸かすケトルを選ぼう','パンを焼くトースターを選ぼう','同時に使う？　時間を分ける？'][i])
 let nav=i?b('‹ '+(i===2?'トースター':'ケトル')+'を選び直す','s.purchase.page--;freshView()','quiet'):b('‹ 依頼を聞き直す','sub=0;freshView()','quiet')
 if(i<2)return hud()+'<section class="wrap compact">'+t+'<div class="paper"><p>店長「２台で１万円以内にしたいです。毎月の電気代も気になります」</p>'+(i?'<p class="soft">ケトル '+appliances[0][p[0]][1]+' 円　／　残り '+(10000-appliances[0][p[0]][1])+' 円</p>':'')+'<div class="deviceGrid">'+appliances[i].map((a,k)=>{
 let over=i?appliances[0][p[0]][1]+a[1]-10000:0
 return '<article>'+applianceIcon(i)+'<h3>'+a[0]+'型</h3><b>'+a[1]+' 円</b><p>'+a[2]+' W × '+a[3]+' 分</p>月の電気代 '+bill(a).toFixed(1)+' 円<p class="danger">'+(over>0?'予算を '+over+' 円超過':'　')+'</p>'+b('この機種にする','selectDevice('+i+','+k+')','block')+'</article>'
 }).join('')+'</div><small>教材用の架空の機種。毎日１回、30日間、30円/kWhで試算。基本料は含みません。</small></div>'+nav+'</section>'
 let a=appliances[0][p[0]],c=appliances[1][p[1]],cost=a[1]+c[1],watts=300+(p.split?Math.max(a[2],c[2]):a[2]+c[2]),ok=cost<=10000&&watts<=2000
 return hud()+'<section class="wrap compact">'+t+'<div class="twins"><div class="paper">店長「開店前にお湯を沸かしてもいいですよ」<p>'+b('２台を同時に使う','s.purchase.split=false;render()',!p.split?'active':'')+' '+b('お湯を先に沸かす','s.purchase.split=true;render()',p.split?'active':'')+'</p><p>ケトル '+a[2]+' W ・ トースター '+c[2]+' W<br>照明は常に 300 W。同じ回路で使うよ。</p>'+nav+'</div><div class="paper">'+limit('購入費',cost,10000,'円','機種を選び直そう。')+limit('最大電力',watts,2000,'W','使う時間を分ける方法もあるよ。')+'<p>２台の月の電気代　'+(bill(a)+bill(c)).toFixed(1)+' 円</p>'+field('cafe','選んだ理由をひとこと（任意）')+(ok?b('店長に報告','shopDone()','gold block'):'<b class="danger">上限を超えた条件を見直そう。</b>')+'</div></div></section>'
}
function shopDone(){
 let p=s.purchase,a=appliances[0][p[0]],c=appliances[1][p[1]]
 s.order='ケトル '+a[0]+'型・トースター '+c[0]+'型／'+(p.split?'湯沸かしを先に':'同時使用')+'　購入 '+(a[1]+c[1])+' 円・２台の電気代 '+(bill(a)+bill(c)).toFixed(1)+' 円/月'
 log(s.order);win()
}
function walkTo(k){
 let n=journal(current())
 if(k>=1)mark(0)
 if(k>=2)[1,5,6,7].forEach(mark)
 if(k>=3){[2,3,4,9].forEach(mark);n.compared=true}
 if(k>=4)mark(8)
 n.walk=k;freshView()
}
function firstGuess(i){
 let n=journal(current());n.guess=i;log('最初の予想 '+guesses[i]);walkTo(1)
}
function readPeak(){
 let id=s.id,n=journal(current()),r=calc(id,initial(id),n.season)
 if($('peakAnswer').valueAsNumber!==r.max){$('peakTip').innerHTML=tip('一番長い棒の右にある数字を入力しよう。単位の A は不要だよ。');$('peakAnswer').focus();return}
 n.peakNote=peakCaption(id,n.season);n.verified=n.season;log(n.peakNote);walkTo(2)
}
function diagnose(k){
 let id=s.id,n=journal(current()),cap=homes[id][9],r=calc(id,initial(id),n.season),a=+(r.max>cap)+2*(r.branch>20)
 log('診断 '+seas[n.season]+' '+diagNames[k]+(k===a?' ○':' 再確認'))
 if(k!==a){$('diagHint').innerHTML=tip('家全体は '+r.max+' A '+(r.max>cap?'＞':'≦')+' '+cap+' A、分岐は '+r.branch+' A '+(r.branch>20?'＞':'≦')+' 20 A。上限と同じなら超えていないよ。');return}
 n.panelNote=seas[n.season]+'の家全体 '+r.max+' A（契約 '+cap+' A）、分岐 '+r.branch+' A。'+diagNames[a]+'。';walkTo(4)
}
const diagNames=['どちらも範囲内','家全体だけ超過','分岐だけ超過','両方が超過']
function familyWalk(id,j){
 let n=journal(j),p=initial(id),h=homes[id],f=facts(id),i=n.season,r=calc(id,p,i)
 let k=n.walk??(n.guess==null?0:!n.peakNote?1:sequence.some(x=>!surveyed(n,x))?2:nextInquiry(n)?4:5)
 let title=['家族の話を聞いて、最初の予想を選ぼう','５分ごとの記録で、一番大きな電流を探そう','家族に聞き直すと、何が分かった？','２つの上限と比べよう','提案の根拠を２種類選ぼう','この家で解決したいことをまとめよう'][k]
 let top=focusLine('調査　'+(k+1)+' / 6',title),body=''
 if(k===0)body='<div class="twins"><div class="town"><b>'+h[0]+'</b></div><div><blockquote>「'+clients[id][0]+'」</blockquote><b>'+interview[id][0]+'</b><p class="soft">'+f[0][1]+'</p>何が原因だと思う？　あとで見直せるよ。'+guesses.map((u,x)=>b(u,'firstGuess('+x+')','block')).join('')+'</div></div>'
 if(k===1){
 let vals=r.rows.map(x=>x[3]).concat([h[3]+h[i+4],h[3]+h[i+4]])
 body='<div class="twins"><section><b>'+seas[i]+'　'+h[2]+'時台の家全体</b><div class="trace">'+vals.map((v,x)=>'<div><b>'+timeAt(id,x)+'</b><i style="background:#167673;width:'+v/r.max*100+'%"></i><strong>'+v+' A</strong></div>').join('')+'</div></section><section><p>家族「'+f[0][1]+'」</p><label>最大は何 A？<input id="peakAnswer" type="number" placeholder="数字だけ入力" onkeydown="if(event.key===&quot;Enter&quot;)readPeak()"></label><div id="peakTip" role="status"></div>'+b('この時間について聞く ›','readPeak()','gold block')+'</section></div>'
 }
 if(k===2)body='<p class="soft">'+esc(n.peakNote)+'</p><b>'+interview[id][1]+'</b><blockquote>'+f[5][1]+'</blockquote><div class="twins"><section><b>家族の願い</b><p>'+f[6][1]+'</p></section><section><b>予算</b><p>'+f[7][1]+'</p></section></div>'+b('配線と季節の違いを調べる ›','walkTo(3)','gold')
 if(k===3)body='<p>'+f[2][1]+'</p><div class="twins"><section>'+shortTable(id,p)+'<details><summary>家電・契約の表示を見る</summary>'+f[3][1]+'<p>'+f[4][1]+'</p>'+knowledge()+'</details></section><section><h3>'+seas[i]+'に上限を超えるのは？</h3><div class="binary">'+diagNames.map((x,q)=>b(x,'diagnose('+q+')')).join('')+'</div><div id="diagHint" role="status"></div></section></div>'
 if(k===4){
 let both=!nextInquiry(n)
 body='<p>★を付けた内容が次の記入欄に表示されるよ。</p><div class="twins">'+[[6,5,7],[8,9,2]].map((ids,m)=>'<section><h3>'+['① 家族の言葉','② 数値・配線'][m]+'</h3>'+notesList(id,j,false,[...new Set([...ids,...n.fav.filter(x=>(m?dataIDs:talkIDs).includes(x))])])+'</section>').join('')+'</div>'+(both?b('選んだ根拠をノートへ ›','walkTo(5)','gold block'):'<p class="soft">'+nextInquiry(n)[1]+'　☆を押そう。</p>')
 }
 if(k===5)body='<div class="twins"><section>'+chosenFacts(id,j)+'<p>最初の予想　'+esc(guesses[n.guess])+'</p><small>予想と違ったことも、判断の手がかりになるよ。</small></section><section>'+field('gap'+id,'問題　どんなことに困っている？')+field('task'+id,'課題　何を守って、どうしたい？')+'<details><summary>自分の優先順位・追加メモ（任意）</summary>'+optionList(priorities,j.pre,'current().pre=+this.value;save()')+field('goal'+id,'願い')+field('hyp'+id,'原因の予想')+field('unknown'+id,'さらに調べたいこと')+'</details>'+b('提案を試す ›','checkNotes()','gold block')+'</section></div>'
 return top+'<div class="walkBody">'+body+'</div>'+(k?b('‹ 前へ','walkTo('+(k-1)+')','quiet'):'')+(k>=3?b('詳しい記録と配線を見る','current().fullResearch=true;freshView()','quiet'):'')
}
function shortTable(id,p){
 let rows=seas.map((x,i)=>calc(id,p,i))
 return '<table class="briefTable"><tr><th>最大電流</th><th>夏</th><th>冬</th><th>上限</th></tr>'+['max','branch'].map((key,i)=>'<tr><th>'+['家全体','対象の分岐'][i]+'</th>'+rows.map(r=>'<td>'+r[key]+' A</td>').join('')+'<th>'+(i?20:p[0])+' A</th></tr>').join('')+'</table>'
}
function simplePlan(id,j){
 let p=j.p,h=homes[id],v=verdict(id,p),a=j.saved||[],final=j.phase===3
 let top=focusLine(final?'最終提案':'初案　'+Math.min(2,a.length)+' / 2 案',j.review?'提案を選んだ理由を伝えよう':final?'同僚の案を、この家に合わせよう':a.length===0?'家族が選べる時間で１案試そう':a.length===1?'条件を１つ変え、もう１案試そう':'２案を比べて初案を決めよう')
 let nav=b('詳しい表と全操作','current().details=true;freshView()','quiet')
 if(j.review)return top+'<div class="twins"><section>'+shortTable(id,p)+'<p>'+esc(brief(id,p))+'</p>'+chosenFacts(id,j)+'</section><section>'+(final?proofBox(id,j)+'<label>同僚の案をどうした？'+optionList(decisions,j.choice,'current().choice=+this.value;save()')+'</label><label>最後に重視したこと'+optionList(priorities,j.post,'current().post=+this.value;save()')+'</label>'+field('final'+id,'どんな数値や家族の言葉で決めた？')+b('家族に報告する','finishJob()','gold block'):field('why'+id,'数値と家族の希望から、選んだ理由は？')+b('初案を記録して相談へ','freezePlan()','gold block'))+'</section></div>'+b('‹ 設定に戻る','current().review=false;freshView()','quiet')
 let right=shortTable(id,p)+'<div class="'+(v.bad.length||v.wishes.length?'warn':'soft')+'">'+feedback(id,p)+'</div><p>購入 '+buy(p)+' 円 ／ 上限 '+caps[id]+' 円<br>基本料の変化　年 '+v.cost+' 円 ／ 増額は '+h[10]+' 円まで</p>'
 let permitted=seas.every((_,i)=>agreed(id,p,i)),ready=final?v.ok&&!v.wishes.length:permitted&&a.length>=2&&a.some(x=>String(p)===String(x))
 if(!final)right+=(a.length<3?b('この案を相談・保存','holdPlan()','block'):'')+a.map((u,k)=>'<p>'+b((String(p)===String(u)?'✓ ':'')+'案'+(k+1)+'を反映','usePlan('+k+')')+' '+u[0]+' A ／ 冬 '+calc(id,u,1).max+' A '+b('外す','current().saved.splice('+k+',1);render()','quiet')+'</p>').join('')
 if(ready)right+=b('この案の理由を書く ›','current().review=true;freshView()','gold block')
 else if(!final&&a.length>=2)right+='<p>保存した案を反映し、夏と冬の両方で家族の候補を選べているか確認しよう。</p>'
 return top+'<div class="twins"><section>'+wish(id)+'<div class="row">'+seas.map((x,i)=>b(x+'の時刻','current().i='+i+';render()',j.i===i?'active':'')).join('')+'</div>'+controls(id,j)+'</section><section>'+right+(final?b('同僚案を試す','usePlan(-2)')+b('初案に戻す','usePlan(-3)')+b('交換に戻る','steps(2)'):'')+'</section></div>'+nav+' '+b('調査に戻る','current().back=current().phase;journal(current()).walk=nextInquiry(journal(current()))?0:5;steps(0)','quiet')
}
