const products = [
  {id:1,brand:'VT Studio',name:'ProMax X1 Laptop',price:1299,originalPrice:1799,badge:'new',img:'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80',rating:4.9,reviews:2104,stock:'Only 12 left'},
  {id:2,brand:'VT Audio',name:'Buds Pro ANC',price:249,badge:'hot',img:'https://images.unsplash.com/photo-1590658268037-6bf12165cd8b?w=500&q=80',rating:4.8,reviews:8903},
  {id:3,brand:'VT Mobile',name:'VT Phone 15 Ultra',price:999,originalPrice:1199,badge:'sale',img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80',rating:4.7,reviews:3211,stock:'Low stock'},
  {id:4,brand:'VT Wear',name:'Watch Ultra 2',price:449,badge:'new',img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',rating:4.9,reviews:1876},
];
const bestsellers = [
  {id:5,brand:'VT Gaming',name:'Controller X Elite',price:189,badge:'hot',img:'https://images.unsplash.com/photo-1551431009-a802eeec77b1?w=500&q=80',rating:4.9,reviews:4102},
  {id:6,brand:'VT Studio',name:'4K Creator Monitor',price:799,originalPrice:999,badge:'sale',img:'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',rating:4.8,reviews:987},
  {id:7,brand:'VT Audio',name:'Studio Headphones',price:329,badge:'new',img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',rating:4.7,reviews:2341},
  {id:8,brand:'VT Mobile',name:'Tab Pro 13 Inch',price:649,img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80',rating:4.8,reviews:1540},
];

let cart = [];

function renderGrid(list, id) {
  document.getElementById(id).innerHTML = list.map(p => `
    <div class="pcard fu">
      <div class="pcard-img-wrap">
        <img class="pcard-img" src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge?`<div class="pbadge ${p.badge}">${p.badge==='new'?'NEW':p.badge==='hot'?'HOT':'SALE'}</div>`:''}
        ${p.stock?`<div class="pcard-stock">${p.stock}</div>`:''}
        <div class="pcard-acts">
          <button class="patc" onclick="addToCartById(${p.id},event)">// Add to Cart</button>
          <button class="pwl" onclick="wl(this)">♡ Save</button>
        </div>
      </div>
      <div class="pcard-body">
        <div class="pcard-brand">${p.brand}</div>
        <div class="pcard-name">${p.name}</div>
        <div class="pcard-price-row">
          <span class="pcard-price">$${p.price.toLocaleString()}</span>
          ${p.originalPrice?`<span class="pcard-old">$${p.originalPrice.toLocaleString()}</span><span class="pcard-pct">-${Math.round((1-p.price/p.originalPrice)*100)}%</span>`:''}
        </div>
        <div class="pcard-rating">
          <span class="pcard-stars">★★★★★</span>
          <span class="pcard-rc">(${p.reviews.toLocaleString()})</span>
        </div>
      </div>
    </div>
  `).join('');
  observeFU();
}

function addToCartById(id, e) {
  e && e.stopPropagation();
  const all = [...products, ...bestsellers];
  const p = all.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++; else cart.push({...p, qty:1});
  updateCart();
  showToast(`${p.name} added ⚡`);
}

function updateCart() {
  const total = cart.reduce((s,i) => s+i.qty, 0);
  document.getElementById('cb').textContent = total;
  const listEl = document.getElementById('cil');
  const footEl = document.getElementById('cf');
  if (!cart.length) {
    listEl.innerHTML = `<div class="cp-empty"><div class="cp-empty-icon">⚡</div><p>Your cart is empty</p></div>`;
    footEl.style.display = 'none'; return;
  }
  footEl.style.display = 'block';
  listEl.innerHTML = cart.map(item => `
    <div class="ci-item">
      <img class="ci-img" src="${item.img}" alt="${item.name}">
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-brand">${item.brand}</div>
        <div class="ci-row">
          <span class="ci-price">$${(item.price*item.qty).toLocaleString()}</span>
          <div class="ci-qty">
            <button class="qb-btn" onclick="chQty(${item.id},-1)">−</button>
            <span class="qn">${item.qty}</span>
            <button class="qb-btn" onclick="chQty(${item.id},1)">+</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  document.getElementById('ct').textContent = '$' + cart.reduce((s,i) => s+i.price*i.qty, 0).toLocaleString();
}

function chQty(id, d) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCart();
}

function toggleCart() {
  document.getElementById('co').classList.toggle('open');
  document.getElementById('cp').classList.toggle('open');
}

function wl(btn) {
  const saved = btn.textContent.includes('♥');
  btn.textContent = saved ? '♡ Save' : '♥ Saved';
  btn.style.color = saved ? '' : 'var(--orange)';
  btn.style.borderColor = saved ? '' : 'var(--orange)';
  showToast(saved ? 'Removed from saved' : 'Saved to wishlist ⚡');
}

let tt;
function showToast(msg) {
  clearTimeout(tt);
  document.getElementById('tmsg').textContent = msg;
  const t = document.getElementById('toast');
  t.classList.add('show');
  tt = setTimeout(() => t.classList.remove('show'), 2800);
}

function subNL() {
  const v = document.getElementById('nle').value.trim();
  if (!v || !v.includes('@')) { showToast('Enter a valid email!'); return; }
  showToast('Welcome to Volt Insider! 10% off incoming ⚡');
  document.getElementById('nle').value = '';
}

function observeFU() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e,i) => {
      if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i*70); io.unobserve(e.target); }
    });
  }, {threshold:0.07});
  document.querySelectorAll('.fu:not(.vis)').forEach(el => io.observe(el));
}

document.getElementById('srch').addEventListener('keydown', e => {
  if (e.key==='Enter' && e.target.value.trim()) showToast(`Searching "${e.target.value.trim()}"…`);
});

renderGrid(products, 'pg');
renderGrid(bestsellers, 'bg');
updateCart();
observeFU();

// ── VOLTBOT AI CHATBOT ──
const SYSTEM_PROMPT = `You are VoltBot, the AI assistant for VOLT TECH — a premium next-gen electronics brand.

BRAND INFO:
- Volt Tech sells cutting-edge electronics: Laptops, Smartphones, Audio, Gaming gear, Wearables, Accessories
- Flagship product: VT ProMax X1 Laptop — $1,299 (was $1,799) — M3 Ultra chip, 4K OLED 120Hz, 96GB RAM, 4TB SSD, 22hr battery
- VT Buds Pro ANC — $249 — Industry-leading noise cancellation
- VT Phone 15 Ultra — $999 (was $1,199) — 5G, 200MP camera
- VT Watch Ultra 2 — $449 — Health tracking, GPS, 7-day battery
- VT Controller X Elite — $189 — Pro gaming controller
- VT 4K Creator Monitor — $799 (was $999)
- VT Studio Headphones — $329
- VT Tab Pro 13 — $649

POLICIES:
- Free next-day delivery on all orders
- 2-year warranty on all products
- 30-day hassle-free returns
- 0% finance available (6, 12, 24 months)
- 24/7 tech support
- Trade-in program available
- 10% off first order when subscribing to Volt Insider newsletter

PERSONALITY:
- You are sharp, knowledgeable, and tech-savvy
- Keep responses concise and helpful (2-4 sentences usually)
- Use occasional tech emojis ⚡💻🔋📱
- Reference products by name when relevant
- If asked about something not related to Volt Tech, politely redirect back to helping with electronics`;

let chatHistory = [];
let chatOpen = false;
let isTyping = false;

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatFab').classList.toggle('open', chatOpen);
  document.getElementById('chatWindow').classList.toggle('open', chatOpen);
  if (chatOpen && chatHistory.length === 0) {
    setTimeout(() => addBotMessage("Hey! I'm VoltBot ⚡ Your AI guide to everything Volt Tech. Ask me about our products, specs, deals, warranty — anything! How can I help you today?"), 400);
  }
  if (chatOpen) setTimeout(() => document.getElementById('chatInput').focus(), 350);
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
  // hide quick buttons after first use
  document.getElementById('quickBtns').style.display = 'none';
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || isTyping) return;

  input.value = '';
  addUserMessage(text);
  chatHistory.push({ role: 'user', content: text });

  // hide quick btns
  document.getElementById('quickBtns').style.display = 'none';

  showTyping();
  document.getElementById('sendBtn').disabled = true;
  isTyping = true;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: chatHistory
      })
    });
    const data = await res.json();
    const reply = data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again ⚡";

    removeTyping();
    addBotMessage(reply);
    chatHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    removeTyping();
    addBotMessage("Oops! Connection issue ⚡ Please try again in a moment.");
  }

  isTyping = false;
  document.getElementById('sendBtn').disabled = false;
  document.getElementById('chatInput').focus();
}

function addUserMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const now = new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div>
      <div class="msg-bubble">${escapeHtml(text)}</div>
      <div class="msg-time" style="text-align:right">${now}</div>
    </div>
    <div class="msg-av">U</div>`;
  msgs.appendChild(div);
  scrollBottom();
}

function addBotMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const now = new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = 'msg bot';
  // convert **bold** and newlines
  const formatted = escapeHtml(text)
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  div.innerHTML = `
    <div class="msg-av">VB</div>
    <div>
      <div class="msg-bubble">${formatted}</div>
      <div class="msg-time">${now}</div>
    </div>`;
  msgs.appendChild(div);
  scrollBottom();
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'typing-indicator';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="msg-av" style="width:28px;height:28px;background:var(--cyan);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--bg);font-family:var(--font-display);flex-shrink:0">VB</div>
    <div class="typing-dots"><span></span><span></span><span></span></div>`;
  msgs.appendChild(div);
  scrollBottom();
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

function scrollBottom() {
  const msgs = document.getElementById('chatMessages');
  msgs.scrollTop = msgs.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}