(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GasLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function mixture(rawMoles,total){
  const parts=String(rawMoles).split('\n').map(l=>l.trim()).filter(Boolean);
  if(parts.length<2)throw Error('أدخل غازين على الأقل، كل كمية في سطر.');
  const P=num(total,'الضغط الكلي');
  if(P<=0)throw Error('الضغط الكلي يجب أن يكون أكبر من صفر.');
  const amounts=parts.map((line,i)=>{
    const tok=line.replace(/[\u060c;]/g,' ').split(/\s+/).filter(Boolean);
    if(tok.length!==1)throw Error('السطر '+(i+1)+': اكتب عدد المولات وحده.');
    const n=num(tok[0],'عدد المولات');
    if(n<=0)throw Error('السطر '+(i+1)+': عدد المولات يجب أن يكون أكبر من صفر.');
    return n;
  });
  const sum=amounts.reduce((a,b)=>a+b,0);
  return {amounts,sum,fractions:amounts.map(n=>n/sum),partials:amounts.map(n=>n/sum*P),pressure:P};
}
function overWater(total,vapour){
  const T=num(total,'الضغط الكلي'),V=num(vapour,'ضغط بخار الماء');
  if(T<=0)throw Error('الضغط الكلي يجب أن يكون أكبر من صفر.');
  if(V<0)throw Error('ضغط بخار الماء لا يكون سالبًا.');
  if(V>=T)throw Error('ضغط بخار الماء يجب أن يكون أقل من الضغط الكلي.');
  return {dry:T-V,water:V,total:T};
}
function fromMass(m1,M1,m2,M2,total){
  const G1=num(m1,'كتلة الغاز الأول'),W1=num(M1,'الكتلة المولية للأول'),G2=num(m2,'كتلة الغاز الثاني'),W2=num(M2,'الكتلة المولية للثاني'),P=num(total,'الضغط الكلي');
  if(G1<=0||G2<=0)throw Error('كتلة كل غاز يجب أن تكون أكبر من صفر.');
  if(W1<=0||W2<=0)throw Error('الكتلة المولية يجب أن تكون أكبر من صفر.');
  if(P<=0)throw Error('الضغط الكلي يجب أن يكون أكبر من صفر.');
  const n1=G1/W1,n2=G2/W2,sum=n1+n2,x1=n1/sum,x2=n2/sum;
  return {n1,n2,sum,x1,x2,p1:x1*P,p2:x2*P,pressure:P};
}
return {mixture,overWater,fromMass,fmt};
}));
