import { useEffect, useState } from "react";

/*
  VIGNAN SCHOOLS — SCHOLARSHIP DRIVE | 06 DECEMBER 2026
  Replace your existing src/App.jsx with this complete file.
  Place scholarship-student.webp inside your project's public/ folder.
  Original Google Apps Script endpoint retained from supplied code.
*/

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwVyHjKILC9tpbaKKpq7XES0mt6o9ZyFvhZfix8R2wm0E9aiqz1gLlC4o7dljFEjdoi/exec";
const PHONE = "9701933455";
const BRANCHES = [
  { name: "Patancheru", address: "Chinna Kanjarla, Doultabad Road, Patancheru", label: "Vignan Vidyalayam" },
  { name: "Medchal", address: "Court Road, Medchal", label: "Vignan Global Gen School" },
  { name: "ECIL", address: "Lotus Colony, Shiva Sai Enclave, ECIL", label: "Vignan Global Gen School" },
  { name: "Ghatkesar", address: "Kondapur Village, Ghatkesar Mandal", label: "Vignan School, Ghatkesar" },
];
const SCHOLARSHIPS = [
  { no: "01", title: "Full Fee Waiver", description: "For outstanding performers, subject to scholarship eligibility and terms.", tone: "gold" },
  { no: "02", title: "Partial Scholarship", description: "Scholarship support for eligible students based on their performance.", tone: "mint" },
  { no: "03", title: "Fee Benefits", description: "Additional fee benefits may be available as per the scholarship criteria.", tone: "lavender" },
];
const FAQS = [
  { q: "When is the Scholarship Drive?", a: "Sunday, 6 December 2026." },
  { q: "Which branches are participating?", a: "Patancheru, Medchal, ECIL and Ghatkesar." },
  { q: "What scholarship benefits are available?", a: "Full fee waivers, partial scholarships and fee benefits. Awards are subject to eligibility, assessment and the school's terms." },
  { q: "How can I register my child?", a: "Fill in the registration form on this page. For assistance, call 97019 33455." },
];

