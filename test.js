const {analyze}=require('./app.js');
const cases=[
 ["URGENT bank account locked verify http://bit.ly/x enter password and verification code now",.65],
 ["عاجل تم إيقاف حسابك البنكي أرسل كود التحقق فورا",.65],
 ["Congratulations you won a free iPhone claim prize pay shipping fee",.65],
 ["Hi your appointment is confirmed tomorrow at 10 am see you then",0],
 ["تذكير موعدك غدا الساعة العاشرة صباحا",0],
];
let fail=0;for(const [t,min] of cases){const r=analyze(t);const ok=min?r.score>=min:r.score<.4;console.log(ok?'PASS':'FAIL',Math.round(r.score*100)+'%',r.verdict,'—',t.slice(0,50));if(!ok)fail++}
process.exit(fail?1:0);
