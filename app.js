// SafaShield: on-device Naive Bayes + transparent heuristics. No network calls.
const TRAINING = [
 // scam (English)
 ["URGENT your bank account has been locked verify now click link enter password",1],
 ["Congratulations you won a free iPhone claim your prize pay shipping fee now",1],
 ["Your package is held pay customs fee at this link immediately",1],
 ["Send the verification code we just sent you to confirm your account",1],
 ["Double your money crypto investment guaranteed profit send bitcoin now",1],
 ["IRS tax refund pending confirm your social security number and bank details",1],
 ["Your account will be deleted in 24 hours login here to keep it",1],
 ["Dear customer unusual activity detected verify identity password otp",1],
 ["You have been selected for a cash reward transfer fee required claim",1],
 ["Work from home earn 500 dollars daily no experience send registration fee",1],
 // scam (Arabic)
 ["عاجل تم إيقاف حسابك البنكي تحقق الآن من الرابط وأدخل كلمة المرور",1],
 ["مبروك ربحت جائزة كبيرة ادفع رسوم الشحن الآن لاستلام الجائزة",1],
 ["أرسل كود التحقق الذي وصلك لتأكيد حسابك فورا",1],
 ["طردك محتجَز ادفع رسوم الجمارك من هذا الرابط مباشرة",1],
 ["حوّل مبلغ الآن وسيتم مضاعفة أموالك ربح مضمون",1],
 ["سيتم حذف حسابك خلال ساعات سجل دخولك من الرابط",1],
 // legitimate (English)
 ["Hi your appointment is confirmed for tomorrow at 10 am see you then",0],
 ["Your order has shipped and will arrive on Thursday track in the app",0],
 ["Reminder class starts at nine bring your notebook and homework",0],
 ["Thanks for your payment your receipt is available in your account",0],
 ["Meeting moved to three pm please review the attached agenda",0],
 ["Happy birthday hope you have a wonderful day with family",0],
 ["Your library book is due next week renew online if needed",0],
 ["The team lunch is on Friday let us know if you can join",0],
 // legitimate (Arabic)
 ["تذكير موعدك غدا الساعة العاشرة صباحا نراك هناك",0],
 ["تم شحن طلبك وسيصل يوم الخميس تابع من التطبيق",0],
 ["تبدأ الحصة الساعة التاسعة أحضر كتابك وواجبك",0],
 ["شكرا لك إيصال الدفع متاح في حسابك",0],
 ["كل عام وأنت بخير أتمنى لك يوما سعيدا مع العائلة",0],
 ["اجتماع الفريق يوم الجمعة أخبرنا إن كنت ستأتي",0],
];
function tokens(t){return t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").split(/\s+/).filter(w=>w.length>1)}
function train(data){const counts=[{},{}],totals=[0,0],docs=[0,0],vocab=new Set();
 for(const [text,label] of data){docs[label]++;for(const w of tokens(text)){vocab.add(w);counts[label][w]=(counts[label][w]||0)+1;totals[label]++}}
 return {counts,totals,docs,vocab}}
const MODEL=train(TRAINING);
function mlProbability(text){let log=[Math.log(MODEL.docs[0]/TRAINING.length),Math.log(MODEL.docs[1]/TRAINING.length)];
 for(const w of tokens(text)){if(!MODEL.vocab.has(w))continue;for(let c=0;c<2;c++)log[c]+=Math.log(((MODEL.counts[c][w]||0)+1)/(MODEL.totals[c]+MODEL.vocab.size))}
 const m=Math.max(...log),e=log.map(x=>Math.exp(x-m));return e[1]/(e[0]+e[1])}
const RULES=[
 {re:/https?:\/\/\S*(bit\.ly|tinyurl|t\.co|rb\.gy|cutt\.ly)\S*/i,w:.22,why:"Uses a shortened link that hides the real destination."},
 {re:/https?:\/\/\d{1,3}(\.\d{1,3}){3}/,w:.25,why:"Link goes to a raw IP address instead of a named website."},
 {re:/(urgent|immediately|act now|within \d+ (hours|minutes)|عاجل|فورا|فوراً|الآن|مباشرة)/i,w:.14,why:"Creates urgency so you act before thinking."},
 {re:/(password|otp|verification code|pin code|كلمة المرور|كود التحقق|رمز التحقق)/i,w:.22,why:"Asks for a password or verification code — real companies never ask for these."},
 {re:/(won|winner|prize|reward|free iphone|ربحت|جائزة|مبروك.*ربح)/i,w:.18,why:"Prize/reward bait, a classic lure."},
 {re:/(pay|fee|transfer|send money|bitcoin|ادفع|حوّل|رسوم)/i,w:.14,why:"Asks you to pay or transfer money."},
 {re:/(account (is )?(locked|suspended|deleted)|تم إيقاف حسابك|حذف حسابك|إيقاف حسابك)/i,w:.18,why:"Threatens account lock/deletion to scare you into clicking."},
 {re:/(bank|irs|customs|delivery|البنكي|الجمارك|طردك)/i,w:.08,why:"Impersonates a bank, authority, or delivery service."},
 {re:/https?:\/\/[^\s]*(@|%40)/i,w:.2,why:"Link contains a trick (@) that can disguise the real site."},
];
function analyze(text){const ml=mlProbability(text);let score=ml*.65;const reasons=[];
 if(ml>.6)reasons.push(`The language model recognises scam-like wording (${Math.round(ml*100)}% scam-like).`);
 else if(ml<.35)reasons.push(`The language model finds the wording similar to ordinary messages (${Math.round(ml*100)}% scam-like).`);
 for(const r of RULES)if(r.re.test(text)){score+=r.w;reasons.push(r.why)}
 score=Math.max(0,Math.min(.99,score));
 const verdict=score>=.65?"🚨 Likely a scam":score>=.4?"⚠️ Suspicious — be careful":"✅ Probably safe";
 const actions=score>=.4?["Do not click links or reply.","Never share codes, passwords, or card details.","Contact the company via its official app/website or the number on your card.","Report/block the sender, then delete the message."]
 :["Still check the sender if it asks for anything unusual.","Open apps/websites yourself instead of using links in messages."];
 return {score,ml,verdict,reasons,actions}}
if(typeof module!=="undefined")module.exports={analyze,mlProbability};
if(typeof document!=="undefined"){
 const SAMPLES={scam:"URGENT: Your bank account has been locked! Verify now at http://bit.ly/secure-login and enter your password and verification code within 24 hours.",
 arabic:"عاجل: تم إيقاف حسابك البنكي. تحقق الآن من الرابط وأرسل كود التحقق فورا لاستعادة حسابك.",
 safe:"Hi, your appointment is confirmed for tomorrow at 10 am. See you then!"};
 document.querySelectorAll("[data-sample]").forEach(b=>b.onclick=()=>{document.getElementById("msg").value=SAMPLES[b.dataset.sample];check()});
 document.getElementById("check").onclick=check;
 function check(){const text=document.getElementById("msg").value.trim();if(!text)return;
  const r=analyze(text),pct=Math.round(r.score*100),color=r.score>=.65?"#e5484d":r.score>=.4?"#f5a524":"#30a46c";
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("pct").textContent=pct+"%";
  document.getElementById("gauge").style.background=`conic-gradient(${color} ${pct}%,#ffffff22 0)`;
  document.getElementById("verdict").textContent=r.verdict;
  document.getElementById("summary").textContent=`Scam risk score ${pct}% (language model + security checks, computed on this device).`;
  document.getElementById("reasons").innerHTML=r.reasons.map(x=>`<li>${x}</li>`).join("")||"<li>No strong scam signals found.</li>";
  document.getElementById("actions").innerHTML=r.actions.map(x=>`<li>${x}</li>`).join("");
  document.getElementById("result").scrollIntoView({behavior:"smooth"})}
}
