const eras = {
 "1990": { mode:"past", label:"წარმოსახვითი წარსული",title:"შეხვედრა და პირადი საუბარი",desc:"ტექსტური კომუნიკაციის ერთ-ერთი გავრცელებული ფორმა იყო წერილი. ამ მაგალითში სტუდენტები შეხვედრის შესახებ წერილობით თანხმდებიან.",tags:["შეხვედრა","დავალება","წერილი"],name:"წერილი ნინისგან",sub:"ხელით დაწერილი",icon:"✎",messages:["გამარჯობა! ხვალ უნივერსიტეტში შევხვდეთ?","კი, დავალების ჩაბარების ვადა გვიწევს.","კარგი, ხვალამდე!"],bottom:"პატივისცემით, ნინი"},
 "2026": {mode:"present", label:"ციფრული ეპოქა",title:"საუბარი შეტყობინებებში",desc:"სწრაფი მიმოწერა, შემოკლებული ფორმები და ინგლისურიდან შემოსული ტერმინები ხშირად გვხვდება არაფორმალურ კომუნიკაციაში.",tags:["დედლაინი","უნი","მესიჯი"],name:"ნინი",sub:"ონლაინ",icon:"✳",messages:["ჰაი! ხვალ უნიში შევხვდეთ?","კი, პროექტის დედლაინი გვაქვს.","კაი, მერე დამიმესიჯე ✨"],bottom:"შეტყობინება"},
 "2050": {mode:"future", label:"წარმოსახვითი მომავალი",title:"ერთი მომავალი, ორი ენობრივი გზა",desc:"წარმოიდგინე ერთი და იგივე შეხვედრა 2050 წელს. ტექნოლოგია არ იცვლება — იცვლება სიტყვების არჩევანი. ქართულ ენაში შეიძლება გაძლიერდეს უცხოური ტერმინების გამოყენება ან უფრო ფართოდ დამკვიდრდეს ქართული შესატყვისები.",name:"ნინი · 2050",sub:"მომავლის შეტყობინებები",icon:"◈",bottom:"შეტყობინება"}
};
const $=id=>document.getElementById(id);
const text=(id,value)=>{$(id).textContent=value};
const futureLanguages={
 loan:{explanation:"სცენარი A — ინგლისური ტერმინები ყოველდღიურ ქართულ საუბარში უფრო ხშირად გამოიყენება.",tags:["ქლასი","AI","დედლაინი","ლინკი"],messages:["ჰაი! ხვალ ვირტუალურ ქლასში შევხვდეთ?","კი, AI-მ პროექტის დედლაინი შემახსენა.","შეხვედრის ლინკს გამოგიგზავნი."]},
 geo:{explanation:"სცენარი B — ტექნოლოგიური ცნებების აღსაწერად ფართოდ გამოიყენება ქართულენოვანი შესატყვისები.",tags:["აუდიტორია","ხელოვნური ინტელექტი","ბოლო ვადა","ბმული"],messages:["გამარჯობა! ხვალ ვირტუალურ აუდიტორიაში შევხვდეთ?","კი, ხელოვნურმა ინტელექტმა პროექტის ბოლო ვადა შემახსენა.","შეხვედრის ბმულს გამოგიგზავნი."]}
};
let futureLanguage="loan";
function setEra(year){
 const d=year==="2050"?{...eras[year],...futureLanguages[futureLanguage]}:eras[year]; if(!d)return;
 $("future-language").hidden=year!=="2050";
 if(year==="2050"){
  document.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===futureLanguage)));
  text("language-explanation",d.explanation);
 }
 document.querySelectorAll(".era-tab").forEach(b=>{const active=b.dataset.era===year;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 $("era-content").dataset.mode=d.mode;
 text("era-label",d.label);text("era-title",d.title);text("era-desc",d.desc);
 $("era-tags").replaceChildren(...d.tags.map(t=>Object.assign(document.createElement("span"),{textContent:t})));
 text("device-date",year);text("device-name",d.name);text("device-sub",d.sub);text("device-icon",d.icon);
 $("messages").replaceChildren(...d.messages.map((t,i)=>{const p=document.createElement("p");p.className="bubble "+(i===1?"outgoing":"incoming");p.textContent=t;return p;}));
 text("device-bottom",d.bottom);const s=document.createElement("span");s.textContent=d.mode==="future"?"◉":d.mode==="past"?"✧":"➤";$("device-bottom").append(s);
}
document.querySelectorAll(".era-tab").forEach(b=>b.addEventListener("click",()=>setEra(b.dataset.era)));
document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>{futureLanguage=b.dataset.language;setEra("2050");}));
function setWords(georgian){$("loan-btn").setAttribute("aria-pressed",String(!georgian));$("geo-btn").setAttribute("aria-pressed",String(georgian));$("word-sentence").innerHTML=georgian?"პროექტის <mark>ბოლო ვადა</mark> ხვალაა. <mark>ეკრანის ანაბეჭდი</mark> გამომიგზავნე და მერე <mark>უკუკავშირი</mark> მომეცი.":"პროექტის <mark>დედლაინი</mark> ხვალაა. <mark>სქრინშოტი</mark> გამომიგზავნე და მერე <mark>ფიდბექი</mark> მომეცი.";}
$("loan-btn").addEventListener("click",()=>setWords(false));$("geo-btn").addEventListener("click",()=>setWords(true));
const futures={a:{caption:"დილა — სცენარი A",story:"სტუდენტი ქართულად სვამს კითხვას ახალ ტექნოლოგიაზე, მაგრამ სრულფასოვანი პასუხისთვის უცხოენოვან რესურსზე გადასვლა უწევს.",thought:"რისი გაუმჯობესება შეგვიძლია დღეს, რომ ეს ბარიერი შემცირდეს?"},b:{caption:"დილა — სცენარი B",story:"სტუდენტი ქართულად სვამს კითხვას, კითხულობს თანამედროვე სახელმძღვანელოს და ციფრული ხელსაწყოთი ქმნის ქართულენოვან პროექტს.",thought:"რა სახის ქართული ციფრული რესურსები დაგვეხმარება ამ მომავლის შექმნაში?"}};
document.querySelectorAll(".future-select").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".future-select").forEach(c=>c.setAttribute("aria-pressed",String(c===b)));const d=futures[b.dataset.future];const out=$("future-dialog");out.className="future-dialog selected "+b.dataset.future;out.replaceChildren();const title=document.createElement("strong");title.textContent=d.caption;const p=document.createElement("p");p.textContent=d.story;const q=document.createElement("small");q.textContent=d.thought;out.append(title,p,q);}));
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-action]").forEach(c=>c.setAttribute("aria-pressed",String(c===b)));text("reflection-result","ჩემი ნაბიჯი: "+b.dataset.action+". მომავალი დღეს იწყება!");}));
setEra("2026");
