function move(s,action){
 const {last,now,held}=s
 if(action==='issue'&&last<999)return {...s,last:last+1}
 if(action==='next'&&now===0&&s.cursor<last)return {...s,cursor:s.cursor+1,now:s.cursor+1}
 if(action==='finish'&&now)return {...s,now:0,done:s.done+1}
 if(action==='hold'&&now)return {...s,now:0,held:held.concat(now)}
 if(action==='recall'&&!now&&held.length)return {...s,now:held[0],held:held.slice(1)}
 return s
}
const empty={last:0,cursor:0,now:0,held:[],done:0}
if(typeof module!=='undefined')module.exports={move,empty}
