const HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>3XA.DEV | Art, Design, Code</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Condensed:wght@200;800&display=swap" rel="stylesheet">
<script src="https://www.google.com/recaptcha/api.js" async defer></script>
<style>
    :root {
        --bg-light: #f5f5f7;
        --text-dark: #1a1a1a;
        --link-blue: #002244;
        --grad-blue: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        /* Liquid Glass Variables */
        --glass-bg: rgba(255, 255, 255, 0.45);
        --glass-border: rgba(255, 255, 255, 0.2);
        --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
    }
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    body {
        font-family: 'IBM Plex Sans Condensed', sans-serif;
        font-weight: 200;
        background-color: var(--bg-light);
        color: var(--text-dark);
        line-height: 1.6;
        overflow-x: hidden;
    }

    h1, h2, h3 { font-weight: 800; letter-spacing: -0.02em; }
    a { color: var(--link-blue); text-decoration: none; transition: opacity 0.3s ease; }
    a:hover { opacity: 0.6; }
    
    /* The Glassmorphism Effect */
    .glass {
        background: var(--glass-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--glass-border);
        box-shadow: var(--glass-shadow);
        border-radius: 16px;
    }

    /* Navigation */
    nav {
        position: fixed; top: 0; width: 100%; padding: 1.5rem 2rem;
        display: flex; justify-content: space-between; align-items: center; z-index: 100;
    }
    .brand { font-weight: 800; font-size: 1.5rem; letter-spacing: -1px; }
    .nav-links a { font-weight: 800; font-size: 1.1rem; text-transform: uppercase; margin-left: 2.5rem; color: var(--text-dark);}
    
    .container { max-width: 1200px; margin: 0 auto; padding: 10rem 2rem 5rem; min-height: 100vh; }
    
    /* Lazy SPA Routing */
    .section { display: none; animation: fadeIn 0.4s ease-out forwards; opacity: 0; transform: translateY(15px); }
    .section.active { display: block; }
    @keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }

    /* Typography */
    .hero-text { font-size: clamp(3.5rem, 8vw, 7rem); line-height: 0.9; margin-bottom: 2rem; text-transform: uppercase; }
    .lead { font-size: 1.5rem; max-width: 650px; margin-bottom: 3rem; }

    /* Buttons */
    .btn {
        background: var(--grad-blue);
        color: white;
        border: none;
        padding: 1rem 2.5rem;
        font-family: inherit;
        font-weight: 800;
        font-size: 1.2rem;
        border-radius: 50px;
        cursor: pointer;
        transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s;
        text-transform: uppercase;
        display: inline-block;
    }
    .btn:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(79, 172, 254, 0.3); }

    /* Portfolio Layout */
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; margin-top: 2rem; }
    .card { padding: 2.5rem; display: flex; flex-direction: column; min-height: 300px; transition: transform 0.3s; }
    .card:hover { transform: translateY(-5px); }
    .card h3 { font-size: 2rem; margin-bottom: 1rem; }
    .card p { margin-bottom: 1rem; }
    .card a { margin-top: auto; font-weight: 800; font-size: 1.2rem; }

    /* Contact Form */
    .big-email { font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 800; color: var(--link-blue); display: block; margin: 2rem 0; word-break: break-all; line-height: 1;}
    .contact-form { padding: 3rem; margin-top: 3rem; max-width: 800px; }
    input, textarea {
        width: 100%; padding: 1rem 0; margin-bottom: 2rem;
        background: transparent; border: none; border-bottom: 2px solid rgba(26, 26, 26, 0.2);
        font-family: inherit; font-size: 1.2rem; font-weight: 200; outline: none; color: var(--text-dark);
        transition: border-color 0.3s;
    }
    input:focus, textarea:focus { border-color: var(--link-blue); }
    #formStatus { margin-top: 1.5rem; font-weight: 800; text-transform: uppercase; }

    /* GDPR Banner */
    #cookie-banner {
        position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
        width: 90%; max-width: 700px; padding: 1.5rem 2rem;
        z-index: 1000; display: flex; justify-content: space-between; align-items: center; gap: 2rem;
    }
    #cookie-banner.hidden { display: none; }
    .cookie-btn { background: var(--text-dark); color: var(--bg-light); padding: 0.8rem 1.5rem; border: none; cursor: pointer; font-weight: 800; font-family: inherit; border-radius: 8px; text-transform: uppercase; }
</style>
</head>
<body>

<nav class="glass">
    <div class="brand">3XA.DEV</div>
    <div class="nav-links">
        <a href="#home" onclick="nav('home')">Home</a>
        <a href="#portfolio" onclick="nav('portfolio')">Work</a>
        <a href="#contact" onclick="nav('contact')">Contact</a>
    </div>
</nav>

