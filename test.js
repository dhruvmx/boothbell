const {move,empty}=require('./model'),assert=require('node:assert/strict')
let n=0
function walk(s,d){
 n++;assert.equal(s.last,s.done+Number(!!s.now)+s.held.length+s.last-s.cursor)
 assert(s.last>=s.cursor&&s.now<=s.cursor&&!s.held.includes(s.now)&&new Set(s.held).size===s.held.length)
 if(d)for(const a of ['issue','next','finish','hold','recall'])walk(move(s,a),d-1)
}
walk(empty,8);console.log(n,'states visited')
