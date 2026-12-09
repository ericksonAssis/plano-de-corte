import test from 'node:test';import assert from 'node:assert/strict';import {fit,valid} from '../js/geometry.js';
const s={W:1850,H:2750,K:3,C:1375,center:true,active:0,placed:[],settings:{auto:true,snap:true,remember:true,tolerance:30}};
const t={id:1,l:800,w:450,last:0,locked:false};
test('rotaciona em região baixa',()=>{const n={...s,center:false,H:500};const p=fit(t,{x:400,y:225},n);assert.equal(p.ok,true);assert.equal(p.rot,1)});
test('respeita bloqueio',()=>assert.equal(fit({...t,locked:true},{x:400,y:225},{...s,center:false,H:500}).ok,false));
test('rejeita cruzamento central',()=>assert.equal(valid({x:0,y:1000,w:450,h:800,b:0},s),false));
test('respeita perda de corte',()=>{const p={x:0,y:0,w:450,h:800,b:0};const n={...s,placed:[p]};assert.equal(valid({...p,x:452},n),false);assert.equal(valid({...p,x:453},n),true)});
test('preserva orientação válida',()=>assert.equal(fit(t,{x:225,y:400},s).rot,0));

test('divisão independente por chapa',()=>{
 const s={W:1850,H:2750,K:3,C:1375,cuts:[1000,1500],center:true,placed:[]};
 const p={x:0,y:900,w:450,h:200,b:0};
 assert.equal(valid(p,s),false);
 assert.equal(valid({...p,b:1},s),true);
});
