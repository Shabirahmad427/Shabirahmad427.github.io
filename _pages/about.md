---
permalink: /
title: "Enzyme simulation"
description: "Shabir Ahmad, PhD researcher at UNICAMP, simulates how cellulose-degrading enzymes move, bind and react."
layout: default
redirect_from:
  - /about/
  - /about.html
---
<section class="hero band">
  <div class="intro">
    <h1>I simulate how enzymes break down cellulose</h1>
    <p>I am Shabir Ahmad, a PhD researcher in theoretical physical chemistry at the University of Campinas, Brazil. I use molecular dynamics, enhanced sampling and QM/MM to connect the motion of carbohydrate-active enzymes to their chemistry.</p>
    <p class="acts"><a class="btn" href="/cv/">View CV</a> <a class="btn line" href="mailto:shabirjan427@gmail.com">Email me</a></p>
  </div>
  <figure class="chart">
    <h2>Loop 2 moves 2.6 times more in wild&#8209;type <i>Hi</i>Cel6A than in the D416A mutant</h2>
    <div class="key"><span><i style="background:var(--s1)"></i>Wild type</span><span><i style="background:var(--s2)"></i>D416A</span><span><i style="background:var(--s3)"></i>D405N</span></div>
    <div id="rmsf" role="img" aria-label="Line chart of backbone fluctuation for each residue in wild-type HiCel6A and the D416A and D405N mutants. Values are in the table below."></div>
    <figcaption>Backbone fluctuation (RMSF, Å) by residue. Mean of three 2 µs simulations per enzyme, with cellooctaose bound. From <a href="/publication/hicel6a-2026">Ahmad et al., 2026</a>; <a href="https://github.com/Shabirahmad427/HiCel6A">data on GitHub</a>.</figcaption>
    <details><summary>Loop averages and range across simulations</summary>
    <div class="scroll"><table><thead><tr><th>Mean RMSF, Å</th><th>Wild type</th><th>D416A</th><th>D405N</th></tr></thead><tbody>
    <tr><th>Loop 1 (174–191)</th><td>2.49 <small>1.61–3.22</small></td><td>1.86 <small>1.52–2.18</small></td><td>1.54 <small>1.37–1.84</small></td></tr>
    <tr><th>Loop 2 (307–330)</th><td>2.35 <small>1.61–2.93</small></td><td>0.90 <small>0.81–0.98</small></td><td>1.78 <small>1.48–1.97</small></td></tr>
    <tr><th>Loop 3 (355–391)</th><td>1.32 <small>1.00–1.58</small></td><td>0.87 <small>0.80–0.98</small></td><td>1.06 <small>0.87–1.21</small></td></tr>
    <tr><th>Loop 4 (397–435)</th><td>1.38 <small>1.28–1.51</small></td><td>0.95 <small>0.92–1.00</small></td><td>1.17 <small>1.02–1.46</small></td></tr>
    </tbody></table></div></details>
  </figure>
</section>
<script type="application/json" id="rmsf-data">{{ site.data.rmsf | jsonify }}</script>
<section class="band about">
  <img src="/images/portrait.jpg" width="640" height="640" alt="Shabir Ahmad outdoors, with trees and a river behind">
  <div>
    <h2>Looking for a postdoctoral position from March 2027</h2>
    <p>I expect to defend my PhD in February 2027, supervised by Prof. Munir S. Skaf at the Center for Computing in Engineering and Sciences. I am interested in enzyme simulation, biomass conversion and computational enzyme engineering.</p>
    <p>I came to simulation from biology: a BSc in zoology in Pakistan, then an MSc in cell and molecular biology at UFRGS with Prof. Hugo Verli, working on drug targets and vaccine candidates for ticks and the pathogens they carry.</p>
    <p class="links">{% include profiles.html %}</p>
  </div>
</section>
<section class="band tint">
  <div class="split"><h2>Publications</h2><a href="/publications/">Details and metrics</a></div>
  {% assign pubs = site.publications | sort: "date" | reverse %}<div class="minis">{% for p in pubs %}{% include pub-mini.html %}{% endfor %}</div>
</section>
