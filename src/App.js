import { useState, useEffect, useRef, useMemo } from "react";

const STORES = [
  { id: "065", name: "Wallaroo", address: "2 Owen Terrace, Wallaroo, SA, 5556, Australia", phone: "1800 289 394" },
  { id: "042", name: "Gawler", address: "14 Murray St, Gawler, SA, 5118, Australia", phone: "1800 289 394" },
  { id: "031", name: "Prospect", address: "136 Prospect Rd, Prospect, SA, 5082, Australia", phone: "1800 289 394" },
];

const CATEGORIES = [
  { id: "fruit-veg", name: "Fruit & Veg", icon: "🥦" },
  { id: "meat", name: "Meat & Seafood", icon: "🥩" },
  { id: "dairy", name: "Dairy & Eggs", icon: "🥛" },
  { id: "bakery", name: "Bakery", icon: "🍞" },
  { id: "deli", name: "Deli", icon: "🧀" },
  { id: "frozen", name: "Frozen", icon: "❄️" },
  { id: "pantry", name: "Pantry & Dry Goods", icon: "🥫" },
  { id: "snacks", name: "Snacks & Confectionery", icon: "🍫" },
  { id: "drinks", name: "Drinks", icon: "🥤" },
  { id: "health", name: "Health & Beauty", icon: "💊" },
  { id: "household", name: "Household", icon: "🧹" },
  { id: "baby", name: "Baby & Kids", icon: "🍼" },
];

const PRODUCTS = [
  { id: 1, name: "Woolworths Whole Milk 2L", category: "dairy", price: 3.20, special: true, specialPrice: 2.50, image: "🥛", fresh: false, isNew: false, randomWeight: false },
  { id: 2, name: "Bananas (per kg)", category: "fruit-veg", price: 3.90, special: false, image: "🍌", fresh: true, isNew: false, randomWeight: true },
  { id: 3, name: "Free Range Eggs 12pk", category: "dairy", price: 6.50, special: true, specialPrice: 5.00, image: "🥚", fresh: false, isNew: false, randomWeight: false },
  { id: 4, name: "Sourdough Loaf 680g", category: "bakery", price: 5.00, special: false, image: "🍞", fresh: true, isNew: false, randomWeight: false },
  { id: 5, name: "Chicken Breast (per kg)", category: "meat", price: 12.00, special: false, image: "🍗", fresh: true, isNew: false, randomWeight: true },
  { id: 6, name: "Coca-Cola 1.25L", category: "drinks", price: 2.20, special: true, specialPrice: 1.80, image: "🥤", fresh: false, isNew: false, randomWeight: false },
  { id: 7, name: "Broccoli (per head)", category: "fruit-veg", price: 3.50, special: false, image: "🥦", fresh: true, isNew: false, randomWeight: false },
  { id: 8, name: "Tasty Cheese Block 500g", category: "dairy", price: 8.50, special: true, specialPrice: 7.00, image: "🧀", fresh: false, isNew: false, randomWeight: false },
  { id: 9, name: "Strawberries 250g punnet", category: "fruit-veg", price: 4.50, special: false, image: "🍓", fresh: true, isNew: true, randomWeight: false },
  { id: 10, name: "Beef Mince 500g", category: "meat", price: 9.00, special: false, image: "🥩", fresh: true, isNew: false, randomWeight: false },
  { id: 11, name: "Greek Yoghurt 500g", category: "dairy", price: 4.00, special: false, image: "🍦", fresh: false, isNew: true, randomWeight: false },
  { id: 12, name: "Tim Tams Original 200g", category: "snacks", price: 4.00, special: true, specialPrice: 3.20, image: "🍫", fresh: false, isNew: false, randomWeight: false },
  { id: 13, name: "Arnott's Shapes BBQ", category: "snacks", price: 3.50, special: false, image: "🍘", fresh: false, isNew: false, randomWeight: false },
  { id: 14, name: "San Remo Pasta 500g", category: "pantry", price: 2.00, special: false, image: "🍝", fresh: false, isNew: false, randomWeight: false },
  { id: 15, name: "Tomato Sauce 500g", category: "pantry", price: 3.50, special: true, specialPrice: 2.80, image: "🍅", fresh: false, isNew: false, randomWeight: false },
  { id: 16, name: "Orange Juice 2L", category: "drinks", price: 5.50, special: false, image: "🍊", fresh: false, isNew: true, randomWeight: false },
  { id: 17, name: "Avocado each", category: "fruit-veg", price: 2.00, special: false, image: "🥑", fresh: true, isNew: false, randomWeight: false },
  { id: 18, name: "Salmon Fillet (per kg)", category: "meat", price: 28.00, special: false, image: "🐟", fresh: true, isNew: false, randomWeight: true },
  { id: 19, name: "Frozen Peas 1kg", category: "frozen", price: 3.20, special: false, image: "🫛", fresh: false, isNew: false, randomWeight: false },
  { id: 20, name: "Vanilla Ice Cream 2L", category: "frozen", price: 6.00, special: true, specialPrice: 5.00, image: "🍨", fresh: false, isNew: false, randomWeight: false },
  { id: 21, name: "Dish Soap 500mL", category: "household", price: 3.00, special: false, image: "🧴", fresh: false, isNew: false, randomWeight: false },
  { id: 22, name: "Toilet Paper 12pk", category: "household", price: 8.00, special: true, specialPrice: 6.50, image: "🧻", fresh: false, isNew: false, randomWeight: false },
  { id: 23, name: "Nurofen 24 tablets", category: "health", price: 11.00, special: false, image: "💊", fresh: false, isNew: false, randomWeight: false },
  { id: 24, name: "Baby Formula 900g", category: "baby", price: 32.00, special: false, image: "🍼", fresh: false, isNew: false, randomWeight: false },
];

