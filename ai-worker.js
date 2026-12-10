importScripts('engine.js');
self.onmessage=e=>{const {id,b,h,level,bag,opp,opening}=e.data;try{const r=Qwirkle.chooseMove(new Map(b),h,level,bag,opp,opening);self.postMessage({id,result:r?{m:[...r.m],score:r.score}:null})}catch(err){self.postMessage({id,error:String(err)})}};
