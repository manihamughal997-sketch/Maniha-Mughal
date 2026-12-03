const WHATSAPP_NUMBER = "923227665739"; // Update this number if you want to use another WhatsApp number
const EMAIL_ADDRESS = "manihamughal997@gmail.com";
const products = [{"name": "Social Media Ad Design", "category": "social", "price": "Starting at Rs. 1,000", "image": "portfolio_01.jpg", "desc": "Promotional post designs for your business."}, {"name": "Fashion Sale Post", "category": "social", "price": "Starting at Rs. 1,000", "image": "portfolio_02.jpg", "desc": "Attractive sale and campaign graphics."}, {"name": "Food Poster Design", "category": "social", "price": "Starting at Rs. 1,200", "image": "portfolio_03.jpg", "desc": "Appetizing visuals for food brands."}, {"name": "Luxury Product Advertisement", "category": "social", "price": "Starting at Rs. 1,500", "image": "portfolio_04.jpg", "desc": "Premium product promotion design."}, {"name": "Logo & Brand Identity", "category": "branding", "price": "Starting at Rs. 2,500", "image": "portfolio_09.jpg", "desc": "A memorable visual identity for your brand."}, {"name": "Brand Stationery Design", "category": "branding", "price": "Starting at Rs. 2,000", "image": "portfolio_18.jpg", "desc": "Consistent branding across stationery."}, {"name": "Flyer & Brochure Design", "category": "print", "price": "Starting at Rs. 1,500", "image": "portfolio_07.jpg", "desc": "Print-ready promotional materials."}, {"name": "Professional CV Design", "category": "print", "price": "Starting at Rs. 1,000", "image": "portfolio_10.jpg", "desc": "Modern and clean resume layouts."}, {"name": "YouTube Thumbnail", "category": "youtube", "price": "Starting at Rs. 1,200", "image": "portfolio_11.jpg", "desc": "Eye-catching thumbnails for your channel."}, {"name": "T-Shirt Graphic — Not Today", "category": "apparel", "price": "Starting at Rs. 1,500", "image": "portfolio_13.jpg", "desc": "Creative apparel graphic artwork."}, {"name": "T-Shirt Graphic — Stay Wild", "category": "apparel", "price": "Starting at Rs. 1,500", "image": "portfolio_14.jpg", "desc": "Expressive typographic t-shirt design."}, {"name": "T-Shirt Graphic — Pink Butterflies", "category": "apparel", "price": "Starting at Rs. 1,500", "image": "portfolio_15.jpg", "desc": "Soft and playful butterfly artwork."}];
const gallery = [{"file": "portfolio_01.jpg", "title": "Portfolio Project 1"}, {"file": "portfolio_02.jpg", "title": "Portfolio Project 2"}, {"file": "portfolio_03.jpg", "title": "Portfolio Project 3"}, {"file": "portfolio_04.jpg", "title": "Portfolio Project 4"}, {"file": "portfolio_05.jpg", "title": "Portfolio Project 5"}, {"file": "portfolio_06.jpg", "title": "Portfolio Project 6"}, {"file": "portfolio_07.jpg", "title": "Portfolio Project 7"}, {"file": "portfolio_08.jpg", "title": "Portfolio Project 8"}, {"file": "portfolio_09.jpg", "title": "Portfolio Project 9"}, {"file": "portfolio_10.jpg", "title": "Portfolio Project 10"}, {"file": "portfolio_11.jpg", "title": "Portfolio Project 11"}, {"file": "portfolio_12.jpg", "title": "Portfolio Project 12"}, {"file": "portfolio_13.jpg", "title": "Portfolio Project 13"}, {"file": "portfolio_14.jpg", "title": "Portfolio Project 14"}, {"file": "portfolio_15.jpg", "title": "Portfolio Project 15"}, {"file": "portfolio_16.jpg", "title": "Portfolio Project 16"}, {"file": "portfolio_17.jpg", "title": "Portfolio Project 17"}, {"file": "portfolio_18.jpg", "title": "Portfolio Project 18"}];
const money = p => p.price.replace("Starting at ","");
let cart = JSON.parse(localStorage.getItem("dgCart") || "[]");
const grid = document.getElementById("productGrid");
const portfolioGrid = document.getElementById("portfolioGrid");
function renderProducts(filter="all") {
 grid.innerHTML = "";
 products.filter(p=>filter==="all"||p.category===filter).forEach((p,i)=>{
  const idx=products.indexOf(p);
  grid.insertAdjacentHTML("beforeend",`<article class="product-card"><div class="product-image"><img loading="lazy" src="assets/${p.image}" alt="${p.name}"><span class="tag">${p.category.toUpperCase()}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${p.price}</span><button class="add-btn" onclick="addToCart(${idx})">Add to cart +</button></div></div></article>`);
 });
}
function renderGallery() {
 portfolioGrid.innerHTML=gallery.map((g,i)=>`<a class="portfolio-item" href="assets/Maniha_Mughal_Portfolio.pdf" target="_blank"><img loading="lazy" src="assets/${g.file}" alt="${g.title}"><span>${g.title} · View full portfolio ↗</span></a>`).join("");
}
function addToCart(index) {
 const p=products[index]; const found=cart.find(x=>x.name===p.name);
 if(found) found.qty++; else cart.push({name:p.name,price:p.price,qty:1});
 saveCart(); toast("Added to your cart");
}
function saveCart() {localStorage.setItem("dgCart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);renderCart();}
function renderCart() {
 const box=document.getElementById("cartItems");
 if(!cart.length) box.innerHTML='<p style="color:var(--muted);font-size:13px">Your cart is empty. Explore the designs and add your favourites.</p>';
 else box.innerHTML=cart.map((x,i)=>`<div class="cart-row"><div><b>${x.name}</b><small>${x.price}</small></div><div class="qty"><button onclick="changeQty(${i},-1)">−</button>${x.qty}<button onclick="changeQty(${i},1)">+</button></div></div>`).join("");
 document.getElementById("cartTotal").textContent=cart.length?"Confirm on WhatsApp":"Rs. 0";
}
function changeQty(i,d) {cart[i].qty+=d;if(cart[i].qty<=0)cart.splice(i,1);saveCart();}
function openCart() {document.getElementById("cartDrawer").classList.add("open");document.getElementById("backdrop").classList.add("show");}
function closeCart() {document.getElementById("cartDrawer").classList.remove("open");document.getElementById("backdrop").classList.remove("show");}
function whatsapp(message) {window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");}
function checkout() {
 if(!cart.length){toast("Your cart is empty");return;}
 const lines=cart.map(x=>`• ${x.name} — Qty: ${x.qty} (${x.price})`).join("\\n");
 whatsapp("Assalam o Alaikum! I would like to order these designs from DG Graphics Art & Design:\\n"+lines+"\\nPlease confirm the final price and details.");
}
function toast(msg) {const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100);}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter);});
document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;document.getElementById("backdrop").onclick=closeCart;document.getElementById("checkout").onclick=checkout;
document.getElementById("customWhatsApp").onclick=e=>{e.preventDefault();whatsapp("Assalam o Alaikum! I need a custom graphic design. Please share details and pricing.");};
document.getElementById("contactWhatsApp").onclick=e=>{e.preventDefault();whatsapp("Assalam o Alaikum! I would like to discuss a graphic design project.");};
document.getElementById("themeToggle").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("dgTheme",document.body.classList.contains("light")?"light":"dark");};
if(localStorage.getItem("dgTheme")==="light")document.body.classList.add("light");
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("show");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("show"));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderGallery();saveCart();

