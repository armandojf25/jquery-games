(function(){
var c=document.getElementById("game"),ctx=c.getContext("2d"),g=20,s=[{x:200,y:200}],f={x:0,y:0},dx=g,dy=0,sc=0,over=false,sp=100,lp;
function pf(){f.x=Math.floor(Math.random()*(c.width/g))*g;f.y=Math.floor(Math.random()*(c.height/g))*g}
function draw(){
if(over)return;var h={x:s[0].x+dx,y:s[0].y+dy};
if(h.x<0||h.x>=c.width||h.y<0||h.y>=c.height){end();return}
for(var i=0;i<s.length;i++){if(s[i].x===h.x&&s[i].y===h.y){end();return}}
s.unshift(h);
if(h.x===f.x&&h.y===f.y){sc+=10;$("#score").text("Score: "+sc);pf()}else{s.pop()}
ctx.fillStyle="#000";ctx.fillRect(0,0,c.width,c.height);
ctx.fillStyle="#e94560";ctx.fillRect(f.x,f.y,g-2,g-2);
for(var j=0;j<s.length;j++){ctx.fillStyle=j===0?"#4ecca3":"#36a88a";ctx.fillRect(s[j].x,s[j].y,g-2,g-2)}
}
function end(){over=true;clearInterval(lp);$("#go").show()}
function start(){s=[{x:200,y:200}];dx=g;dy=0;sc=0;over=false;$("#score").text("Score: 0");$("#go").hide();pf();clearInterval(lp);lp=setInterval(draw,sp)}
$(document).on("keydown",function(e){
if(over&&e.keyCode===32){start();return}
if(e.keyCode===37&&dx===0){dx=-g;dy=0}else if(e.keyCode===38&&dy===0){dx=0;dy=-g}
else if(e.keyCode===39&&dx===0){dx=g;dy=0}else if(e.keyCode===40&&dy===0){dx=0;dy=g}
});
pf();lp=setInterval(draw,sp);
})();