<div class="container">
    <main id="home" class="section active">
        <h1 class="hero-text">Design<br>The Void.</h1>
        <p class="lead">Art, design, and code stripped of the unnecessary. We build frictionless digital experiences because the internet is already cluttered enough. No filler. Just function.</p>
        <button class="btn" onclick="nav('portfolio')">View the archive</button>
    </main>

    <section id="portfolio" class="section">
        <h2 class="hero-text">Archive</h2>
        <p class="lead">A curated selection of things that actually work. Big text, zero distractions.</p>
        
        <div class="grid">
            <div class="card glass">
                <h3>01 / Headless Architecture</h3>
                <p>Decoupled systems pushing data faster than your attention span dissipates.</p>
                <a href="#">Explore →</a>
            </div>
            <div class="card glass">
                <h3>02 / Brand Identity</h3>
                <p>Minimalist vectors and brutalist typography for people who hate noise.</p>
                <a href="#">Explore →</a>
            </div>
            <div class="card glass">
                <h3>03 / Interactive Surfaces</h3>
                <p>UI that feels less like a screen and more like polished glass.</p>
                <a href="#">Explore →</a>
            </div>
        </div>
    </section>

    <section id="contact" class="section">
        <h2 class="hero-text">Initiate</h2>
        <p class="lead">Send a message. Assuming we aren't drowning in fifty other projects, we might even reply.</p>
        
        <a href="mailto:requests@3xa.dev" class="big-email">requests@3xa.dev</a>
        
        <form id="contactForm" class="contact-form glass">
            <input type="text" name="name" placeholder="Who are you?" required>
            <input type="email" name="email" placeholder="Where do we reply?" required>
            <textarea name="message" rows="3" placeholder="What exactly is the problem?" required></textarea>
            
            <div class="g-recaptcha" data-sitekey="6LeqmzwtAAAAACJVH6_mILXwOmKU-muuH0ghisAz" style="margin-bottom: 2rem;"></div>
            
            <button type="submit" class="btn" id="submitBtn">Submit</button>
            <div id="formStatus"></div>
        </form>
    </section>
    
    <section id="privacy" class="section">
        <h2 class="hero-text" style="font-size: clamp(2rem, 5vw, 4rem);">Privacy Policy</h2>
        <div style="max-width: 800px; margin-top: 2rem;">
            <p style="margin-bottom: 1rem;">We collect standard analytical data because it's the 21st century and total anonymity is a myth. We don't sell your data because, frankly, it isn't worth that much to us.</p>
            <p>If you fill out the contact form, we hold onto your email just long enough to reply or ignore you, depending on the severity of your request. By using this site, you agree to these mildly cynical but legally compliant terms.</p>
        </div>
    </section>
</div>

<div id="cookie-banner" class="glass">
    <p>We use cookies to pretend we care about your user experience. It's the law. <a href="#privacy" onclick="nav('privacy')" style="text-decoration: underline;">Read the policy</a>.</p>
    <button class="cookie-btn" onclick="document.getElementById('cookie-banner').classList.add('hidden')">Accept</button>
</div>

<script>
    // Minimalist router 
    function nav(id) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    window.addEventListener('hashchange', () => {
        let hash = window.location.hash.replace('#', '') || 'home';
        if(document.getElementById(hash)) nav(hash);
    });

    // Handle AJAX Form Submission & reCAPTCHA Verification
    document.getElementById('contactForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        const status = document.getElementById('formStatus');
        
        btn.innerText = 'Transmitting...';
        status.innerText = '';
        
        try {
            const formData = new FormData(e.target);
            const res = await fetch('/api/submit', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            
            if (res.ok) {
                status.innerText = data.message || 'Message tossed into the void successfully.';
                status.style.color = 'var(--link-blue)';
                e.target.reset();
                grecaptcha.reset();
            } else {
                status.innerText = data.error || 'Failure.';
                status.style.color = '#ff4444';
            }
        } catch (err) {
            status.innerText = 'The network betrayed us. Try again.';
            status.style.color = '#ff4444';
        }
        btn.innerText = 'Submit';
    });
</script>
</body>
</html>
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // If it's a POST to our fake API endpoint, validate the CAPTCHA
    if (request.method === 'POST' && url.pathname === '/api/submit') {
      try {
        const formData = await request.formData();
        const token = formData.get('g-recaptcha-response');

        if (!token) {
          return new Response(JSON.stringify({ error: 'You forgot the CAPTCHA. Are you a bot?' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Validate the token against Google's servers
        const verifyResponse = await fetch('https://www.google.com/recaptcha/api/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: '6LeqmzwtAAAAAFC7JumryC0hBZu4LY06ZDUTrOmH',
            response: token
          }).toString()
        });

        const verifyData = await verifyResponse.json();

        if (!verifyData.success) {
          return new Response(JSON.stringify({ error: 'Google thinks you are a robot. Try again.' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        /* NOTE: Reaching this point means the human actually proved their humanity. 
           In a perfect world, you would trigger a fetch request here to an email API 
           (like Resend, SendGrid, or Mailgun) to actually deliver the payload. 
        */

        return new Response(JSON.stringify({ success: true, message: 'Your humanity has been verified. We will reply if we feel like it.' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });

      } catch (err) {
        return new Response(JSON.stringify({ error: 'The server choked on your request.' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // Otherwise, serve the sprawling void of your HTML interface
    return new Response(HTML, {
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
      },
    });
  },
};
