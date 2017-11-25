(function(){
var em=["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼"],cards,fl,mt,mv,lk;
function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function init(){cards=sh(em.concat(em));mt=0;mv=0;fl=[];lk=false;$("#mv").text("0");$("#pr").text("0");
var b=$("#board").empty();for(var i=0;i<cards.length;i++){$("<div>").addClass("card").attr("data-i",i).attr("data-e",cards[i]).text("?").appendTo(b)}}
$(document).on("click",".card",function(){if(lk)return;var $c=$(this);if($c.hasClass("flipped")||$c.hasClass("matched"))return;
$c.addClass("flipped").text($c.data("e"));fl.push($c);
if(fl.length===2){mv++;$("#mv").text(mv);lk=true;
if(fl[0].data("e")===fl[1].data("e")){fl[0].addClass("matched");fl[1].addClass("matched");mt++;$("#pr").text(mt);fl=[];lk=false;
if(mt===em.length)setTimeout(function(){alert("Won in "+mv+" moves!")},300)}
else{setTimeout(function(){fl[0].removeClass("flipped").text("?");fl[1].removeClass("flipped").text("?");fl=[];lk=false},800)}}});
$("#rst").on("click",init);init()})();