// Lightweight on-site FAQ chatbot (no external AI service required)
const chatPanel=document.getElementById("chatPanel");
const chatMessages=document.getElementById("chatMessages");
const chatInput=document.getElementById("chatInput");
document.getElementById("chatLauncher").addEventListener("click",()=>{chatPanel.hidden=!chatPanel.hidden;if(!chatPanel.hidden)chatInput.focus();});
document.getElementById("chatClose").addEventListener("click",()=>chatPanel.hidden=true);
function addChatMessage(text,kind){const el=document.createElement("div");el.className=kind==="user"?"user-message":"bot-message";el.textContent=text;chatMessages.appendChild(el);chatMessages.scrollTop=chatMessages.scrollHeight;}
function getChatReply(q){const t=q.toLowerCase();
 if(/hello|hi|salam|assalam/.test(t)) return "Wa Alaikum Assalam! 😊 Welcome to DG Graphics Art & Design. I can guide you about logo design, branding, social media posts, Photoshop, Canva, print files and orders.";
 if(/logo|brand identity|branding|monogram/.test(t)) return "Logo design ke liye main different styles suggest kar sakti hoon: minimal, modern, luxury, 3D, typographic, mascot aur gradient logos. Aap apne brand ka name, preferred colours aur business type share karein. Custom order ke liye WhatsApp par message karein.";
 if(/colour|color|palette|combination/.test(t)) return "Brand colour choose karte waqt 2–3 main colours rakhein, contrast clear ho aur colours business ki personality se match karein. DG Graphics ki website palette black, lavender aur pink ka balanced combination hai.";
 if(/photoshop|psd|background remove|pen tool|layers|mask/.test(t)) return "Photoshop help: background remove karne ke liye Select Subject use karein, phir Select and Mask se edges refine karein aur PNG export karein. Layers ko separate rakhein taake editing easy ho. Aap apna specific Photoshop question bhi likh sakti hain.";
 if(/canva|template|frame|clipping mask/.test(t)) return "Canva mein image ko frame mein fit karne ke liye Elements > Frames se frame choose karein, phir photo ko drag karke frame par drop karein. Canva mein Photoshop jaisa clipping-mask workflow har element par available nahi hota.";
 if(/social media|instagram|facebook|post size|post design/.test(t)) return "Social media post banate waqt readable heading, clear offer, strong visual hierarchy aur brand colours use karein. Instagram square post ke liye 1080 × 1080 px aur portrait post ke liye 1080 × 1350 px common sizes hain.";
 if(/png|jpg|jpeg|file format|transparent/.test(t)) return "PNG transparent background aur sharp graphics ke liye useful hai. JPG smaller photo files ke liye useful hai, lekin transparent background support nahi karta. Logo ki transparent copy chahiye ho to PNG export karein.";
 if(/typography|font|text|writing/.test(t)) return "Typography tip: ek design mein 2 ya 3 fonts se zyada use na karein. Heading bold aur readable rakhein, body text simple rakhein aur spacing consistent rakhein.";
 if(/print|dpi|resolution|printing|cm|inch/.test(t)) return "Print design ke liye final size confirm karein, images high-resolution rakhein (usually 300 DPI), aur printer se bleed/colour mode requirements confirm karein. Screen aur print colours thore different ho sakte hain.";
 if(/service|design|banner|flyer|thumbnail|t-shirt|cv|resume|brochure/.test(t)) return "DG Graphics par logo & brand identity, social media posts/ads, banners, flyers, brochures, CV/resume, T-shirt graphics aur YouTube thumbnails available hain. Aap kis design mein interested hain?";
 if(/price|cost|rate|charges|kitn|paisa/.test(t)) return "Shop page par prices sample starting prices hain. Final price design details, size aur revisions par depend karti hai. Exact quote ke liye WhatsApp par brief bhejein.";
 if(/order|buy|purchase|whatsapp|contact/.test(t)) return "Order ke liye ready-made design cart mein add karein aur Order via WhatsApp select karein. Custom design ke liye Request a Custom Design button use karein. WhatsApp: +92 322 7665739.";
 if(/portfolio|work|sample|project/.test(t)) return "Portfolio section mein selected projects hain aur View Full PDF se complete 34-page portfolio open ho sakta hai.";
 if(/word|excel|computer|basic it|ms office/.test(t)) return "Main basic MS Word aur Excel mein bhi guide kar sakti hoon. Misal: CV banana, application format, Excel attendance sheet, student list aur formulas.";
 if(/delivery|time|days|urgent/.test(t)) return "Delivery time project ki complexity aur requirements par depend karta hai. Apni deadline WhatsApp par share karein taake confirm ki ja sake.";
 return "Main graphic design, logo ideas, colour combinations, typography, Photoshop, Canva, social media posts, print files, portfolio, prices aur orders ke bare mein help kar sakti hoon. Apna sawal thora specific likhein 😊";
}
function sendChat(q){if(!q.trim())return;addChatMessage(q,"user");setTimeout(()=>addChatMessage(getChatReply(q),"bot"),250);}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat(chatInput.value);chatInput.value="";});
document.querySelectorAll(".quick-questions button").forEach(b=>b.addEventListener("click",()=>sendChat(b.dataset.question)));


// Create a gentle stream of decorative live bubbles in the page background.
(function makeLiveBubbles(){
 const field=document.querySelector(".bubble-field"); if(!field)return;
 for(let i=0;i<24;i++){
  const bubble=document.createElement("span"); bubble.className="bubble";
  const size=12+Math.random()*62;
  bubble.style.width=size+"px"; bubble.style.height=size+"px";
  bubble.style.left=(Math.random()*100)+"%";
  bubble.style.animationDuration=(13+Math.random()*22)+"s";
  bubble.style.animationDelay=(-Math.random()*30)+"s";
  bubble.style.setProperty("--drift",((Math.random()*180)-90)+"px");
  field.appendChild(bubble);
 }
})();