const INFO_PAGES = {
  "how-to-order": {
    title: "How To Order",
    content: `<h3>Getting Started</h3><p>Shopping with JS Store Online is simple and convenient. Follow these easy steps to place your first order:</p><ol><li><strong>Create an Account</strong> — Register with your email address and a secure password.</li><li><strong>Select Your Store</strong> — Choose the JS Store store closest to you from the store selector in the top bar.</li><li><strong>Browse & Add to Trolley</strong> — Browse by category using the left sidebar, or search for specific products. Click the + button to add items to your trolley.</li><li><strong>Review Your Order</strong> — Check your trolley, add item notes or substitution preferences.</li><li><strong>Choose Click & Collect</strong> — Select an available timeslot from the collection timetable.</li><li><strong>Pay Securely</strong> — Enter your payment details. We accept Visa, Mastercard, and Amex.</li><li><strong>Confirmation</strong> — You'll receive a confirmation email with your order reference number.</li></ol><h3>Order Modifications</h3><p>You can add to an existing order up until a cut-off time before your scheduled timeslot. Look for the "Add to this order" option in the sidebar when you have an active order.</p><h3>Tips</h3><ul><li>Check the Specials section for great weekly deals.</li><li>Fresh produce items may vary in weight — these are marked with a random weight indicator.</li><li>Set substitution preferences for each item so we can fulfil your order as completely as possible.</li></ul>`
  },
  "faqs": {
    title: "FAQs",
    faqs: [
      { q: "What is Click & Collect?", a: "Click & Collect allows you to shop online and pick up your groceries at your chosen JS Store store at a time that suits you. Simply select an available timeslot during checkout." },
      { q: "What are the collection hours?", a: "Collection hours vary by store. Available timeslots are shown during checkout. Generally we offer morning and afternoon slots Monday through Saturday." },
      { q: "Can I modify my order after placing it?", a: "Yes! You can add items to an existing order up until the cut-off time before your collection slot. Log in and look for the active order banner in the sidebar." },
      { q: "What happens if a product is out of stock?", a: "You can set substitution preferences for each product in your trolley. If a product is unavailable, we'll substitute it with a similar product (if you've allowed substitutions) or remove it from your order." },
      { q: "How are random weight items priced?", a: "Items like fresh meat and some produce are priced by weight. The price shown is an estimate based on average weight. You'll be charged for the actual weight of the item picked for you." },
      { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, and American Express. Payment is processed securely at checkout." },
      { q: "Is there a minimum order value?", a: "There is no minimum order value for Click & Collect orders." },
      { q: "How do I cancel an order?", a: "To cancel an order, please contact our customer service team as soon as possible on 1800 289 394 or email onlineshop@jsstore.com.au." },
    ]
  },
  "returns-credits": {
    title: "Returns & Credits",
    content: `<h3>Our Returns Policy</h3><p>At JS Store, we want you to be completely satisfied with your purchase. If you are not happy with any product, we'll do our best to resolve the issue promptly.</p><h3>Damaged or Incorrect Items</h3><p>If you receive a damaged, spoiled, or incorrect item, please contact us within 24 hours of collection at <strong>onlineshop@jsstore.com.au</strong> or call <strong>1800 289 394</strong>. Please have your order reference number ready.</p><h3>Credit Process</h3><p>Credits are processed back to your original payment method within 3-5 business days. In some cases, we may offer a store credit instead.</p><h3>Fresh Produce</h3><p>If you are unhappy with the quality of any fresh produce item, please contact us as above. We take product quality very seriously and will work to resolve any issues.</p><h3>Non-Returnable Items</h3><p>For health and safety reasons, we are unable to accept returns on opened perishable goods, pharmaceutical products, or baby formula unless the product is faulty or damaged.</p>`
  },
  "about": {
    title: "About Us",
    content: `<h3>About JS Store Supermarkets</h3><p>JS Store Supermarkets is South Australia's largest independently owned supermarket group. Founded over 50 years ago, JS Store has been serving South Australian communities ever since.</p><h3>Our Commitment</h3><p>We are committed to providing quality products at competitive prices, with a focus on supporting local South Australian producers and suppliers. Our Buy SA. for SA. program highlights locally produced products throughout our stores.</p><h3>JS Store Online</h3><p>JS Store Online brings the convenience of grocery shopping to your fingertips. Our Click & Collect service lets you order online and collect at your local store, saving you time without compromising on the quality and range you expect from JS Store.</p><h3>Find Us</h3><p>Use the link below to find your nearest store on Google Maps.</p>`
  },
  "privacy": {
    title: "Privacy Policy",
    content: `<h3>Privacy Policy</h3><p>This Privacy Policy describes how Fourth Force Pty Ltd (ABN 22 084 438 773) trading as JS Store Supermarkets collects, uses, and handles your personal information.</p><h3>Information We Collect</h3><p>We collect information you provide when creating an account, placing orders, and contacting us. This includes your name, email address, and payment details.</p><h3>How We Use Your Information</h3><p>We use your information to process orders, communicate with you about your orders, improve our services, and send you marketing communications (with your consent).</p><h3>Data Security</h3><p>We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.</p><h3>Contact Us</h3><p>For privacy enquiries, contact us at onlineshop@jsstore.com.au or 1800 289 394.</p>`
  },
  "terms": {
    title: "Terms & Conditions",
    content: `<h3>Terms & Conditions</h3><p>By using JS Store Online, you agree to these Terms & Conditions. Please read them carefully.</p><h3>Use of Service</h3><p>JS Store Online is provided for personal, non-commercial use. You must be 18 years or older to create an account and place orders.</p><h3>Orders & Payment</h3><p>All prices are in Australian Dollars (AUD) and include GST where applicable. We reserve the right to refuse or cancel orders at our discretion.</p><h3>Product Availability</h3><p>Product availability and pricing may change without notice. In the event of a pricing error, we will contact you before processing your order.</p><h3>Liability</h3><p>To the extent permitted by law, JS Store limits its liability for any loss or damage arising from the use of our online service.</p><h3>Governing Law</h3><p>These Terms & Conditions are governed by the laws of South Australia, Australia.</p>`
  },
  "payment-options": {
    title: "Payment Options",
    content: `<h3>Accepted Payment Methods</h3><p>JS Store Online accepts Visa, Mastercard, and American Express (credit and debit where applicable). All transactions are processed in AUD.</p><h3>Payment Security</h3><p>All payments are processed securely using industry-standard SSL encryption. We do not store your full card details on our servers.</p><h3>When You Are Charged</h3><p>Your card is charged when your order is confirmed. For random-weight items, a pre-authorisation may be placed and adjusted when the actual weight is determined at time of picking.</p>`
  }
};

const generateTimeSlots = () => {
  const slots = [];
  for (let day = 0; day < 2; day++) {
    const dayLabel = day === 0 ? "Today" : "Tomorrow";
    const times = ["8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "12:00 PM - 2:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM"];
    times.forEach((time, i) => {
      const unavailable = (day === 0 && i < 2) || (i === 4 && day === 1);
      slots.push({ id: `${day}-${i}`, day: dayLabel, time, unavailable });
    });
  }
  return slots;
};

const TIME_SLOTS = generateTimeSlots();

export default function JSStoreApp() {
  const [store, setStore] = useState(STORES[0]);
  const [showStoreMenu, setShowStoreMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authTab, setAuthTab] = useState("signin");
  const [cart, setCart] = useState({});
  const [cartNotes, setCartNotes] = useState({});
  const [cartSubs, setCartSubs] = useState({});
  const [page, setPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [refineFilter, setRefineFilter] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentType, setPaymentType] = useState("visa");
  const [orderRef, setOrderRef] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  const [signInForm, setSignInForm] = useState({ email: "", password: "" });
  const [signUpForm, setSignUpForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [authErrors, setAuthErrors] = useState({});
  const [cardForm, setCardForm] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [cardErrors, setCardErrors] = useState({});
  const [infoPage, setInfoPage] = useState(null);
  const [faqOpen, setFaqOpen] = useState({});

  const cartTotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = PRODUCTS.find(x => x.id === parseInt(id));
      if (!p) return sum;
      return sum + (p.special ? p.specialPrice : p.price) * qty;
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => Object.values(cart).reduce((s, v) => s + v, 0), [cart]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (selectedCategory) list = list.filter(p => p.category === selectedCategory);
    if (refineFilter === "specials") list = list.filter(p => p.special);
    if (refineFilter === "fresh") list = list.filter(p => p.fresh);
    if (refineFilter === "new") list = list.filter(p => p.isNew);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [selectedCategory, refineFilter, searchQuery]);

  const addToCart = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart(c => {
    const next = { ...c };
    if (next[id] > 1) next[id]--;
    else delete next[id];
    return next;
  });
  const removeItem = (id) => setCart(c => { const n = { ...c }; delete n[id]; return n; });

  const validateSignIn = () => {
    const errs = {};
    if (!signInForm.email.includes("@")) errs.email = "Enter a valid email";
    if (signInForm.password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  };
  const validateSignUp = () => {
    const errs = {};
    if (!signUpForm.name.trim()) errs.name = "Name is required";
    if (!signUpForm.email.includes("@")) errs.email = "Enter a valid email";
    if (signUpForm.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (signUpForm.password !== signUpForm.confirm) errs.confirm = "Passwords do not match";
    return errs;
  };

  const handleSignIn = () => {
    const errs = validateSignIn();
    if (Object.keys(errs).length) { setAuthErrors(errs); return; }
    setUser({ name: signInForm.email.split("@")[0], email: signInForm.email });
    setShowAuth(false); setAuthErrors({});
  };
  const handleSignUp = () => {
    const errs = validateSignUp();
    if (Object.keys(errs).length) { setAuthErrors(errs); return; }
    setUser({ name: signUpForm.name, email: signUpForm.email });
    setShowAuth(false); setAuthErrors({});
  };

  const validateCard = () => {
    const errs = {};
    if (cardForm.number.replace(/\s/g, "").length < 15) errs.number = "Enter a valid card number";
    if (!cardForm.name.trim()) errs.name = "Cardholder name required";
    if (!cardForm.expiry.match(/^\d{2}\/\d{2}$/)) errs.expiry = "Format MM/YY";
    if (cardForm.cvv.length < 3) errs.cvv = "Enter CVV";
    return errs;
  };

  const handleCheckout = () => {
    if (checkoutStep === 1 && Object.keys(cart).length === 0) return;
    if (checkoutStep === 2 && !selectedSlot) { alert("Please select a timeslot"); return; }
    if (checkoutStep === 3) {
      const errs = validateCard();
      if (Object.keys(errs).length) { setCardErrors(errs); return; }
      setCardErrors({});
      const ref = "DRK-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      setOrderRef(ref);
      setActiveOrder({ ref, slot: selectedSlot, store });
      setCart({});
    }
    setCheckoutStep(s => s + 1);
  };

  const navToInfo = (key) => { setInfoPage(key); setPage("info"); };

  const S = {
    app: { fontFamily: "system-ui, -apple-system, sans-serif", fontSize: "14px", color: "#222", background: "#f0f0f0", minHeight: "100vh" },
    topBar: { background: "#c62828", color: "white", padding: "0 16px", display: "flex", alignItems: "center", gap: "10px", height: "52px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 4px rgba(0,0,0,0.2)" },
    logo: { fontWeight: 800, fontSize: "17px", cursor: "pointer", whiteSpace: "nowrap" },
    searchInput: { width: "100%", padding: "8px 14px", borderRadius: "20px", border: "none", fontSize: "13px", outline: "none" },
    navBtn: { background: "rgba(255,255,255,0.18)", border: "none", color: "white", padding: "6px 11px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", whiteSpace: "nowrap" },
    cartBtn: { background: "#b71c1c", border: "1px solid rgba(255,255,255,0.3)", color: "white", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", whiteSpace: "nowrap", fontWeight: 600 },
    body: { display: "flex", maxWidth: "1300px", margin: "0 auto", padding: "14px", gap: "14px" },
    sidebar: { width: "195px", flexShrink: 0 },
    sidebarCard: { background: "white", borderRadius: "6px", marginBottom: "10px", overflow: "hidden", border: "1px solid #e0e0e0" },
    sidebarHead: { padding: "9px 13px", fontWeight: 700, fontSize: "12px", background: "#c62828", color: "white", textTransform: "uppercase", letterSpacing: "0.5px" },
    sideItem: (a) => ({ padding: "8px 13px", cursor: "pointer", fontSize: "12.5px", background: a ? "#ffebee" : "white", color: a ? "#b71c1c" : "#333", borderBottom: "1px solid #f5f5f5", display: "flex", justifyContent: "space-between" }),
    refineChip: (a) => ({ padding: "4px 10px", borderRadius: "14px", border: "1px solid " + (a ? "#c62828" : "#ddd"), background: a ? "#c62828" : "white", color: a ? "white" : "#555", cursor: "pointer", fontSize: "11.5px", marginRight: "5px", marginBottom: "5px", display: "inline-block" }),
    main: { flex: 1, minWidth: 0 },
    cartPanel: { width: "270px", flexShrink: 0 },
    card: (pad) => ({ background: "white", borderRadius: "6px", border: "1px solid #e0e0e0", padding: pad || 0 }),
    productGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))", gap: "10px" },
    pCard: { background: "white", borderRadius: "6px", border: "1px solid #e0e0e0", display: "flex", flexDirection: "column", overflow: "hidden" },
    badge: (c) => ({ background: c, color: "white", fontSize: "9px", padding: "2px 5px", borderRadius: "3px", display: "inline-block", marginRight: "2px", marginBottom: "3px", fontWeight: 700 }),
    qBtn: { background: "#c62828", color: "white", border: "none", width: "24px", height: "24px", borderRadius: "3px", cursor: "pointer", fontSize: "14px", lineHeight: 1 },
    addBtn: { background: "#c62828", color: "white", border: "none", width: "26px", height: "26px", borderRadius: "3px", cursor: "pointer", fontSize: "18px", lineHeight: 1 },
    modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" },
    mBox: { background: "white", borderRadius: "8px", padding: "22px", width: "100%", maxWidth: "420px", maxHeight: "90vh", overflowY: "auto" },
    inp: (err) => ({ width: "100%", padding: "8px 11px", border: "1px solid " + (err ? "#e53935" : "#ccc"), borderRadius: "4px", fontSize: "13px", boxSizing: "border-box", outline: "none", marginTop: "3px" }),
    label: { fontSize: "12.5px", color: "#555", display: "block" },
    err: { color: "#c62828", fontSize: "11px", marginTop: "2px" },
    btn1: { background: "#c62828", color: "white", border: "none", padding: "10px 18px", borderRadius: "4px", cursor: "pointer", fontSize: "13px", fontWeight: 700, width: "100%" },
    tab: (a) => ({ padding: "9px 18px", cursor: "pointer", borderBottom: a ? "2px solid #c62828" : "2px solid transparent", color: a ? "#c62828" : "#888", fontWeight: a ? 700 : 400, fontSize: "13px" }),
    step: (a, d) => ({ flex: 1, textAlign: "center", padding: "9px", fontSize: "12px", fontWeight: d || a ? 700 : 400, color: d ? "#2e7d32" : a ? "#c62828" : "#aaa", borderBottom: d ? "3px solid #2e7d32" : a ? "3px solid #c62828" : "3px solid #eee" }),
    slotBtn: (sel, unavail) => ({ padding: "10px", border: sel ? "2px solid #c62828" : "1px solid #ddd", borderRadius: "6px", cursor: unavail ? "not-allowed" : "pointer", opacity: unavail ? 0.45 : 1, background: sel ? "#ffebee" : "white", textAlign: "center" }),
    banner: (bg, tc) => ({ background: bg, borderRadius: "8px", padding: "18px 22px", marginBottom: "10px", color: tc || "white", display: "flex", alignItems: "center", justifyContent: "space-between" }),
    bannerBtn: (c, tc) => ({ background: c, color: tc, border: "none", padding: "7px 14px", borderRadius: "18px", cursor: "pointer", fontWeight: 700, fontSize: "12px" }),
  };

  const renderProductCard = (p) => {
    const qty = cart[p.id] || 0;
    const dp = p.special ? p.specialPrice : p.price;
    return (
      <div key={p.id} style={S.pCard}>
        <div style={{ fontSize: "38px", textAlign: "center", padding: "14px 0", background: "#fafafa" }}>{p.image}</div>
        <div style={{ padding: "8px 9px", flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: "3px" }}>
            {p.special && <span style={S.badge("#c62828")}>SPECIAL</span>}
            {p.fresh && <span style={S.badge("#2e7d32")}>FRESH</span>}
            {p.isNew && <span style={S.badge("#1565c0")}>NEW</span>}
          </div>
          <div style={{ fontSize: "12px", fontWeight: 500, lineHeight: 1.3, flex: 1, marginBottom: "4px" }}>{p.name}</div>
          {p.randomWeight && <div style={{ fontSize: "10px", color: "#e65100", marginBottom: "4px" }}>⚖️ Random weight</div>}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: "15px", fontWeight: 800, color: "#c62828" }}>${dp.toFixed(2)}</span>
              {p.special && <span style={{ fontSize: "11px", textDecoration: "line-through", color: "#aaa", marginLeft: "3px" }}>${p.price.toFixed(2)}</span>}
            </div>
            {qty === 0 ? (
              <button style={S.addBtn} onClick={() => addToCart(p.id)}>+</button>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <button style={S.qBtn} onClick={() => removeFromCart(p.id)}>−</button>
                <span style={{ fontWeight: 700, fontSize: "13px", minWidth: "14px", textAlign: "center" }}>{qty}</span>
                <button style={S.qBtn} onClick={() => addToCart(p.id)}>+</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderCart = () => {
    const items = Object.entries(cart);
    return (
      <div style={S.card()}>
        <div style={{ background: "#c62828", color: "white", padding: "11px 14px", fontWeight: 700, fontSize: "13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>🛒 Trolley ({cartCount})</span>
          {items.length > 0 && <button onClick={() => setCart({})} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.75)", cursor: "pointer", fontSize: "11px" }}>Remove all</button>}
        </div>
        {items.length === 0 ? (
          <div style={{ padding: "22px 14px", textAlign: "center", color: "#aaa", fontSize: "12px" }}>
            <div style={{ fontSize: "28px", marginBottom: "6px" }}>🛒</div>
            Add items to your trolley
          </div>
        ) : (
          <div>
            {items.map(([id, qty]) => {
              const p = PRODUCTS.find(x => x.id === parseInt(id));
              if (!p) return null;
              const price = p.special ? p.specialPrice : p.price;
              return (
                <div key={id} style={{ padding: "9px 12px", borderBottom: "1px solid #f5f5f5" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                    <span style={{ fontSize: "11.5px", fontWeight: 500, flex: 1, paddingRight: "6px", lineHeight: 1.3 }}>{p.image} {p.name}</span>
                    <button onClick={() => removeItem(parseInt(id))} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: "13px", padding: 0, flexShrink: 0 }}>✕</button>
                  </div>
                  {p.randomWeight && <div style={{ fontSize: "10px", color: "#e65100", marginBottom: "3px" }}>⚖️ Final price may vary</div>}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <button style={{ ...S.qBtn, width: "20px", height: "20px", fontSize: "12px" }} onClick={() => removeFromCart(parseInt(id))}>−</button>
                      <span style={{ fontSize: "12px", fontWeight: 700 }}>{qty}</span>
                      <button style={{ ...S.qBtn, width: "20px", height: "20px", fontSize: "12px" }} onClick={() => addToCart(parseInt(id))}>+</button>
                    </div>
                    <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#c62828" }}>${(price * qty).toFixed(2)}</span>
                  </div>
                  <input placeholder="Add note..." value={cartNotes[id] || ""} onChange={e => setCartNotes(n => ({ ...n, [id]: e.target.value }))}
                    style={{ width: "100%", marginTop: "4px", padding: "3px 7px", border: "1px solid #eee", borderRadius: "3px", fontSize: "10.5px", boxSizing: "border-box" }} />
                  <label style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "3px", fontSize: "10.5px", color: "#777", cursor: "pointer" }}>
                    <input type="checkbox" checked={!!cartSubs[id]} onChange={e => setCartSubs(s => ({ ...s, [id]: e.target.checked }))} />
                    Allow substitution
                  </label>
                </div>
              );
            })}
            <div style={{ padding: "11px 12px", borderTop: "2px solid #eee" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "14px", marginBottom: "10px" }}>
                <span>Est. total</span>
                <span style={{ color: "#c62828" }}>${cartTotal.toFixed(2)}</span>
              </div>
              <button style={S.btn1} onClick={() => { setCheckoutStep(1); setPage("checkout"); }}>
                Review Order & Checkout →
              </button>
            </div>
          </div>
        )}
        {activeOrder && (
          <div style={{ padding: "10px 12px", background: "#e8f5e9", borderTop: "1px solid #c8e6c9" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#2e7d32", marginBottom: "2px" }}>Active Order: {activeOrder.ref}</div>
            <div style={{ fontSize: "10.5px", color: "#555", marginBottom: "6px" }}>{activeOrder.slot?.day} {activeOrder.slot?.time}</div>
            <button style={{ ...S.btn1, background: "#2e7d32", fontSize: "11px", padding: "6px" }}>+ Add to this order</button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={S.app}>
      {/* TOP BAR */}
      <div style={S.topBar}>
        <div style={S.logo} onClick={() => { setPage("home"); setSelectedCategory(null); setRefineFilter(null); setSearchQuery(""); }}>
          🏪 JS Store Online
        </div>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <button style={S.navBtn} onClick={() => setShowStoreMenu(!showStoreMenu)}>📍 {store.name} ▾</button>
          {showStoreMenu && (
            <div style={{ position: "absolute", top: "36px", left: 0, background: "white", border: "1px solid #ddd", borderRadius: "6px", minWidth: "220px", zIndex: 50, boxShadow: "0 4px 16px rgba(0,0,0,0.18)" }}>
              {STORES.map(s => (
                <div key={s.id} onClick={() => { setStore(s); setShowStoreMenu(false); }}
                  style={{ padding: "10px 14px", cursor: "pointer", background: store.id === s.id ? "#ffebee" : "white", borderBottom: "1px solid #f5f5f5" }}>
                  <div style={{ fontWeight: 700, fontSize: "13px", color: store.id === s.id ? "#c62828" : "#222" }}>{s.name}</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>{s.address}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ flex: 2, minWidth: 0 }}>
          <input style={S.searchInput} placeholder="Search products..." value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); if (e.target.value) { setPage("browse"); setSelectedCategory(null); } }} />
        </div>
        <button style={S.navBtn} onClick={() => { setShowAuth(true); setAuthTab(user ? "account" : "signin"); }}>
          {user ? `👤 ${user.name}` : "Sign In"}
        </button>
        <button style={S.cartBtn} onClick={() => { setCheckoutStep(1); setPage(cartCount > 0 ? "checkout" : page); }}>
          🛒 {cartCount > 0 ? `${cartCount} — $${cartTotal.toFixed(2)}` : "Trolley"}
        </button>
      </div>

      {/* SUB NAV */}
      <div style={{ background: "#b71c1c", display: "flex", padding: "0 16px", overflowX: "auto", flexWrap: "nowrap" }}>
        {[["home","Home"],["how-to-order","How To Order"],["faqs","FAQs"],["returns-credits","Returns & Credits"],["about","About Us"],["payment-options","Payment Options"],["privacy","Privacy Policy"],["terms","Terms & Conditions"]].map(([key, label]) => (
          <button key={key} onClick={() => key === "home" ? (setPage("home"), setSelectedCategory(null), setRefineFilter(null), setSearchQuery("")) : navToInfo(key)}
            style={{ background: "none", border: "none", color: "rgba(255,255,255,0.82)", padding: "7px 12px", cursor: "pointer", fontSize: "11.5px", whiteSpace: "nowrap" }}>
            {label}
          </button>
        ))}
      </div>

      {/* BODY */}
      <div style={S.body}>
        {/* LEFT SIDEBAR */}
        {page !== "checkout" && (
          <div style={S.sidebar}>
            <div style={S.sidebarCard}>
              <div style={S.sidebarHead}>Shop</div>
              <div style={S.sideItem(!selectedCategory && page !== "info")}
                onClick={() => { setPage("home"); setSelectedCategory(null); setRefineFilter(null); setSearchQuery(""); }}>
                🏠 All Departments
              </div>
            </div>
            <div style={S.sidebarCard}>
              <div style={S.sidebarHead}>Departments</div>
              {CATEGORIES.map(cat => (
                <div key={cat.id} style={S.sideItem(selectedCategory === cat.id)}
                  onClick={() => { setSelectedCategory(cat.id); setPage("browse"); setRefineFilter(null); setSearchQuery(""); }}>
                  <span>{cat.icon} {cat.name}</span>
                  <span style={{ fontSize: "10px", color: "#bbb" }}>{PRODUCTS.filter(p => p.category === cat.id).length}</span>
                </div>
              ))}
            </div>
            <div style={S.sidebarCard}>
              <div style={S.sidebarHead}>Refine</div>
              <div style={{ padding: "9px 11px" }}>
                {[["specials", "🔥 Specials"], ["fresh", "🌿 Fresh"], ["new", "⭐ New"]].map(([k, l]) => (
                  <span key={k} style={S.refineChip(refineFilter === k)}
                    onClick={() => { setRefineFilter(refineFilter === k ? null : k); setPage("browse"); }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MAIN */}
        <div style={S.main}>
          {page === "home" && (
            <div>
              <div style={S.banner("#c62828")}>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: 800 }}>🔥 This Week's Specials</div>
                  <div style={{ fontSize: "13px", opacity: 0.88 }}>Big savings every week</div>
                </div>
                <button style={S.bannerBtn("white", "#c62828")} onClick={() => { setRefineFilter("specials"); setPage("browse"); }}>View All →</button>
              </div>
              <div style={S.banner("#2e7d32")}>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: 800 }}>🌿 Fresh Produce</div>
                  <div style={{ fontSize: "13px", opacity: 0.88 }}>Farm-fresh fruit & vegetables</div>
                </div>
                <button style={S.bannerBtn("white", "#2e7d32")} onClick={() => { setSelectedCategory("fruit-veg"); setRefineFilter("fresh"); setPage("browse"); }}>Shop Fresh →</button>
              </div>
              <div style={{ fontWeight: 800, fontSize: "15px", marginBottom: "10px", marginTop: "18px" }}>🔥 Specials</div>
              <div style={S.productGrid}>{PRODUCTS.filter(p => p.special).map(renderProductCard)}</div>
              <div style={{ fontWeight: 800, fontSize: "15px", marginTop: "22px", marginBottom: "10px" }}>⭐ New at JS Store</div>
              <div style={S.productGrid}>{PRODUCTS.filter(p => p.isNew).map(renderProductCard)}</div>
              <div style={{ fontWeight: 800, fontSize: "15px", marginTop: "22px", marginBottom: "10px" }}>🌿 Fresh Produce</div>
              <div style={S.productGrid}>{PRODUCTS.filter(p => p.fresh).slice(0, 6).map(renderProductCard)}</div>
            </div>
          )}

          {page === "browse" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px", flexWrap: "wrap" }}>
                <h2 style={{ margin: 0, fontSize: "16px" }}>
                  {selectedCategory ? CATEGORIES.find(c => c.id === selectedCategory)?.name : searchQuery ? `Results for "${searchQuery}"` : "All Products"}
                </h2>
                <span style={{ color: "#aaa", fontSize: "12px" }}>({filteredProducts.length} items)</span>
              </div>
              <div style={{ marginBottom: "12px" }}>
                {[["specials","🔥 Specials"],["fresh","🌿 Fresh"],["new","⭐ New"]].map(([k,l]) => (
                  <span key={k} style={S.refineChip(refineFilter === k)} onClick={() => setRefineFilter(refineFilter === k ? null : k)}>{l}</span>
                ))}
                {(selectedCategory || refineFilter || searchQuery) && (
                  <span style={S.refineChip(false)} onClick={() => { setSelectedCategory(null); setRefineFilter(null); setSearchQuery(""); }}>✕ Clear</span>
                )}
              </div>
              {filteredProducts.length === 0
                ? <div style={{ padding: "40px", textAlign: "center", color: "#aaa" }}>No products found</div>
                : <div style={S.productGrid}>{filteredProducts.map(renderProductCard)}</div>
              }
            </div>
          )}

          {page === "checkout" && (
            <div style={{ ...S.card("24px"), maxWidth: "660px", margin: "0 auto" }}>
              <div style={{ display: "flex", marginBottom: "22px" }}>
                {["Review","Timeslot","Payment","Confirmation"].map((s, i) => (
                  <div key={s} style={S.step(checkoutStep === i+1, checkoutStep > i+1)}>
                    {checkoutStep > i+1 ? "✓ " : ""}{s}
                  </div>
                ))}
              </div>

              {checkoutStep === 1 && (
                <div>
                  <h3 style={{ marginTop: 0 }}>Review Your Order</h3>
                  {Object.keys(cart).length === 0
                    ? <div style={{ textAlign: "center", color: "#aaa", padding: "32px" }}>Your trolley is empty</div>
                    : <>
                      {Object.entries(cart).map(([id, qty]) => {
                        const p = PRODUCTS.find(x => x.id === parseInt(id));
                        if (!p) return null;
                        const price = p.special ? p.specialPrice : p.price;
                        return (
                          <div key={id} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #f0f0f0", alignItems: "center", fontSize: "13px" }}>
                            <span style={{ flex: 1 }}>{p.image} {p.name} × {qty}</span>
                            <span style={{ fontWeight: 700 }}>${(price * qty).toFixed(2)}</span>
                          </div>
                        );
                      })}
                      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontWeight: 800, fontSize: "15px" }}>
                        <span>Total</span>
                        <span style={{ color: "#c62828" }}>${cartTotal.toFixed(2)}</span>
                      </div>
                      <button style={S.btn1} onClick={handleCheckout}>Continue to Timeslot →</button>
                    </>
                  }
                </div>
              )}

              {checkoutStep === 2 && (
                <div>
                  <h3 style={{ marginTop: 0 }}>Select Click & Collect Timeslot</h3>
                  <p style={{ color: "#666", fontSize: "12.5px", marginBottom: "16px" }}>📍 {store.name} — {store.address}</p>
                  {["Today","Tomorrow"].map(day => (
                    <div key={day} style={{ marginBottom: "18px" }}>
                      <div style={{ fontWeight: 700, marginBottom: "8px", fontSize: "14px" }}>{day}</div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                        {TIME_SLOTS.filter(s => s.day === day).map(slot => (
                          <div key={slot.id} style={S.slotBtn(selectedSlot?.id === slot.id, slot.unavailable)}
                            onClick={() => !slot.unavailable && setSelectedSlot(slot)}>
                            <div style={{ fontWeight: 600, fontSize: "12.5px" }}>{slot.time}</div>
                            <div style={{ fontSize: "10.5px", color: slot.unavailable ? "#e57373" : "#4caf50", marginTop: "3px" }}>
                              {slot.unavailable ? "Unavailable" : "Available"}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button style={{ ...S.btn1, opacity: selectedSlot ? 1 : 0.5 }} onClick={handleCheckout}>
                    {selectedSlot ? `Confirm: ${selectedSlot.day} ${selectedSlot.time} →` : "Select a timeslot"}
                  </button>
                </div>
              )}

              {checkoutStep === 3 && (
                <div>
                  <h3 style={{ marginTop: 0 }}>Payment Details</h3>
                  <div style={{ display: "flex", gap: "8px", marginBottom: "18px" }}>
                    {[["visa","💳 Visa"],["mastercard","💳 Mastercard"],["amex","💳 Amex"]].map(([t, l]) => (
                      <button key={t} onClick={() => setPaymentType(t)}
                        style={{ padding: "7px 14px", border: paymentType === t ? "2px solid #c62828" : "1px solid #ddd", borderRadius: "5px", cursor: "pointer", background: paymentType === t ? "#ffebee" : "white", fontWeight: paymentType === t ? 700 : 400, fontSize: "12px" }}>
                        {l}
                      </button>
                    ))}
                  </div>
                  {[["number","Card Number","1234 5678 9012 3456"],["name","Cardholder Name","Name on card"]].map(([k, lbl, ph]) => (
                    <div key={k} style={{ marginBottom: "11px" }}>
                      <label style={S.label}>{lbl}</label>
                      <input style={S.inp(cardErrors[k])} placeholder={ph} value={cardForm[k]}
                        onChange={e => setCardForm(f => ({ ...f, [k]: e.target.value }))} />
                      {cardErrors[k] && <div style={S.err}>{cardErrors[k]}</div>}
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
                    <div style={{ flex: 1 }}>
                      <label style={S.label}>Expiry (MM/YY)</label>
                      <input style={S.inp(cardErrors.expiry)} placeholder="MM/YY" value={cardForm.expiry}
                        onChange={e => setCardForm(f => ({ ...f, expiry: e.target.value }))} />
                      {cardErrors.expiry && <div style={S.err}>{cardErrors.expiry}</div>}
                    </div>
                    <div style={{ width: "90px" }}>
                      <label style={S.label}>CVV</label>
                      <input style={S.inp(cardErrors.cvv)} placeholder="123" value={cardForm.cvv}
                        onChange={e => setCardForm(f => ({ ...f, cvv: e.target.value }))} />
                      {cardErrors.cvv && <div style={S.err}>{cardErrors.cvv}</div>}
                    </div>
                  </div>
                  <div style={{ background: "#f9f9f9", padding: "11px 14px", borderRadius: "5px", marginBottom: "14px", fontSize: "12.5px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}><span>Order total</span><span style={{ fontWeight: 700 }}>${cartTotal.toFixed(2)}</span></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Collection</span><span style={{ fontWeight: 700 }}>{selectedSlot?.day} {selectedSlot?.time}</span></div>
                  </div>
                  <button style={S.btn1} onClick={handleCheckout}>Place Order →</button>
                </div>
              )}

              {checkoutStep === 4 && (
                <div style={{ textAlign: "center", padding: "10px 0" }}>
                  <div style={{ fontSize: "52px", marginBottom: "14px" }}>✅</div>
                  <h2 style={{ color: "#2e7d32", margin: "0 0 10px" }}>Order Confirmed!</h2>
                  <div style={{ background: "#e8f5e9", padding: "14px 18px", borderRadius: "8px", marginBottom: "16px" }}>
                    <div style={{ fontSize: "11px", color: "#777", marginBottom: "3px" }}>Order Reference</div>
                    <div style={{ fontSize: "22px", fontWeight: 800, color: "#2e7d32" }}>{orderRef}</div>
                  </div>
                  <div style={{ fontSize: "13px", color: "#555", marginBottom: "6px" }}>📅 {selectedSlot?.day}, {selectedSlot?.time}</div>
                  <div style={{ fontSize: "13px", color: "#555", marginBottom: "18px" }}>📍 {store.name} — {store.address}</div>
                  <div style={{ background: "#f9f9f9", padding: "14px 16px", borderRadius: "6px", marginBottom: "18px", textAlign: "left", fontSize: "12.5px" }}>
                    <div style={{ fontWeight: 700, marginBottom: "7px" }}>Need help with your order?</div>
                    <div>📞 {store.phone}</div>
                    <div>✉️ onlineshop@jsstore.com.au</div>
                  </div>
                  <button style={S.btn1} onClick={() => { setPage("home"); setCheckoutStep(1); setSelectedSlot(null); }}>Continue Shopping</button>
                </div>
              )}
            </div>
          )}

          {page === "info" && (() => {
            const info = INFO_PAGES[infoPage];
            if (!info) return null;
            return (
              <div style={S.card("22px")}>
                <h2 style={{ marginTop: 0, color: "#c62828" }}>{info.title}</h2>
                {info.faqs ? (
                  <div>
                    {info.faqs.map((faq, i) => (
                      <div key={i} style={{ borderBottom: "1px solid #eee" }}>
                        <div onClick={() => setFaqOpen(o => ({ ...o, [i]: !o[i] }))}
                          style={{ padding: "13px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: "13px" }}>
                          <span>{faq.q}</span>
                          <span style={{ color: "#c62828", fontSize: "11px" }}>{faqOpen[i] ? "▲" : "▼"}</span>
                        </div>
                        {faqOpen[i] && <div style={{ padding: "0 0 13px", color: "#555", fontSize: "12.5px", lineHeight: 1.65 }}>{faq.a}</div>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <div style={{ color: "#444", lineHeight: 1.75, fontSize: "13.5px" }} dangerouslySetInnerHTML={{ __html: info.content }} />
                    {infoPage === "about" && (
                      <a href={`https://maps.google.com?q=${encodeURIComponent(store.address)}`} target="_blank" rel="noreferrer"
                        style={{ display: "inline-block", marginTop: "14px", color: "#1565c0", fontSize: "13px" }}>
                        📍 View {store.name} on Google Maps →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* CART PANEL */}
        {page !== "checkout" && <div style={S.cartPanel}>{renderCart()}</div>}
      </div>

      {/* FOOTER */}
      <div style={{ background: "#1a1a1a", color: "#aaa", padding: "28px 24px", marginTop: "28px" }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "28px" }}>
          <div>
            <div style={{ color: "white", fontWeight: 800, marginBottom: "10px", fontSize: "13px" }}>About Our Store</div>
            {[["how-to-order","How To Order"],["faqs","FAQs"],["returns-credits","Returns & Credits"],["payment-options","Payment Options"]].map(([k, l]) => (
              <div key={k}><a href="#" onClick={e => { e.preventDefault(); navToInfo(k); }} style={{ color: "#999", textDecoration: "none", fontSize: "12px", display: "block", marginBottom: "5px" }}>{l}</a></div>
            ))}
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 800, marginBottom: "10px", fontSize: "13px" }}>Contact</div>
            <div style={{ fontSize: "12px", lineHeight: 1.9 }}>
              <div>📞 {store.phone}</div>
              <div>✉️ onlineshop@jsstore.com.au</div>
              <div>📍 {store.address}</div>
            </div>
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 800, marginBottom: "10px", fontSize: "13px" }}>Legal</div>
            {[["terms","Terms & Conditions"],["privacy","Privacy Policy"],["about","About Us"]].map(([k, l]) => (
              <div key={k}><a href="#" onClick={e => { e.preventDefault(); navToInfo(k); }} style={{ color: "#999", textDecoration: "none", fontSize: "12px", display: "block", marginBottom: "5px" }}>{l}</a></div>
            ))}
            <div style={{ fontSize: "10.5px", color: "#555", marginTop: "10px" }}>Fourth Force Pty Ltd · ABN 22 084 438 773<br />All prices in AUD</div>
          </div>
        </div>
      </div>

      {/* AUTH MODAL */}
      {showAuth && (
        <div style={S.modal} onClick={e => e.target === e.currentTarget && setShowAuth(false)}>
          <div style={S.mBox}>
            {user ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <h3 style={{ margin: 0 }}>My Account</h3>
                  <button onClick={() => setShowAuth(false)} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#bbb" }}>✕</button>
                </div>
                <div style={{ background: "#ffebee", padding: "14px", borderRadius: "6px", marginBottom: "18px" }}>
                  <div style={{ fontWeight: 700, fontSize: "14px" }}>👤 {user.name}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{user.email}</div>
                </div>
                <button style={S.btn1} onClick={() => { setUser(null); setShowAuth(false); }}>Sign Out</button>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <h3 style={{ margin: 0, fontSize: "15px" }}>Welcome to JS Store Online</h3>
                  <button onClick={() => setShowAuth(false)} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#bbb" }}>✕</button>
                </div>
                <div style={{ display: "flex", borderBottom: "1px solid #eee", marginBottom: "18px" }}>
                  <div style={S.tab(authTab === "signin")} onClick={() => { setAuthTab("signin"); setAuthErrors({}); }}>Sign In</div>
                  <div style={S.tab(authTab === "register")} onClick={() => { setAuthTab("register"); setAuthErrors({}); }}>Register</div>
                </div>
                {authTab === "signin" ? (
                  <div>
                    {[["email","Email Address","email","your@email.com"],["password","Password","password","Password"]].map(([k, lbl, type, ph]) => (
                      <div key={k} style={{ marginBottom: "11px" }}>
                        <label style={S.label}>{lbl}</label>
                        <input type={type} style={S.inp(authErrors[k])} placeholder={ph} value={signInForm[k]}
                          onChange={e => setSignInForm(f => ({ ...f, [k]: e.target.value }))} />
                        {authErrors[k] && <div style={S.err}>{authErrors[k]}</div>}
                      </div>
                    ))}
                    <button style={{ ...S.btn1, marginTop: "6px" }} onClick={handleSignIn}>Sign In</button>
                  </div>
                ) : (
                  <div>
                    {[["name","Full Name","text","Your name"],["email","Email Address","email","your@email.com"],["password","Password","password","Min. 6 characters"],["confirm","Confirm Password","password","Confirm password"]].map(([k, lbl, type, ph]) => (
                      <div key={k} style={{ marginBottom: "11px" }}>
                        <label style={S.label}>{lbl}</label>
                        <input type={type} style={S.inp(authErrors[k])} placeholder={ph} value={signUpForm[k]}
                          onChange={e => setSignUpForm(f => ({ ...f, [k]: e.target.value }))} />
                        {authErrors[k] && <div style={S.err}>{authErrors[k]}</div>}
                      </div>
                    ))}
                    <button style={{ ...S.btn1, marginTop: "6px" }} onClick={handleSignUp}>Create Account</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {showStoreMenu && <div style={{ position: "fixed", inset: 0, zIndex: 40 }} onClick={() => setShowStoreMenu(false)} />}
    </div>
  );
}