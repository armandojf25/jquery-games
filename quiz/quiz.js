(function(){
var qs=[{q:"What does HTML stand for?",o:["Hyper Text Markup Language","High Tech Modern Language","Home Tool Markup Language","Hyperlinks Text Mark Language"],a:0},{q:"Which language styles web pages?",o:["HTML","JQuery","CSS","XML"],a:2},{q:"Year JavaScript was created?",o:["1990","1995","2000","1989"],a:1},{q:"CSS stands for?",o:["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","Colorful Style Sheets"],a:1},{q:"NOT a JS framework?",o:["React","Angular","Django","Vue"],a:2},{q:"PHP stands for?",o:["Personal Home Page","PHP: Hypertext Preprocessor","Private Host Page","Public HTML Processor"],a:1},{q:"SQL stands for?",o:["Strong Question Language","Structured Query Language","Simple Query Listing","Standard Quality Language"],a:1},{q:"Who developed MySQL?",o:["Microsoft","Oracle","Google","Apple"],a:1}];
var cur=0,sc=0,dn=false;
function show(){dn=false;$("#pg").text("Q "+(cur+1)+"/"+qs.length);$("#q").text(qs[cur].q);var $o=$("#o").empty();for(var i=0;i<qs[cur].o.length;i++){$("<div>").addClass("opt").attr("data-i",i).text(qs[cur].o[i]).appendTo($o)}}
$(document).on("click",".opt",function(){if(dn)return;dn=true;var s=$(this).data("i"),c=qs[cur].a;
if(s===c){$(this).addClass("ok");sc++}else{$(this).addClass("no");$('.opt[data-i="'+c+'"]').addClass("ok")}
setTimeout(function(){cur++;if(cur<qs.length)show();else{$("#qb").hide();$("#pg").hide();$("#rt").text("Score: "+sc+"/"+qs.length);$("#res").show()}},1000)});
$("#ag").on("click",function(){cur=0;sc=0;$("#res").hide();$("#qb").show();$("#pg").show();show()});
show()})();
