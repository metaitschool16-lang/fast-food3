const products = [
  {id:1,name:"Classic Cheeseburger",cat:"burger",desc:"Mol go‘shti, cheddar, yangi sabzavotlar",price:39000,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",tag:"TOP"},
  {id:2,name:"Double Beef Burger",cat:"burger",desc:"Ikki qavat go‘sht va maxsus sous",price:52000,img:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=600&q=80",tag:"HIT"},
  {id:3,name:"Chicken Burger",cat:"burger",desc:"Qarsildoq tovuq filesi va salat",price:35000,img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80"},
  {id:4,name:"Pepperoni Pizza",cat:"pizza",desc:"Pepperoni, mozzarella va pomidor sousi",price:69000,img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",tag:"TOP"},
  {id:5,name:"Margherita Pizza",cat:"pizza",desc:"Mozzarella, pomidor va rayhon",price:59000,img:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80"},
  {id:6,name:"Crispy French Fries",cat:"snack",desc:"Oltinrang, qarsildoq kartoshka fri",price:18000,img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"},
  {id:7,name:"Chicken Nuggets",cat:"snack",desc:"6 dona yumshoq tovuq naggets",price:26000,img:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"},
  {id:8,name:"Cola",cat:"drink",desc:"Muzdek, 0.5 litr",price:10000,img:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80"},
  {id:9,name:"Milkshake",cat:"drink",desc:"Qulupnayli qaymoqli milkshake",price:22000,img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"}
];
let cart = [];
const money = n => n.toLocaleString("uz-UZ") + " so‘m";
const grid = document.getElementById("productGrid");
function renderProducts(filter="all"){
  grid.innerHTML = products.filter(p=>filter==="all"||p.cat===filter).map(p=>`
    <article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div>
    <div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="${p.name} savatga qo‘shish">+</button></div></div></article>`).join("");
}
renderProducts();
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]"); if(!btn)return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderProducts(btn.dataset.filter);
});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();toast("Mahsulot savatga qo‘shildi ✓");}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent=money(total);
  const box=document.getElementById("cartItems");
  if(!cart.length){box.innerHTML='<div class="empty-cart">🛍️<b>Savatingiz hozircha bo‘sh</b><span>Menyudan yoqtirgan taomingizni tanlang.</span></div>';return;}
  box.innerHTML=cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-row"><img src="${p.img}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">✕</button></div>`}).join("");
}
document.getElementById("cartItems").addEventListener("click",e=>{
  const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");
  if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);renderCart();}
  if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));renderCart();}
});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show");}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
const modal=document.getElementById("checkoutModal");
document.getElementById("checkoutBtn").onclick=()=>{if(!cart.length){toast("Avval savatga mahsulot qo‘shing");return;}closeCart();modal.classList.add("show");};
document.getElementById("closeModal").onclick=()=>modal.classList.remove("show");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show");});
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();const data=new FormData(e.target),name=data.get("name"),phone=data.get("phone"),address=data.get("address");
  const summary=cart.map(x=>{const p=products.find(z=>z.id===x.id);return `${p.name} x ${x.qty}`}).join(", ");
  modal.classList.remove("show");cart=[];renderCart();e.target.reset();
  toast(`Rahmat, ${name}! Buyurtmangiz demo rejimida qabul qilindi.`);
  console.log("Demo buyurtma:",{name,phone,address,summary});
});
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
