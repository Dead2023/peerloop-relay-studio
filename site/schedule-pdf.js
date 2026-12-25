"use strict";function makeSchedulePdf(L,y,C=[]){const p=["<< /Type /Catalog /Pages 2 0 R >>","","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];const u=[];const d=document.createElement("canvas").getContext("2d");const T="0.07 0.16 0.23",g="0.02 0.40 0.36",P="0.29 0.37 0.43";const S=(t,e)=>(e?"bold ":"")+t+"px Arial, sans-serif";let i=[];function m(t,e,s,n,o){i.push(o+" rg "+[t,792-e-n,s,n].join(" ")+" re f")}function f(t,e,s,n,o=false,a=T){if(/^[ -~]*$/.test(t)){const x=t.replace(/[()\\]/g,"\\$&");i.push(`BT /${o?"B":"R"} ${n} Tf ${a} rg ${e} ${792-s} Td (${x}) Tj ET`);return}const c=document.createElement("canvas");d.font=S(n,o);const l=Math.ceil(d.measureText(t).width)+4,R=n*2;c.width=l*3;c.height=R*3;const h=c.getContext("2d");h.scale(3,3);h.fillStyle="white";h.fillRect(0,0,l,R);h.font=d.font;h.fillStyle="#12293b";h.fillText(t,2,n*1.35);const D=atob(c.toDataURL("image/jpeg",.97).split(",")[1]);const O=Array.from(D,x=>x.charCodeAt(0).toString(16).padStart(2,"0")).join("");i.push(`q ${l} 0 0 ${R} ${e-2} ${792-s-n*.65} cm
BI /W ${c.width} /H ${c.height} /CS /RGB /BPC 8 /F [/AHx /DCT] ID
${O}>
EI Q`)}function $(t,e,s,n=false){d.font=S(s,n);const o=[];let a="";for(const c of t.replace(/\s+/g," ").trim()){if(d.measureText(a+c).width>e-5){const l=a.lastIndexOf(" ");o.push(l>0?a.slice(0,l):a);a=l>0?a.slice(l+1):""}a+=c}return[...o,a]}const b=[44,149,283,426];const j=$(L,525,19,true);let r;function B(){i=[];u.push(i);m(36,33,540,3,g);f("PEERLOOP    /    FINALIZED SCHEDULE",40,59,10,true,g);f(y.length+" confirmed",480,59,10,true,g);j.forEach((t,e)=>f(t,40,91+e*26,19,true));r=108+(j.length-1)*26;m(36,r,540,26,T);["TIME","MENTOR","LEARNER","TOPIC"].forEach((t,e)=>f(t,b[e],r+17,9,true,"1 1 1"));r+=26}B();const A=C.map(t=>({mentor:t,date:"",time:"-",learner:"No assigned learners",topic:"-"}));for(const t of[...y,...A]){const e=[t.date?[t.date,t.time]:[t.time],$(t.mentor,124,10,true),$(t.learner,133,10),$(t.topic,139,10)];const s=16+Math.max(...e.map(n=>n.length))*15;if(r+s>731)B();e.forEach((n,o)=>n.forEach((a,c)=>f(a,b[o],r+18+c*15,10,o===1,o===0?g:T)));r+=s;m(36,r,540,.6,"0.81 0.86 0.87")}const I=[];u.forEach((t,e)=>{i=t;m(36,744,540,1,g);f(C.length?"Confirmed bookings and available mentors":"Confirmed bookings only",40,763,9,false,P);f("Page "+(e+1)+" of "+u.length,504,763,9,false,P);const s=i.join("\n")+"\n";const n=p.push(`<< /Length ${s.length} >>
stream
${s}endstream`);const o=p.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792]
/Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents ${n} 0 R >>`);I.push(o+" 0 R")});p[1]=`<< /Type /Pages /Count ${u.length} /Kids [${I.join(" ")}] >>`;let E="%PDF-1.4\n",F="0000000000 65535 f \n";p.forEach((t,e)=>{F+=String(E.length).padStart(10,"0")+" 00000 n \n";E+=`${e+1} 0 obj
${t}
endobj
`});const w=p.length+1;return E+`xref
0 ${w}
${F}trailer
<< /Size ${w} /Root 1 0 R >>
startxref
${E.length}
%%EOF
`}
