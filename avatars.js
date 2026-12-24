// Flat pebble icons for profiles and cards. The drawings follow the avatar set; small sizes get larger eyes and fewer marks.
const flatPebble=(()=>{
const P=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>',C=(c,x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
R=(c,x,y,w,h,r,turn='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"'+(turn&&' transform="rotate('+turn+')"')+'/>',
O=(c,x,y,rx,ry,a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+a+' '+x+' '+y+')" fill="'+c+'"/>',
move=(x,y,s)=>'<g transform="translate('+x+' '+y+')'+(s?' scale('+s+')':'')+'">'+'@</g>',put=(g,s)=>g.replace('@',s);
// Body, marks left out of the small size, eyes, and where a hat rests: shift x, shift y, width.
const bodies=[
 {body:P('#F7E6C7','M7.5 60C7.5 43 20 35 35 34C55 32 73 33 84 44C95 54 95 67 86 77C78 86 61 87 47 87C31 87 8 82 7.5 60Z')+P('#ECC997','M10.2 48.3Q11.8 44.9 16 41.2C27 37 36 47 47 47C62 47 74 64 92 63L91 68C72 68 61 52 47 52C32 52 28 41 10.2 48.3Z'),eyes:[42,59,64,58.4]},
 {body:P('#4C6075','M21 34C20 14 29 9 48 8C69 7 75 12 77 31C80 54 83 75 75 85C70 92 60 92 47 92C27 92 24 85 23 71Z')+P('#9AAEBE','M22.4 58C41 58 60 77 79.1 74.5L78 79.3C54 80 39 64 22.7 63Z'),eyes:[41.3,48,62.7,48],tiny:[40.25,48,63.75,48]},
 {body:P('#E7AC5A','M8 68C8 58 12 48 17 39C26 23 48 22 71 25C90 27 94 43 86 60C77 80 68 88 43 88C19 88 7 83 8 68Z'),marks:P('#F1C07F','M9 62Q11 52 18 52L24 53Q28 54 27 57Q26 59 20 58Q14 57 9 62Z'),eyes:[43,55,65,54.1]},
 {body:P('#404251','M14 50C17 31 40 30 66 33C79 34 89 40 89 57C89 76 74 90 49 90C24 90 8 79 14 50Z'),eyes:[42,57,64,56.3]},
 {body:P('#DF8F68','M7 60C6 46 19 37 36 36C57 34 74 36 85 47C97 59 94 74 79 82C65 90 39 91 23 83C14 79 8 71 7 60Z')+O('#FFC797',24,46,4.5,2.25,-29)+O('#FFC797',79,48,4.2,2.1,31)+O('#FFC797',27,75,4.7,2.3,19),marks:O('#FFC797',62,82,4.6,2.15,-12)+O('#FFC797',81,71,4.6,2.15,-35),eyes:[42,60,64,59.55]},
 {body:P('#8CA6A2','M8 57C9 41 16 31 34 28C55 24 81 28 89 42C98 60 86 78 67 81C38 87 7 83 8 57Z')+P('#A4C83B','M11 43C13 27 29 20 49 19C72 18 84 27 88 37Z'),eyes:[42,55,64,54.25]},
 {body:P('#EDB5AE','M9 59C8 44 22 35 39 34C60 32 77 36 86 48C95 61 91 76 77 83C62 90 38 90 23 82C14 77 9 69 9 59Z')+P('#F8D8D2','M10 66C28 60 40 76 58 73C72 71 80 62 91 64L90 69C78 68 72 77 58 79C40 81 28 66 11 71Z'),eyes:[42,57,64,56.4]},
 {body:P('#F7E6C7','M13 54C13 32 29 17 50 17C72 17 88 33 88 54C88 75 72 90 50 90C28 90 13 75 13 54Z')+P('#ECC997','M13.4 58C30 50 40 66 57 64C70 62 78 53 87.8 57L87 62C76 59 70 68 57 70C40 72 30 56 14.2 63Z'),eyes:[41,53,63,52.4]},
 {body:P('#F7E6C7','M14 35C15 24 24 21 48 21C76 20 84 24 86 36C89 56 88 70 84 80C79 89 66 89 47 89C26 89 17 87 14 77C11 64 12 48 14 35Z')+P('#ECC997','M12.4 60C32 56 48 77 87 71L86.4 76C54 82 34 63 12.7 66Z'),eyes:[41,50,63,49.4]}
];
const inks=[['#F7E6C7','#ECC997'],['#4C6075','#9AAEBE'],['#E7AC5A','#F1C07F'],['#404251','#404251'],['#DF8F68','#FFC797'],['#8CA6A2','#A4C83B'],['#EDB5AE','#F8D8D2'],['#F7E6C7','#ECC997'],['#F7E6C7','#ECC997']],
// The same nine colors as the 3D pebbles, in the flat palette.
dyes=[inks[0],inks[6],inks[4],['#F2CF72','#FFF0BF'],['#A9D9BD','#E3F6E6'],['#A6CBE8','#E2F0FB'],['#C4B3E2','#EBE2F8'],['#ABB5B2','#D9E0DC'],['#4C6075','#9AAEBE']],
paint=(svg,from,to)=>svg.split(from[0]).join(to[0]).split(from[1]).join(to[1]);
// Some hats stand behind the pebble, the rest are worn over it.
const behind={
 0:P('#4D9D28','M48 38Q47 25 51 20L54 23Q51 28 52 39Z')+P('#8BC329','M50 27C47 13 35 8 29 13S33 23 50 27Z')+P('#399F32','M50 27C51 15 63 7 71 13C78 19 62 24 50 27Z'),
 2:C('#FF870E',48,30.3,12.65)+P('#419B37','M47 19C48 10 56 5 63 9C70 14 61 22 47 19Z'),
 4:P('#D99B52','M8 51L93 41Q96 49 78 52L21 57Q8 57 8 51Z')
},over={
 1:O('#C92D21',51,12,4.3,3.1,-8)+P('#F74935','M16 46C13 33 22 19 43 13C64 7 83 15 88 32Q66 31 43 38Q19 46 16 46Z')+P('#D02C22','M18 45C36 36 61 27 83 30C91 31 94 38 89 38C69 33 41 42 22 47Q17 48 18 45Z')+'<g transform="rotate(-9 53 22)">'+R('#FFF2D9',47,18.5,12,6.5,1.7)+'</g>',
 3:P('#FFFDF6','M30 34C17 33 15 17 27 15C29 5 43 2 50 8C58 1 73 5 74 15C86 17 84 33 71 34Z')+P('#EADFCB','M30 29Q50 25 71 29L71 41Q50 37 30 41Z')+P('#FFFDF6','M30 31Q50 27 71 31L71 43Q50 39 30 43Z'),
 4:P('#F7C979','M17 40C20 25 23 18 34 15C45 12 64 10 71 13C79 16 83 28 84 34Z')+P('#6C8030','M16 35C31 29 70 25 82 28L85 37L15 45Z')+P('#FFD18B','M7 51C7 37 50 34 78 34C89 34 95 41 93 45C91 40 60 42 43 44C28 46 9 50 8 54Q7 53 7 51Z'),
 5:C('#FFE3BE',50,11,6.5)+P('#F4793A','M18 40C18 22 32 14 50 14C68 14 82 22 83 39Z')+P('#D95B24','M16 37Q50 27 85 36Q88 37 87 42Q87 46 83 45Q50 38 18 47Q14 47 14 42Q14 38 16 37Z')+R('#FFF2D9',64,35,10,6,1.6,'6 69 38'),
 6:put(move(66,31),[0,1,2,3,4,5].map(i=>O('#FFFFFF',0,-9,5.6,7.4,0).replace('rotate(0 0 -9)','rotate('+i*60+')')).join('')+C('#FFB52B',0,0,5.6)),
 7:P('#FFD55A','M33 39L49 6L68 38Q50 33 33 39Z')+P('#43B4A2','M36.5 32L40 24.5Q51 22 59.5 24L63.7 31Q50 27 36.5 32Z')+P('#F45155','M43.2 18L46 12.3L52.2 11.8L55.8 17.6Q49 16.5 43.2 18Z')+C('#F45155',49,6.5,4.6),
 8:'<path d="M10 60C8 14 92 12 91 58" fill="none" stroke="#28569B" stroke-width="6"/>'+R('#497DCA',2,48,13,27,6)+R('#497DCA',86,47,13,27,6)+R('#FFCA56',5,56,6,11,3)+R('#FFCA56',90,55,6,11,3),
 9:P('#048579','M7 45Q7 37 13 35C30 30 68 28 84 31Q91 32 92 41L92 44C71 41 33 43 8 48Z')+P('#FFFFFF','M7.7 41C27 35 72 33 90.8 36L92 39.2C69 36.5 28 39 7 44Z')+R('#006F61',16.5,32.1,7,14,1.5,'-5 20 39')
};
// Each hat was drawn for one pebble. Elsewhere it moves with the top of the head.
const top=[34,8,24,32,35,19,34,17,21],home={0:0,1:2,2:4,3:0,4:3,5:0,6:0,7:0,8:0,9:5};
function fit(shape,h,id,high){
 if(!shape||home[h]===id)return shape||'';
 if(h===8)return id===1?put(move(18,-14,'.64 1'),shape):shape;
 if(h===9)return id===1?put(move(18.5,-17,'.63 .9'),shape):put(move(id===0||id===6?4:0,id===0||id===6?4.5:0,'.94'),shape);
 // Hats from the reference set cover the head by different amounts.
 const rest={0:34,1:29,2:35,3:34,4:31,5:33,6:34,7:34}[h],slim=id===1,s=slim?.72:1;
 return put(move(slim?50-51*s:0,high?top[id]-rest*s:Math.max(top[id]-rest*s,-7),s),shape)
}
return (who,look,small=false)=>{
 const id=look.shape??who,b=bodies[id]||bodies[0],[x,y,u,v]=small&&b.tiny||b.eyes,r=small?9.55:8.25,q=small?5.2:4.55,wide=small?11.9:10.6,h=look.hat;
 const dye=s=>id===who&&look.tint==null?s:paint(s,inks[id],dyes[look.tint]||inks[who]);
 // Tall pebbles shrink a little so a hat still fits inside the circle.
 const high=top[id]<22&&home[h]!==id&&h>=0&&h!==6&&h<8,wrap=high?['<g transform="translate(12 21.5) scale(.76)">','</g>']:['',''];
 return '<svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+wrap[0]+fit(behind[h],h,id,high)+dye(b.body+(small?'':b.marks||''))+fit(over[h],h,id,high)+
 (look.glasses?R('#FAB52F',x-wide-2.1,(y+v)/2-1.45,u-x+2*wide+4.2,2.9,1.4)+C('#FAB52F',x,y,wide)+C('#FAB52F',u,v,wide):'')+
 C('#FFFFFF',x,y,r)+C('#FFFFFF',u,v,r)+C('#29231F',x+2.47,y-.52,q)+C('#29231F',u+2.47,v-.52,q)+wrap[1]+'</svg>'
}
})();
