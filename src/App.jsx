import { useState } from "react";

const LINE_URL = "https://line.me/R/ti/p/@148cciyn";
const LINE_URL_DAIKO = LINE_URL;

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=Yomogi&display=swap');* { box-sizing:border-box; margin:0; padding:0; }`;

function ScoreBar({ pct }) {
  const color = pct>=75?"#4ade80":pct>=50?"#facc15":pct>=25?"#fb923c":"#f87171";
  return <div style={{ height:10, background:"#e5e7eb", borderRadius:99, overflow:"hidden", marginTop:6 }}><div style={{ height:"100%", width:`${pct}%`, background:color, borderRadius:99, transition:"width 0.8s" }} /></div>;
}

function ProgressBar({ cur, total, grad }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12, width:"100%", maxWidth:540 }}>
      <div style={{ flex:1, height:8, background:"#e5e7eb", borderRadius:99, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${(cur/total)*100}%`, background:grad, borderRadius:99, transition:"width 0.4s" }} />
      </div>
      <span style={{ fontSize:13, color:"#6b7280", whiteSpace:"nowrap", fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>{cur} / {total}</span>
    </div>
  );
}

function getLineType(score, totalMax) {
  const pct = totalMax > 0 ? (score / totalMax) * 100 : 0;
  if (pct >= 75) return "Aタイプ";
  if (pct >= 50) return "Bタイプ";
  if (pct >= 25) return "Cタイプ";
  return "Dタイプ";
}

function getSubType(worstCat) {
  const MAP = {
    "生活インフラ": { emoji:"🛒", name:"買い物補給線寸断型" },
    "行政・公共サービス": { emoji:"🏛️", name:"行政衰退型" },
    "将来性・開発": { emoji:"📉", name:"地方衰退型" },
    "人口・空き家動向": { emoji:"📉", name:"人口流出型" },
    "公共インフラの質": { emoji:"🛣️", name:"インフラ撤退警戒型" },
  };
  return MAP[worstCat] || { emoji:"⚠️", name:"複合リスク型" };
}


function getPercentile(score, totalMax) {
  const pct = totalMax > 0 ? (score / totalMax) * 100 : 0;
  if (pct >= 75) return "上位20%";
  if (pct >= 50) return "上位50%";
  if (pct >= 25) return "上位75%";
  return "下位25%";
}

function calcSumaiAge(score, totalMax) {
  const pct = totalMax > 0 ? score / totalMax : 0;
  return Math.round(85 - pct * 65);
}

function defaultRisk(score, TOTAL_MAX, labels) {
  const pct = TOTAL_MAX > 0 ? (score / TOTAL_MAX) * 100 : 0;
  const levels = [
    { min:75, label:labels[0]||"安心レベル", color:"#16a34a", bg:"#f0fdf4", border:"#86efac", emoji:"🟢", desc:"現時点では大きなリスクは見当たりません。引き続き定期メンテナンスを続けましょう。" },
    { min:50, label:labels[1]||"注意レベル", color:"#d97706", bg:"#fefce8", border:"#fcd34d", emoji:"🟡", desc:"いくつか気になる点があります。専門家による確認をおすすめします。" },
    { min:25, label:labels[2]||"要対策レベル", color:"#ea580c", bg:"#fff7ed", border:"#fdba74", emoji:"🟠", desc:"複数のリスク要因があります。早めに点検・対策を検討してください。" },
    { min:0,  label:labels[3]||"要緊急対応",  color:"#dc2626", bg:"#fef2f2", border:"#fca5a5", emoji:"🔴", desc:"深刻なリスクの可能性があります。専門家による診断を早急に受けることをおすすめします。" },
  ];
  return levels.find(l => pct >= l.min);
}

function LineBanner({ score, totalMax, subType }) {
  const lineType = getLineType(score, totalMax);
  const sendText = subType ? subType.name : lineType;
  const url = LINE_URL + "?oatext=" + encodeURIComponent(sendText);
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      style={{ display:"block", width:"100%", maxWidth:540, background:"linear-gradient(135deg,#06c755,#00a040)", border:"2px solid #04a844", boxShadow:"4px 6px 0px #027a30", borderRadius:20, padding:"20px 22px", marginBottom:20, textDecoration:"none" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
        <span style={{ fontSize:24 }}>📮</span>
        <div>
          <div style={{ fontSize:11, color:"#d1fae5", fontWeight:700, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>あなた専用</div>
          <div style={{ fontSize:17, fontWeight:800, color:"#fff", fontFamily:"'M PLUS Rounded 1c',sans-serif", lineHeight:1.3 }}>この結果の解説を見る（無料）</div>
        </div>
      </div>
      <div style={{ background:"#fff", borderRadius:14, padding:"16px", textAlign:"center" }}>
        {["なぜこの結果になったのか","20年後の危険箇所","今やるべき改善策"].map((t,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:"#374151", fontFamily:"'M PLUS Rounded 1c',sans-serif", fontWeight:700, marginBottom:6, justifyContent:"center" }}>
            <span style={{ color:"#06c755" }}>✓</span> {t}
          </div>
        ))}
        <div style={{ height:1, background:"#e5e7eb", margin:"12px 0" }} />
        <div style={{ fontSize:15, fontWeight:800, color:"#06c755", fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>🆓 LINEで無料配布中</div>
        <div style={{ fontSize:11, color:"#9ca3af", marginTop:2, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>お友だち追加だけ・料金一切なし</div>
        {subType && (
          <>
            <div style={{ height:1, background:"#e5e7eb", margin:"12px 0" }} />
            <div style={{ background:"#f0fdf4", borderRadius:10, padding:"10px 14px" }}>
              <div style={{ fontSize:12, color:"#15803d", fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:4 }}>
                追加後にLINEへこのキーワードを送ってください
              </div>
              <div style={{ fontSize:20, fontWeight:900, color:"#15803d", fontFamily:"'Yomogi',cursive", lineHeight:1.3 }}>
                {subType.emoji} {subType.name}
              </div>
            </div>
          </>
        )}
      </div>
    </a>
  );
}

function DaikoCTA() {
  return (
    <div style={{ width:"100%", maxWidth:540, background:"linear-gradient(135deg,#1f2937,#374151)", border:"2.5px solid #4b5563", boxShadow:"4px 6px 0px #111827", borderRadius:24, padding:"28px 24px", marginBottom:20 }}>
      <div style={{ textAlign:"center", marginBottom:16 }}>
        <div style={{ fontSize:36, marginBottom:8 }}>🔎</div>
        <h3 style={{ fontFamily:"'Yomogi',cursive", fontSize:19, color:"#fff", marginBottom:8 }}>自分で調べるのが面倒なら…</h3>
        <p style={{ fontSize:13, color:"#d1d5db", lineHeight:1.7 }}>書類確認・現地確認・詳細レポートまで<br/><b style={{ color:"#fbbf24" }}>マンション管理士が代わりに診断</b>します。</p>
      </div>
      <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:12, padding:"12px 16px", marginBottom:16 }}>
        <div style={{ fontSize:12, color:"#9ca3af", fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:8 }}>この診断ではわからない</div>
        {["20年後のリスク","今やるべき優先対策","住み続けるか、住み替えるかの判断"].map((t,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:"#fff", fontFamily:"'M PLUS Rounded 1c',sans-serif", fontWeight:700, marginBottom: i<2 ? 6 : 0 }}>
            <span style={{ color:"#fbbf24" }}>✅</span> {t}
          </div>
        ))}
        <div style={{ marginTop:10, fontSize:12, color:"#d1d5db", fontFamily:"'M PLUS Rounded 1c',sans-serif", lineHeight:1.7 }}>を詳しく分析します。</div>
      </div>
      <a href={LINE_URL_DAIKO} target="_blank" rel="noopener noreferrer" style={{ display:"block", width:"100%", padding:"15px 15px 12px", background:"linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius:14, border:"none", boxShadow:"0 3px 0 #92400e", cursor:"pointer", textDecoration:"none", textAlign:"center" }}>
        <div style={{ color:"#fff", fontSize:16, fontWeight:800, fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:8 }}>🔎 プロ代行診断の内容を見てみる</div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, background:"rgba(255,255,255,0.9)", borderRadius:10, padding:"8px 12px" }}>
          <span style={{ fontSize:16 }}>💬</span>
          <span style={{ fontSize:13, color:"#374151", fontWeight:700, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>LINEお友だちから <span style={{ background:"#fef9c3", padding:"1px 6px", borderRadius:4 }}>「代行」</span> と送ってください</span>
        </div>
      </a>
    </div>
  );
}

// ============================================================
// この診断のデータ
// ============================================================
const CONFIG = {
      titleEmoji:"🏗️", title:"街の維持力診断", subtitle:"15の質問で街のインフラ・\n将来性・行政力がわかります",
    accent:"#0ea5e9", accentDark:"#0369a1", accentBg:"#f0f9ff", accentBorder:"#bae6fd",
    grad:"linear-gradient(135deg,#0ea5e9,#6366f1)", wrapBg:"linear-gradient(160deg,#f0f9ff 0%,#f5f3ff 100%)",
    categoryList:[["🛒","生活インフラ","3問"],["🏛️","行政・公共サービス","3問"],["🏗️","将来性・開発","3問"],["📉","人口・空き家動向","3問"],["🛣️","公共インフラの質","3問"]],
    categoryComments:{
      "生活インフラ":{high:"生活インフラは充実しています。利便性の高い地域です。",middle:"生活インフラに一部不便な点があります。車なし生活のリスクを確認しましょう。",low:"生活インフラが不足しています。高齢化後の生活に支障が出る可能性があります。"},
      "行政・公共サービス":{high:"行政・公共サービスは安定しています。",middle:"行政サービスに一部懸念があります。自治体の財政情報を確認しましょう。",low:"行政サービスの低下リスクがあります。将来の住み替えも含めた検討をおすすめします。"},
      "将来性・開発":{high:"地域の将来性は明るいです。資産価値の維持・向上が期待できます。",middle:"将来の開発情報を収集しましょう。自治体の都市計画を確認することをおすすめします。",low:"地域の将来性に懸念があります。資産価値の下落リスクを念頭に置いて計画を立てましょう。"},
      "人口・空き家動向":{high:"人口・空き家状況は安定しています。地域の活力が維持されています。",middle:"人口減少・空き家増加の兆候があります。地域の動向を注視しましょう。",low:"人口減少・空き家増加が進んでいます。地域衰退のリスクが高い状態です。"},
      "公共インフラの質":{high:"公共インフラは良好に維持されています。",middle:"公共インフラに一部老朽化が見られます。自治体への要望も検討を。",low:"公共インフラの老朽化が進んでいます。生活の質への影響が懸念されます。"},
    },
    nextApps:[
      {emoji:"🤝",label:"近隣コミュニティ・人間関係力診断",url:"https://sumaishindan-community.vercel.app"},
      {emoji:"🌊",label:"水害・浸水リスク診断",url:"https://sumaishindan-suigai.vercel.app"},
      {emoji:"💰",label:"売却・資産価値の維持力診断",url:"https://sumaishindan-baikaku.vercel.app"},
    ],
    getRisk:(s,m)=>defaultRisk(s,m,["街力：高い","街力：普通","街力：要注意","街力：深刻"]),
    questions:[
      {id:1,category:"生活インフラ",emoji:"🛒",text:"徒歩圏内にスーパー・コンビニはありますか？",hint:"「買い物難民」リスクのある地域は高齢化とともに住みにくくなります。",options:[{label:"徒歩10分以内にある",score:2},{label:"車で5〜10分程度",score:1},{label:"車で15分以上・ない",score:0}]},
      {id:2,category:"生活インフラ",emoji:"🏥",text:"近くに病院・クリニックはありますか？",hint:"医療アクセスは高齢化社会で住み続ける力の重要な指標です。",options:[{label:"徒歩・自転車圏内にある",score:2},{label:"車で10分程度",score:1},{label:"遠い・減少している",score:0}]},
      {id:3,category:"生活インフラ",emoji:"🚌",text:"公共交通機関（バス・電車）は利用しやすいですか？",hint:"免許返納後も生活できる交通環境は、長く住み続けるための重要条件です。",options:[{label:"徒歩圏内・本数も十分",score:2},{label:"あるが本数が少ない",score:1},{label:"ない・廃線・廃バスになった",score:0}]},
      {id:4,category:"行政・公共サービス",emoji:"🏛️",text:"自治体の財政状況は安定していますか？",hint:"財政難の自治体はごみ収集・道路補修など行政サービスが低下するリスクがあります。",options:[{label:"安定している・情報公開されている",score:2},{label:"よくわからない",score:1},{label:"財政難・合併の話がある",score:0}]},
      {id:5,category:"行政・公共サービス",emoji:"♻️",text:"ごみ収集・行政窓口などの公共サービスは機能していますか？",hint:"行政サービスの質は住民の生活の質に直結します。",options:[{label:"問題なく機能している",score:2},{label:"一部不便を感じる",score:1},{label:"明らかにサービスが低下している",score:0}]},
      {id:6,category:"行政・公共サービス",emoji:"🌱",text:"地域の空き家・耕作放棄地対策は進んでいますか？",hint:"空き家対策が進む地域は行政・住民の意識が高く、将来の維持力があります。",options:[{label:"積極的に取り組んでいる",score:2},{label:"一部取り組んでいる",score:1},{label:"ほぼ放置されている",score:0}]},
      {id:7,category:"将来性・開発",emoji:"🏗️",text:"近隣に再開発・新駅・大型商業施設などの計画はありますか？",hint:"開発計画は地域の将来価値を左右します。自治体HPや都市計画図で確認を。",options:[{label:"開発計画がある・進行中",score:2},{label:"特に情報なし",score:1},{label:"縮小・廃止の情報がある",score:0}]},
      {id:8,category:"将来性・開発",emoji:"📊",text:"地域の地価・不動産相場は安定していますか？",hint:"地価の推移は地域の将来性を反映します。国土交通省の地価公示で確認できます。",options:[{label:"横ばい〜上昇",score:2},{label:"緩やかに下落",score:1},{label:"急激に下落している",score:0}]},
      {id:9,category:"将来性・開発",emoji:"🌍",text:"移住・定住促進の取り組みや補助金制度はありますか？",hint:"移住支援が充実している地域は人口流入が期待でき、地域の持続力が高まります。",options:[{label:"充実している・活用した",score:2},{label:"一部ある",score:1},{label:"ない・わからない",score:0}]},
      {id:10,category:"人口・空き家動向",emoji:"👥",text:"近隣の人口（子どもや若い世帯）は増えていますか？",hint:"人口減少・高齢化が進む地域は、将来的に生活インフラが縮小するリスクがあります。",options:[{label:"増えている・若い世帯が多い",score:2},{label:"横ばい",score:1},{label:"明らかに減っている・高齢化が進んでいる",score:0}]},
      {id:11,category:"人口・空き家動向",emoji:"🏚️",text:"近所に空き家・空き地・廃墟は増えていますか？",hint:"空き家率の上昇は地域の衰退サイン。防犯・衛生・景観への悪影響も懸念されます。",options:[{label:"ほとんどない",score:2},{label:"少し目につく",score:1},{label:"明らかに増えている",score:0}]},
      {id:12,category:"人口・空き家動向",emoji:"🏫",text:"近くの学校・保育園は児童数が維持されていますか？",hint:"学校・保育園の統廃合は地域の子育て環境の悪化を示す指標です。",options:[{label:"維持・増加している",score:2},{label:"やや減少している",score:1},{label:"統廃合・閉園の話がある",score:0}]},
      {id:13,category:"公共インフラの質",emoji:"🛣️",text:"道路・歩道・公園など公共インフラの維持管理は行き届いていますか？",hint:"インフラの老朽化放置は地域の魅力低下につながります。",options:[{label:"きれいに整備されている",score:2},{label:"一部老朽化が目立つ",score:1},{label:"ひどい状態・放置されている",score:0}]},
      {id:14,category:"公共インフラの質",emoji:"💡",text:"街灯・防犯カメラなどの整備状況はどうですか？",hint:"防犯設備が整っている地域は犯罪抑止力が高く、住みやすさに貢献します。",options:[{label:"十分に整備されている",score:2},{label:"一部暗い箇所がある",score:1},{label:"街灯が少ない・暗い",score:0}]},
      {id:15,category:"公共インフラの質",emoji:"🌊",text:"洪水・土砂災害などの防災インフラは整備されていますか？",hint:"防災インフラへの投資は行政の本気度を示します。",options:[{label:"堤防・排水・避難施設が整っている",score:2},{label:"一部整備されている",score:1},{label:"未整備・わからない",score:0}]},
    ],
};

// ============================================================
// メインアプリ
// ============================================================
export default function App() {
  const config = CONFIG;
  const { questions, accent, accentDark, accentBg, accentBorder, grad, wrapBg, titleEmoji, title, subtitle, categoryList } = config;
  const TOTAL_MAX = questions.reduce((acc,q) => acc + Math.max(...q.options.map(o=>o.score)), 0);
  const CATEGORIES = [...new Set(questions.map(q=>q.category))];

  const [screen, setScreen] = useState("top");
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flash, setFlash] = useState(null);
  const [hint, setHint] = useState(false);

  const q = questions[cur];
  const totalScore = Object.values(answers).reduce((a,b)=>a+b, 0);
  const risk = config.getRisk(totalScore, TOTAL_MAX);

  function handleSelect(idx, score) {
    if (flash !== null) return;
    setFlash(idx);
    setTimeout(() => {
      const newAns = { ...answers, [q.id]: score };
      setAnswers(newAns);
      setFlash(null);
      setHint(false);
      if (cur + 1 < questions.length) setCur(cur + 1);
      else setScreen("result");
    }, 380);
  }

  function restart() { setScreen("top"); setCur(0); setAnswers({}); setFlash(null); setHint(false); window.scrollTo({top:0}); }

  const wrap = { minHeight:"100vh", background:wrapBg, fontFamily:"'M PLUS Rounded 1c',sans-serif", display:"flex", flexDirection:"column", alignItems:"center", padding:"20px 16px 60px" };
  const card = { width:"100%", maxWidth:540, background:"#fff", borderRadius:24, border:`2.5px solid ${accentBorder}`, boxShadow:`4px 6px 0px ${accentBorder}`, padding:"28px 24px" };

  if (screen === "top") return (
    <div style={wrap}>
      <style>{FONTS}</style>
      <div style={{ width:"100%", maxWidth:540 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontSize:52, marginBottom:8 }}>{titleEmoji}</div>
          <h1 style={{ fontFamily:"'Yomogi',cursive", fontSize:26, color:accent, lineHeight:1.4, marginBottom:4, whiteSpace:"pre-wrap" }}>{title}</h1>
          <div style={{ textAlign:"right", marginBottom:8 }}>
            <span style={{ fontSize:10, color:"#9ca3af", fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>マンション管理士監修</span>
          </div>
          <p style={{ fontSize:14, color:"#9ca3af", lineHeight:1.7, whiteSpace:"pre-wrap" }}>{subtitle}</p>
        </div>
        <div style={card}>
          <button onClick={()=>setScreen("quiz")} style={{ width:"100%", padding:"16px", background:grad, color:"#fff", borderRadius:16, border:"none", fontSize:17, fontWeight:800, fontFamily:"'M PLUS Rounded 1c',sans-serif", boxShadow:`0 4px 0 ${accentDark}`, cursor:"pointer", marginBottom:20, display:"block" }}>🚀 診断スタート</button>
          <div style={{ background:accentBg, borderRadius:12, padding:"12px 14px", marginBottom:16, fontSize:13, color:accentDark, lineHeight:1.7 }}>💡 所要時間は約<b>5〜8分</b>。タップするだけで自動で次へ進みます！</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {categoryList.map(([em,lb,ct])=>(
              <div key={lb} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:accentBg, borderRadius:12, border:`1.5px dashed ${accentBorder}`, padding:"9px 14px" }}>
                <span style={{ fontSize:13, color:"#374151" }}>{em} {lb}</span>
                <span style={{ fontSize:12, color:accent, fontWeight:700 }}>{ct}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ textAlign:"center", fontSize:12, color:"#d1d5db", marginTop:20 }}>※ この診断は簡易的な目安です。正確な診断は専門家にご相談ください。</p>
      </div>
    </div>
  );

  if (screen === "quiz") return (
    <div style={wrap}>
      <style>{FONTS}</style>
      <ProgressBar cur={cur+1} total={questions.length} grad={grad} />
      <div style={card}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:accentBg, border:`2px dashed ${accentBorder}`, borderRadius:20, padding:"4px 14px", fontSize:13, color:accent, fontWeight:700, marginBottom:16 }}>{q.emoji} {q.category}</div>
        <p style={{ fontSize:17, fontWeight:700, color:"#1f2937", lineHeight:1.6, marginBottom:20 }}>Q{q.id}. {q.text}</p>
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>
          {q.options.map((opt,i)=>{ const isFlash=flash===i; return (
            <button key={i} onClick={()=>handleSelect(i,opt.score)} disabled={flash!==null}
              style={{ width:"100%", padding:"13px 16px", background:isFlash?accentBg:"#f9fafb", border:isFlash?`2.5px solid ${accent}`:"2px solid #e5e7eb", borderRadius:12, textAlign:"left", fontSize:14, color:isFlash?accent:"#374151", fontWeight:isFlash?700:400, fontFamily:"'M PLUS Rounded 1c',sans-serif", cursor:flash!==null?"default":"pointer", transition:"all 0.15s", display:"flex", alignItems:"center", gap:10, transform:isFlash?"scale(0.98)":"scale(1)" }}>
              <span style={{ width:22, height:22, borderRadius:"50%", flexShrink:0, border:isFlash?`2.5px solid ${accent}`:"2px solid #d1d5db", background:isFlash?accent:"transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
                {isFlash&&<span style={{ width:8, height:8, background:"#fff", borderRadius:"50%", display:"block" }}/>}
              </span>
              {opt.label}
            </button>
          );})}
        </div>
        <div>
          <button onClick={()=>setHint(!hint)} style={{ background:"none", border:"none", color:accent, fontSize:13, fontWeight:700, fontFamily:"'M PLUS Rounded 1c',sans-serif", cursor:"pointer" }}>{hint?"▲ ヒントを閉じる":"💡 ヒントを見る"}</button>
          {hint&&<div style={{ marginTop:8, background:accentBg, border:`1.5px dashed ${accentBorder}`, borderRadius:10, padding:"10px 12px", fontSize:13, color:accentDark, lineHeight:1.7 }}>{q.hint}</div>}
        </div>
      </div>
    </div>
  );

  // RESULT
  const getCatScore = (cat) => {
    const qs = questions.filter(q=>q.category===cat);
    const earned = qs.reduce((a,q)=>a+(answers[q.id]??0), 0);
    const max = qs.reduce((a,q)=>a+Math.max(...q.options.map(o=>o.score)), 0);
    return { earned, max, pct: max>0 ? Math.round((earned/max)*100) : 0 };
  };

  const weakPoints = questions
    .map(q => ({ q, score: answers[q.id]??0, max: Math.max(...q.options.map(o=>o.score)) }))
    .filter(item => item.score < item.max)
    .sort((a,b) => (a.score/a.max) - (b.score/b.max))
    .slice(0,3);

  const catRatios = {};
  questions.forEach(q => {
    const ans = answers[q.id] ?? 0;
    const max = Math.max(...q.options.map(o=>o.score));
    if (!catRatios[q.category]) catRatios[q.category] = { total:0, max:0 };
    catRatios[q.category].total += ans;
    catRatios[q.category].max += max;
  });
  const worstCat = Object.entries(catRatios)
    .map(([cat,v]) => ({ cat, ratio: v.max>0 ? v.total/v.max : 1 }))
    .sort((a,b) => a.ratio - b.ratio)[0]?.cat || "";
  const subType = getSubType(worstCat);

  const getCatComment = (cat, pct) => {
    if (!config.categoryComments) return null;
    const c = config.categoryComments[cat];
    if (!c) return null;
    if (pct >= 70) return c.high;
    if (pct >= 40) return c.middle;
    return c.low;
  };

  return (
    <div style={wrap}>
      <style>{FONTS}</style>
      <div style={{ width:"100%", maxWidth:540 }}>
        <div style={{ width:"100%", maxWidth:540, background:risk.bg, border:`2.5px solid ${risk.border}`, boxShadow:`4px 6px 0px ${risk.border}`, borderRadius:24, padding:"28px 24px", textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:48, marginBottom:8 }}>{risk.emoji}</div>

          {/* サブ型（弱点の正体） */}
          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:13, color:"#6b7280", fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:4 }}>あなたの危機の正体</div>
            <div style={{ fontSize:32, fontWeight:900, fontFamily:"'Yomogi',cursive", lineHeight:1.1, color:risk.color }}>
              {subType.emoji} {subType.name}
            </div>
          </div>

          <div style={{ marginBottom:8 }}>
            <div style={{ fontSize:13, color:"#6b7280", fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:4 }}>診断ランク</div>
            <div style={{ display:"flex", alignItems:"baseline", justifyContent:"center", gap:8 }}>
              <div style={{ fontSize:44, fontWeight:900, color:risk.color, fontFamily:"'Yomogi',cursive", lineHeight:1 }}>{getLineType(totalScore, TOTAL_MAX)}</div>
              <div style={{ background:risk.color, color:"#fff", fontSize:13, fontWeight:800, fontFamily:"'M PLUS Rounded 1c',sans-serif", borderRadius:20, padding:"3px 12px" }}>{getPercentile(totalScore, TOTAL_MAX)}</div>
            </div>
          </div>

          <div style={{ background:"rgba(255,255,255,0.7)", borderRadius:16, padding:"10px 20px", marginBottom:10, display:"inline-block" }}>
            <div style={{ fontSize:11, color:"#6b7280", fontFamily:"'M PLUS Rounded 1c',sans-serif", marginBottom:2 }}>🏠 住まう年齢</div>
            <div style={{ fontSize:36, fontWeight:800, color:risk.color, fontFamily:"'Yomogi',cursive", lineHeight:1 }}>{calcSumaiAge(totalScore, TOTAL_MAX)}<span style={{ fontSize:18 }}>歳</span></div>
          </div>

          <div style={{ fontSize:18, fontWeight:800, color:risk.color, fontFamily:"'Yomogi',cursive", marginBottom:6 }}>{risk.label}</div>
          <div style={{ fontSize:13, color:"#6b7280", marginBottom:8, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>{totalScore} / {TOTAL_MAX}点</div>
          <p style={{ fontSize:14, color:"#374151", lineHeight:1.7 }}>{risk.desc}</p>
        </div>

        <LineBanner score={totalScore} totalMax={TOTAL_MAX} subType={subType} />

        {weakPoints.length > 0 && (
          <div style={{ ...card, marginBottom:20, border:"2.5px solid #fcd34d", boxShadow:"4px 6px 0px #fcd34d", background:"#fefce8" }}>
            <h3 style={{ fontFamily:"'Yomogi',cursive", fontSize:17, color:"#92400e", marginBottom:14 }}>⚠️ 優先確認事項</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {weakPoints.map((item,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10, background:"#fff", borderRadius:12, padding:"10px 14px", border:"1.5px solid #fde68a" }}>
                  <span style={{ fontSize:15, fontWeight:800, color:"#d97706", minWidth:22, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>{"①②③"[i]}</span>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:"#1f2937", fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>{item.q.text}</div>
                    <div style={{ fontSize:11, color:"#9ca3af", marginTop:2, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>{item.q.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ ...card, marginBottom:20 }}>
          <h3 style={{ fontFamily:"'Yomogi',cursive", fontSize:18, color:accent, marginBottom:16 }}>📊 カテゴリ別の結果</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            {CATEGORIES.map(cat=>{
              const {earned,max,pct}=getCatScore(cat);
              const q0=questions.find(q=>q.category===cat);
              const comment=getCatComment(cat,pct);
              return (
                <div key={cat}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:13, color:"#374151", fontWeight:700 }}>{q0?.emoji} {cat}</span>
                    <span style={{ fontSize:13, color:"#6b7280" }}>{earned}/{max}点</span>
                  </div>
                  <ScoreBar pct={pct}/>
                  {comment && (
                    <div style={{ marginTop:8, fontSize:12, color: pct>=70?"#15803d":pct>=40?"#92400e":"#dc2626", background: pct>=70?"#f0fdf4":pct>=40?"#fefce8":"#fef2f2", borderRadius:8, padding:"7px 10px", lineHeight:1.6, fontFamily:"'M PLUS Rounded 1c',sans-serif" }}>
                      {pct>=70?"✅ ":pct>=40?"💡 ":"⚠️ "}{comment}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <DaikoCTA />
        <button onClick={restart} style={{ width:"100%", maxWidth:540, padding:"12px", background:"#fff", color:accent, borderRadius:14, border:`2px solid ${accentBorder}`, fontSize:14, fontWeight:700, fontFamily:"'M PLUS Rounded 1c',sans-serif", cursor:"pointer" }}>🔄 もう一度診断する</button>
      </div>
    </div>
  );
}
