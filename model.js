'use strict';
const Campus=(()=>{
const docs=[
{id:'r1',title:'旅費申請の手引き',kind:'規程',owner:'事務局・経理',version:'v3.2',updated:'2031-04-01',path:'規程 / 経理 / 旅費申請',scope:'all',text:'第4条（架空） 出張の申請は出発日の5営業日前までに提出する。第5条（架空） 出張終了後10営業日以内に領収書と報告書を提出する。',keys:['旅費','出張','領収書','精算']},
{id:'r2',title:'教務委員会 4月議事資料',kind:'会議資料',owner:'教務委員会',version:'v2',updated:'2031-04-14',path:'委員会 / 教務 / 4月会議',scope:'teaching',text:'議題2（架空） 次期授業計画を4月18日までに教員が確認する。変更がある人のみ修正案を回答。',keys:['教務','授業','シラバス']},
{id:'r3',title:'研究費中間報告の案内',kind:'通知',owner:'研究委員会',version:'v1',updated:'2031-04-12',path:'委員会 / 研究 / 中間報告',scope:'research',text:'項目1（架空） 対象研究者は4月22日までに研究費中間報告を提出。',keys:['研究費','報告','研究']},
{id:'r4',title:'施設点検のお知らせ',kind:'通知',owner:'施設課',version:'v1',updated:'2031-04-10',path:'全体連絡 / 施設',scope:'all',text:'4月24日に施設点検を予定。個別回答は不要。',keys:['施設','点検']},
{id:'r5',title:'図書館利用案内',kind:'規程',owner:'図書館',version:'v2',updated:'2031-04-01',path:'規程 / 図書館',scope:'all',text:'施設予約は窓口へ確認。架空デモのため実際の連絡先はありません。',keys:['図書','予約']}
];
const tasks=[
{id:'t1',doc:'r1',title:'出張前の旅費申請を準備',group:'事務局・経理',due:'2031-04-15',action:true,read:false,done:false,reason:'あなたが申請者 · 期限が近い'},
{id:'t2',doc:'r2',title:'授業計画の変更有無を確認',group:'教務委員会',due:'2031-04-18',action:true,read:false,done:false,reason:'対象教員 · 変更がある場合のみ回答'},
{id:'t3',doc:'r3',title:'研究費中間報告を提出',group:'研究委員会',due:'2031-04-22',action:true,read:true,done:false,reason:'対象研究者 · 提出が必要'},
{id:'t4',doc:'r4',title:'施設点検について',group:'施設課',due:'2031-04-24',action:false,read:false,done:false,reason:'全員宛 · 返信不要'},
{id:'t5',doc:'r5',title:'図書館利用案内の更新',group:'図書館',due:'',action:false,read:true,done:false,reason:'参考情報 · 返信不要'}];
const can=(d,role)=>d.scope==='restricted'?role==='staff':d.scope==='all'||role==='faculty'||role==='staff'||role===d.scope;
const visible=(role)=>docs.filter(d=>can(d,role));
const search=(q,role)=>{q=q.trim();if(!q)return visible(role).filter(d=>d.scope!=='restricted');return visible(role).filter(d=>d.scope!=='restricted'&&[d.title,d.path,d.owner,d.version,...d.keys].some(s=>q.includes(s)||s.includes(q)))};
const taskList=(all,role,mode='action',group='all')=>all.filter(t=>visible(role).some(d=>d.id===t.doc)&&(group==='all'||t.group===group)&&(mode==='action'?t.action&&!t.done:mode==='unread'?!t.read:mode==='done'?t.done:true)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
const answer=(q,role)=>{const matches=search(q,role);if(!q.trim()||matches.length!==1)return {text:matches.length?'候補が複数あります。資料名または対象業務を指定してください。':'根拠となる公開範囲の資料が見つかりません。回答は保留します。',matches};let d=matches[0];return {text:d.text,matches:[d]}};
function register({kind,scope,notice},role){if(role!=='staff'||!['all','teaching','research','restricted'].includes(scope)||!['教授会資料','全学規程','全学通知','人事ZIPダミー'].includes(kind)||(kind==='人事ZIPダミー'&&scope!=='restricted'))return null;let i=docs.length+1;let d={id:'d'+i,title:kind+'（架空）',kind:'資料',owner:'架空事務局',version:'v'+i,updated:'2031-04-15',path:'登録資料 / '+kind,scope,text:scope==='restricted'?'機密扱いの架空ダミーです。AI利用不可。':'架空資料の内容：対象者は必要に応じて4月25日までに確認する。',keys:[kind]};docs.push(d);return {doc:d,task:scope==='restricted'?null:{id:'n'+i,doc:d.id,title:d.title+'の更新',group:'架空事務局',due:'2031-04-25',action:notice==='action',read:false,done:false,reason:notice==='action'?'対象者 · 確認を求められています':'対象者 · 情報共有のみ'}}}
// Fixed, fictional procedure templates; no actual university forms or personal data.
const requestTemplates=[
{id:'travel',title:'出張・旅費申請',owner:'経理担当',detail:'架空学会出張・2031年4月23日。旅費申請の手引きに基づく確認用。',doc:'r1'},
{id:'class',title:'休講・補講日程の申請',owner:'教務担当',detail:'架空授業の4月19日から4月26日への振替。学生通知は実行しない。',doc:'r2'},
{id:'room',title:'授業教室の変更申請',owner:'施設担当',detail:'架空教室Bへの変更希望。実際の教室予約は行わない。',doc:'r4'},
{id:'research',title:'研究費中間報告',owner:'研究担当',detail:'架空の中間報告テンプレート提出。実際の会計登録なし。',doc:'r3'}];
const teacherRoles=['faculty','teaching','research'];
const eligible=(role,template)=>teacherRoles.includes(role)&&visible(role).some(d=>d.id===template.doc);
function submitRequest(list,role,templateId){
 const t=requestTemplates.find(t=>t.id===templateId);
 if(!t||!eligible(role,t)||list.some(r=>r.role===role&&r.template===templateId&&r.status==='submitted'))return null;
 const row={id:'Q'+String(list.length+1).padStart(3,'0'),role,template:templateId,status:'submitted',history:['教員から申請（架空）']};
 list.push(row);return row;
}
const visibleRequests=(list,role)=>list.filter(r=>role==='staff'||r.role===role);
function reviewRequest(list,role,id,decision){
 const r=list.find(x=>x.id===id);
 if(role!=='staff'||!r||r.status!=='submitted'||!['approved','returned'].includes(decision))return false;
 r.status=decision;r.history.push(decision==='approved'?'職員確認・承認（架空）':'職員差し戻し：日程・必要書類を再確認（架空）');return true;
}
function resubmitRequest(list,role,id){const r=list.find(x=>x.id===id);
 if(!r||r.role!==role||!teacherRoles.includes(role)||r.status!=='returned')return false;
 r.status='submitted';r.history.push('教員から修正版を再提出（架空）');return true;}
return {docs,tasks,can,visible,search,taskList,answer,register,requestTemplates,eligible,submitRequest,visibleRequests,reviewRequest,resubmitRequest};
})();
if(typeof module!=='undefined')module.exports=Campus;