export default function App() {
  const [form, setForm] = useState({ name: "", parent: "", phone: "", grade: "", branch: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(-1);
  const [menuSolid, setMenuSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setMenuSolid(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goForm(branch = "") {
    if (branch) setForm(current => ({ ...current, branch }));
    document.getElementById("reg-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setStatus("");
    if (!form.name.trim() || !form.phone.trim() || !form.grade || !form.branch) {
      setError("Please complete all required fields.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    try {
      const params = new URLSearchParams({
        name: form.name.trim(),
        parent: form.parent.trim(),
        phone: form.phone.trim(),
        grade: form.grade,
        branch: form.branch,
      });
      // Existing Google Apps Script uses GET + no-cors. Browser cannot verify
      // actual sheet insertion with an opaque response; confirmation is not guaranteed.
      await fetch(`${SHEET_URL}?${params}`, { method: "GET", mode: "no-cors" });
      setStatus("Your registration request has been sent. Please contact the school if you need confirmation.");
    } catch (err) {
      setError("Unable to send your registration. Please call us and we'll help you register.");
    } finally {
      setLoading(false);
    }
  }

  return <div className="vs-scholarship">
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800&display=swap');
      .vs-scholarship{--navy:#1833a2;--deep:#16256e;--pink:#94177e;--hot:#df2a98;--ink:#17213b;--muted:#59647a;--line:#e6e9f1;font-family:'DM Sans',Arial,sans-serif;color:var(--ink);background:#fff;overflow-x:hidden}
      .vs-scholarship *{box-sizing:border-box}
      .vs-scholarship button,.vs-scholarship input,.vs-scholarship select{font:inherit}
      .vs-scholarship button{cursor:pointer}
      .vs-scholarship h1,.vs-scholarship h2,.vs-scholarship h3,.vs-scholarship p{margin:0}
      .vs-scholarship a{text-decoration:none}
      .vs-scholarship .wrap{width:min(1180px,calc(100% - 44px));margin:auto}
      .vs-scholarship .nav{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.95);backdrop-filter:blur(16px);border-bottom:1px solid #e7eaf1;padding:14px 0;transition:box-shadow .2s}
      .vs-scholarship .nav.solid{box-shadow:0 8px 24px rgba(17,32,80,.08)}
      .vs-scholarship .nav-inner{display:flex;align-items:center;justify-content:space-between;gap:16px}
      .vs-scholarship .brand{display:flex;align-items:center;gap:11px;font-family:Outfit,sans-serif;font-weight:800;font-size:20px;color:var(--deep);letter-spacing:-.4px}
      .vs-scholarship .brand-mark{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:linear-gradient(145deg,var(--navy),var(--pink));color:white;font-size:22px}
      .vs-scholarship .brand small{display:block;font-size:10px;letter-spacing:2px;font-weight:700;color:var(--muted);margin-top:-3px}
      .vs-scholarship .nav-links{display:flex;align-items:center;gap:22px}
      .vs-scholarship .nav-links>a{color:var(--ink);font-size:13px;font-weight:700}
      .vs-scholarship .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 22px;border-radius:9px;border:1px solid transparent;background:var(--pink);color:#fff;font-weight:800;font-size:13px;line-height:1.3;transition:transform .2s,background .2s,box-shadow .2s}
      .vs-scholarship .btn:hover{transform:translateY(-2px);background:#791169;box-shadow:0 10px 24px rgba(148,23,126,.2)}
      .vs-scholarship .btn-outline{background:white;color:var(--deep);border-color:#cbd4ef}
      .vs-scholarship .btn-outline:hover{background:#f4f6ff;color:var(--deep)}
      .vs-scholarship .hero{background:#f5f7fd;position:relative;padding:72px 0 60px;overflow:hidden}
      .vs-scholarship .hero:before{content:'';position:absolute;width:520px;height:520px;right:-260px;top:-230px;background:#e8eafe;border-radius:50%;filter:blur(7px)}
      .vs-scholarship .hero-grid{position:relative;display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);align-items:center;gap:55px}
      .vs-scholarship .eyebrow{display:inline-flex;align-items:center;gap:8px;color:var(--pink);font-size:12px;font-weight:800;letter-spacing:1.3px;text-transform:uppercase;margin-bottom:20px}
      .vs-scholarship .eyebrow:before{content:'';display:block;width:20px;height:3px;background:var(--pink);border-radius:8px}
      .vs-scholarship .hero h1{font-family:Outfit,sans-serif;font-size:clamp(40px,4.9vw,68px);line-height:1.07;letter-spacing:-2.3px;font-weight:800;color:var(--deep);max-width:670px}
      .vs-scholarship .hero h1 em{font-style:normal;color:var(--pink)}
      .vs-scholarship .hero-lead{font-size:17px;line-height:1.75;color:#47536d;max-width:520px;margin-top:20px}
      .vs-scholarship .hero-date{display:inline-flex;align-items:center;gap:10px;margin:26px 0 30px;padding:11px 16px;border-radius:8px;background:#fff;border:1px solid #e0e4f0;color:var(--deep);font-weight:800;font-size:14px}
      .vs-scholarship .hero-actions{display:flex;flex-wrap:wrap;gap:12px}
      .vs-scholarship .hero-photo{position:relative;min-height:490px;display:flex;justify-content:center;align-items:flex-end}
      .vs-scholarship .photo-back{position:absolute;inset:30px 4px 6px 30px;background:#e5eaff;border-radius:220px 220px 22px 22px}
      .vs-scholarship .hero-photo img{position:relative;display:block;width:100%;height:480px;object-fit:cover;object-position:center top;border-radius:220px 220px 22px 22px;box-shadow:0 25px 50px rgba(23,40,97,.15)}
      .vs-scholarship .image-note{position:absolute;bottom:22px;left:-25px;max-width:220px;padding:16px 17px;background:#fff;border-radius:12px;box-shadow:0 14px 36px rgba(22,36,93,.13);font-size:13px;line-height:1.5;font-weight:700;color:var(--ink)}
      .vs-scholarship .image-note strong{display:block;color:var(--pink);font-size:15px;margin-bottom:3px}
      .vs-scholarship .micro{display:flex;flex-wrap:wrap;gap:15px;margin-top:25px;color:#5f6981;font-size:12px;font-weight:700}
      .vs-scholarship .micro span:before{content:'✓';color:#159c67;margin-right:6px}
      .vs-scholarship .section{padding:85px 0}
      .vs-scholarship .section-soft{background:#fafbff}
      .vs-scholarship .center{text-align:center}
      .vs-scholarship .section-title{font-family:Outfit,sans-serif;font-size:clamp(30px,3vw,43px);font-weight:800;letter-spacing:-1.2px;line-height:1.2;color:var(--deep);margin-bottom:12px}
      .vs-scholarship .section-copy{font-size:15px;color:var(--muted);line-height:1.75;max-width:650px;margin:0 auto}
      .vs-scholarship .rewards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:38px}
      .vs-scholarship .reward{border:1px solid #e4e7ef;border-radius:16px;padding:28px;background:#fff;min-height:225px;box-shadow:0 5px 25px rgba(18,38,91,.035)}
      .vs-scholarship .reward .reward-no{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;font-size:16px;font-weight:800;margin-bottom:21px}
      .vs-scholarship .reward.gold .reward-no{background:#fff0c9;color:#ac6900}
      .vs-scholarship .reward.mint .reward-no{background:#d6f7e7;color:#098353}
      .vs-scholarship .reward.lavender .reward-no{background:#eee5ff;color:#7842ba}
      .vs-scholarship .reward h3{font-family:Outfit,sans-serif;font-size:22px;color:var(--deep);margin-bottom:9px}
      .vs-scholarship .reward p{font-size:13px;line-height:1.7;color:var(--muted)}
      .vs-scholarship .campus-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-top:36px}
      .vs-scholarship .campus{border:1px solid #e2e7f2;border-radius:13px;background:white;padding:25px 19px;display:flex;flex-direction:column;gap:8px}
      .vs-scholarship .campus .campus-tag{font-size:11px;letter-spacing:.5px;font-weight:800;color:var(--pink);text-transform:uppercase}
      .vs-scholarship .campus h3{font-family:Outfit,sans-serif;font-size:21px;color:var(--deep)}
      .vs-scholarship .campus p{font-size:12px;color:var(--muted);line-height:1.7;flex:1}
      .vs-scholarship .campus button{border:0;background:transparent;color:var(--pink);font-weight:800;text-align:left;padding:8px 0 0;font-size:12px}
      .vs-scholarship .form-zone{background:linear-gradient(130deg,#172a80 0%,#263da8 100%);padding:78px 0}
      .vs-scholarship .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
      .vs-scholarship .form-intro{color:white}
      .vs-scholarship .form-intro .eyebrow{color:#ffd0f1}
      .vs-scholarship .form-intro .eyebrow:before{background:#ffd0f1}
      .vs-scholarship .form-intro h2{font-family:Outfit,sans-serif;font-size:clamp(32px,3.5vw,47px);line-height:1.15;letter-spacing:-1px;margin-bottom:19px}
      .vs-scholarship .form-intro p{color:#e0e6ff;font-size:15px;line-height:1.8;max-width:430px}
      .vs-scholarship .form-steps{display:grid;gap:12px;margin-top:26px;font-size:13px;font-weight:700;color:#fff}
      .vs-scholarship .form-steps span{display:flex;align-items:center;gap:12px}
      .vs-scholarship .form-steps b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.15)}
      .vs-scholarship .form-card{background:white;border-radius:18px;padding:32px;box-shadow:0 20px 60px rgba(0,0,0,.12);scroll-margin-top:100px}
      .vs-scholarship .form-card h3{font-family:Outfit,sans-serif;font-size:25px;color:var(--deep);margin-bottom:7px}
      .vs-scholarship .form-card>p{font-size:13px;line-height:1.6;color:var(--muted);margin-bottom:21px}
      .vs-scholarship .fields{display:grid;grid-template-columns:1fr 1fr;gap:13px}
      .vs-scholarship label{font-size:11px;font-weight:800;color:#36415b;display:flex;flex-direction:column;gap:6px}
      .vs-scholarship input,.vs-scholarship select{display:block;width:100%;min-width:0;min-height:46px;padding:10px 12px;border:1px solid #d7ddeb;background:#fff;color:#17213b;border-radius:8px;font-size:13px;outline:none}
      .vs-scholarship input:focus,.vs-scholarship select:focus{border-color:var(--pink);box-shadow:0 0 0 3px rgba(148,23,126,.08)}
      .vs-scholarship .full{grid-column:1/-1}
      .vs-scholarship .submit{width:100%;margin-top:17px;min-height:49px}
      .vs-scholarship .submit:disabled{opacity:.6;cursor:wait}
      .vs-scholarship .legal-note{color:#8790a1;font-size:11px;line-height:1.6;margin-top:13px}
      .vs-scholarship .form-message{font-size:12px;line-height:1.5;padding:11px;border-radius:7px;margin-top:12px}
      .vs-scholarship .form-message.ok{background:#e9faf0;color:#15683b}
      .vs-scholarship .form-message.bad{background:#fff0f0;color:#a11c28}
      .vs-scholarship .faq-list{max-width:780px;margin:33px auto 0}
      .vs-scholarship .faq{border-bottom:1px solid #e1e5ed}
      .vs-scholarship .faq button{display:flex;align-items:center;justify-content:space-between;gap:15px;border:none;width:100%;text-align:left;background:transparent;color:var(--deep);font-weight:800;font-size:15px;padding:20px 0}
      .vs-scholarship .faq button span:last-child{font-size:22px;color:var(--pink)}
      .vs-scholarship .faq p{color:var(--muted);font-size:14px;line-height:1.75;padding:0 0 18px}
      .vs-scholarship .footer{background:#111d53;color:#d8def7;padding:30px 0}
      .vs-scholarship .footer-inner{display:flex;justify-content:space-between;gap:15px;align-items:center;flex-wrap:wrap;font-size:12px;line-height:1.8}
      .vs-scholarship .footer a{color:white;font-weight:800}
      .vs-scholarship .mobile-cta{display:none}
      @media(max-width:1020px){.vs-scholarship .hero-grid{gap:32px}.vs-scholarship .hero h1{font-size:47px}.vs-scholarship .campus-grid{grid-template-columns:repeat(2,1fr)}.vs-scholarship .form-grid{gap:35px}}
      @media(max-width:760px){.vs-scholarship .nav-links>a{display:none}.vs-scholarship .nav{padding:10px 0}.vs-scholarship .brand{font-size:17px}.vs-scholarship .brand-mark{width:32px;height:32px}.vs-scholarship .nav-links .btn{padding:10px 12px;font-size:12px}.vs-scholarship .hero{padding:45px 0 55px}.vs-scholarship .hero-grid{grid-template-columns:1fr}.vs-scholarship .hero h1{font-size:clamp(36px,8.6vw,55px);letter-spacing:-1.3px}.vs-scholarship .hero-photo{min-height:0;max-width:450px;width:90%;margin:20px auto 0}.vs-scholarship .hero-photo img{height:380px}.vs-scholarship .image-note{left:-10px}.vs-scholarship .section{padding:60px 0}.vs-scholarship .rewards{grid-template-columns:1fr;gap:13px}.vs-scholarship .reward{min-height:0;padding:22px}.vs-scholarship .form-grid{grid-template-columns:1fr;gap:28px}.vs-scholarship .form-zone{padding:60px 0}.vs-scholarship .mobile-cta{display:block;position:fixed;z-index:30;bottom:0;left:0;right:0;padding:10px 18px;background:#fff;border-top:1px solid #e5e8ee;box-shadow:0 -8px 28px rgba(0,0,0,.06)}.vs-scholarship .mobile-cta .btn{width:100%}.vs-scholarship .footer{padding-bottom:95px}}
      @media(max-width:480px){.vs-scholarship .wrap{width:calc(100% - 30px)}.vs-scholarship .hero-actions{flex-direction:column;align-items:stretch}.vs-scholarship .hero-actions .btn{width:100%}.vs-scholarship .hero-photo img{height:320px}.vs-scholarship .campus-grid{grid-template-columns:1fr}.vs-scholarship .form-card{padding:22px 17px}.vs-scholarship .fields{grid-template-columns:1fr}}
      @media(prefers-reduced-motion:reduce){.vs-scholarship *, .vs-scholarship *:before,.vs-scholarship *:after{transition:none!important;scroll-behavior:auto!important}}
    `}</style>

    <nav className={`nav ${menuSolid ? "solid" : ""}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="https://vignanschools.org/" aria-label="Vignan Schools home">
          <span className="brand-mark" aria-hidden="true">✦</span><span>VIGNAN <small>SCHOOLS</small></span>
        </a>
        <div className="nav-links"><a href="#scholarships">Scholarships</a><a href="#campuses">Participating Campuses</a><button className="btn" type="button" onClick={() => goForm()}>Register Now →</button></div>
      </div>
    </nav>

    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Vignan Schools Hyderabad</span>
            <h1>Every big dream deserves <em>a chance.</em></h1>
            <p className="hero-lead">Hyderabad's Biggest Scholarship Drive. An opportunity for young achievers to be recognised and take their next step with confidence.</p>
            <div className="hero-date"><span aria-hidden="true">📅</span> Sunday, 6 December 2026</div>
            <div className="hero-actions"><button type="button" className="btn" onClick={() => goForm()}>Register Your Child <span aria-hidden="true">→</span></button><a href={`tel:+91${PHONE}`} className="btn btn-outline">Talk to Admissions</a></div>
            <div className="micro"><span>Full Fee Waiver</span><span>Partial Scholarship</span><span>Fee Benefits</span></div>
          </div>
          <div className="hero-photo">
            <div className="photo-back" aria-hidden="true" />
            <img src="/scholarship-student.webp" alt="Student concentrating on her schoolwork" />
            <div className="image-note"><strong>Your potential matters.</strong>Explore scholarship opportunities across four participating campuses.</div>
          </div>
        </div>
      </section>

      <section id="scholarships" className="section">
        <div className="wrap"><div className="center"><span className="eyebrow">Recognition for effort and achievement</span><h2 className="section-title">Scholarships that open doors</h2><p className="section-copy">Different students shine in different ways. Our Scholarship Drive offers a chance to explore meaningful fee support based on the school's assessment and eligibility criteria.</p></div>
          <div className="rewards">{SCHOLARSHIPS.map(r => <article className={`reward ${r.tone}`} key={r.title}><span className="reward-no">{r.no}</span><h3>{r.title}</h3><p>{r.description}</p></article>)}</div>
        </div>
      </section>

      <section id="campuses" className="section section-soft">
        <div className="wrap"><div className="center"><span className="eyebrow">Participating locations</span><h2 className="section-title">Find your nearest Vignan campus</h2><p className="section-copy">The Scholarship Drive is applicable only at the four branches listed below.</p></div>
          <div className="campus-grid">{BRANCHES.map(b => <article className="campus" key={b.name}><span className="campus-tag">{b.label}</span><h3>{b.name}</h3><p>{b.address}, Telangana</p><button type="button" onClick={() => goForm(b.name)}>Register at {b.name} →</button></article>)}</div>
        </div>
      </section>

      <section className="form-zone" aria-label="Scholarship Drive registration">
        <div className="wrap form-grid">
          <div className="form-intro"><span className="eyebrow">Take the first step</span><h2>Help your child's potential go further.</h2><p>Register your interest for the Scholarship Drive on Sunday, 6 December 2026. Our admissions team can guide you through the process and participating campuses.</p><div className="form-steps"><span><b>1</b> Enter your child's details</span><span><b>2</b> Select a participating campus</span><span><b>3</b> Submit your registration request</span></div></div>
          <form id="reg-form" className="form-card" onSubmit={submit}><h3>Register your child</h3><p>Share a few details to get started. Fields marked * are required.</p>
            <div className="fields">
              <label className="full">Student's full name *<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="Enter student's name" /></label>
              <label className="full">Parent's name<input value={form.parent} onChange={e => setForm({...form,parent:e.target.value})} placeholder="Enter parent's name" /></label>
              <label className="full">Mobile number *<input type="tel" inputMode="numeric" maxLength={10} required value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} placeholder="10-digit mobile number" /></label>
              <label>Grade *<select required value={form.grade} onChange={e => setForm({...form,grade:e.target.value})}><option value="">Select grade</option>{Array.from({length:9},(_,i)=>`Grade ${i+1}`).map(g=><option key={g} value={g}>{g}</option>)}</select></label>
              <label>Branch *<select required value={form.branch} onChange={e => setForm({...form,branch:e.target.value})}><option value="">Select branch</option>{BRANCHES.map(b=><option key={b.name} value={b.name}>{b.name}</option>)}</select></label>
            </div>
            <button type="submit" className="btn submit" disabled={loading}>{loading ? "Sending registration..." : "Submit Registration →"}</button>
            {error && <div className="form-message bad" role="alert">{error}</div>}{status && <div className="form-message ok" role="status">{status}</div>}
            <p className="legal-note">Scholarship benefits are subject to the school's eligibility rules, assessment and applicable terms. Contact admissions for confirmation.</p>
          </form>
        </div>
      </section>

      <section className="section"><div className="wrap"><div className="center"><span className="eyebrow">Questions & answers</span><h2 className="section-title">Good to know before you register</h2></div><div className="faq-list">{FAQS.map((f,i)=><div className="faq" key={f.q}><button type="button" aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{f.q}</span><span aria-hidden="true">{openFaq===i?'−':'+'}</span></button>{openFaq===i&&<p>{f.a}</p>}</div>)}</div></div></section>
    </main>

    <footer className="footer"><div className="wrap footer-inner"><span>© 2026 Vignan Schools Hyderabad. Patancheru · Medchal · ECIL · Ghatkesar.</span><span>Admissions help: <a href={`tel:+91${PHONE}`}>{PHONE}</a> &nbsp; | &nbsp; <a href="https://vignanschools.org/">vignanschools.org</a></span></div></footer>
    <div className="mobile-cta"><button type="button" className="btn" onClick={()=>goForm()}>Register for Scholarship Drive →</button></div>
  </div>;
}
