function getCurrentUser(){ try{return JSON.parse(localStorage.getItem('foodie_user'))}catch(e){return null}}
function getCart(){ try{return JSON.parse(localStorage.getItem('foodie_cart'))||[]}catch(e){return []}}
function saveCart(c){localStorage.setItem('foodie_cart',JSON.stringify(c))}
function addItemToCart(it){let c=getCart();let ex=c.find(x=>x.id===it.id);if(ex){ex.qty+=it.qty}else{c.push(it)};saveCart(c)}
function updateCartCount(){let c=getCart().reduce((s,i)=>s+i.qty,0);let el=document.getElementById('cart-count');if(el)el.textContent=c}
function setItemQuantity(id,q){let c=getCart();let it=c.find(x=>x.id===id);if(it){it.qty=q};c=c.filter(x=>x.qty>0);saveCart(c);updateCartCount()}
function removeItem(id){let c=getCart().filter(x=>x.id!==id);saveCart(c);updateCartCount()}
function renderCart(){let a=document.getElementById('cartArea');if(!a)return;let c=getCart();if(c.length===0){a.innerHTML='<div class="card">Cart empty</div>';checkoutArea.innerHTML='';return};let t=0;a.innerHTML='';c.forEach(it=>{let s=it.price*it.qty;t+=s;a.innerHTML+=`<div class="card"><b>${it.name}</b> - $${it.price} x <input type="number" value="${it.qty}" min="1" onchange="setItemQuantity('${it.id}',this.value);renderCart()"> = $${s.toFixed(2)} <button onclick="removeItem('${it.id}');renderCart()">Remove</button></div>`});checkoutArea.innerHTML=`<div class="card">Total: $${t.toFixed(2)} <button class="btn" onclick="checkout()">Checkout</button></div>`}
document.addEventListener('DOMContentLoaded',updateCartCount);
