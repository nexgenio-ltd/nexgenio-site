/**
 * Shared footer: one source for every page (static and blog).
 * Class names start with nxf so page styles do not reach them.
 */
export const footer = `<!-- FOOTER --><style id="nxf">
.nxf{background:#215675!important;color:#D5E3EC;font-family:"Red Hat Text",Arial,sans-serif;font-size:16px;line-height:1.5;text-align:left;padding:0 40px!important;border:0!important;margin:0}
.nxf *{box-sizing:border-box}.nxf-w{max-width:1200px;margin:0 auto}
.nxf-g{display:grid;grid-template-columns:1.75fr repeat(5,1fr);gap:32px;padding:76px 0 60px}
.nxf a{color:#D5E3EC;text-decoration:none;display:block;padding:5px 0;font-size:16px;font-weight:400}.nxf a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.nxf b{display:block;color:#fff;font-family:"Red Hat Display",Arial,sans-serif;font-weight:800;font-size:17px;margin-bottom:10px}
.nxf-n{font-family:"Red Hat Display",Arial,sans-serif;font-weight:800;font-size:30px;letter-spacing:-.02em;color:#fff;line-height:1.1}
.nxf p{margin:12px 0 20px;max-width:24ch;color:#D5E3EC;font-size:16px;line-height:1.5}
.nxf .nxf-m{color:#fff;font-weight:700}.nxf-c{border-top:1px solid rgba(255,255,255,.24);padding:22px 0 30px;font-size:15px}
@media(max-width:1080px){.nxf-g{grid-template-columns:repeat(3,1fr)}.nxf-g>div:first-child{grid-column:1/-1}}
@media(max-width:820px){.nxf{padding:0 24px!important}.nxf-g{grid-template-columns:1fr 1fr;padding-top:56px}}
</style>
<footer class="nxf" id="contact"><div class="nxf-w"><div class="nxf-g">
<div><div class="nxf-n">NexGenio</div><p>Operational resilience and security, integrated.</p><a class="nxf-m" href="mailto:contact@nexgenio.com">contact@nexgenio.com</a><a class="nxf-m" href="tel:+35627780376">+356 2778 0376</a></div>
<div><b>Advisory</b><a href="/strategy.html">Strategy</a><a href="/architecture.html">Architecture</a><a href="/implementation.html">Implementation</a><a href="/integration.html">Integration</a><a href="/vciso.html">vCISO</a><a href="/risk.html">Risk</a></div>
<div><b>Further services</b><a href="/pentesting.html">Penetration testing</a><a href="/red-teaming.html">Red teaming</a><a href="/code-review.html">Code review</a><a href="/security-hardening.html">Security hardening</a><a href="/soc.html">SOC</a></div>
<div><b>Obligations</b><a href="/nis2.html">NIS2</a><a href="/dora.html">DORA</a><a href="/gdpr.html">GDPR</a><a href="/eu-ai-act.html">EU AI Act</a><a href="/marisk.html">MaRisk</a><a href="/pci-dss.html">PCI DSS</a></div>
<div><b>Standards</b><a href="/iso-27001.html">ISO 27001</a><a href="/iso-22301.html">ISO 22301</a><a href="/iso-42001.html">ISO 42001</a></div>
<div><b>Company</b><a href="/about.html">About</a><a href="/training/index.html">Academy</a><a href="/geniothek.html">GenioThek</a><a href="/insights/index.html">Insights</a><a href="/impressum.html">Impressum</a><a href="/legal/terms.html">Terms of Sale</a><a href="/legal/privacy.html">Privacy Policy</a><a href="#" data-cc="show-preferencesModal">Cookie Settings</a></div>
</div><div class="nxf-c">© NexGenio LTD</div></div></footer><!-- /FOOTER -->`;
