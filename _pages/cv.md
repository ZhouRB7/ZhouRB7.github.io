---
layout: archive
title: "CV"
hide_title: true
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<div class="cv-content" markdown="1">

Education
------
* Ph.D. in School of Computer Science, Nanjing University, 2026.9 – present
  * I am a member of the [Laboratory of Advanced Networking and Data Science (LANDS)](https://cs.nju.edu.cn/lands/index.htm), supervised by Professor [Guihai Chen](https://cs.nju.edu.cn/gchen/) and co-advised by Professor [Haipeng Dai](https://cs.nju.edu.cn/daihp/) & Assistant Professor [Meng Li](https://njulimn.github.io/index.html).
* B.CS., [School of Intelligence Science and Technology, Nanjing University](https://is.nju.edu.cn/main.htm), 2022.9 – 2026.6

{% comment %}
Work experience
======
* Spring 2024: Academic Pages Collaborator
  * GitHub University
  * Duties includes: Updates and improvements to template
  * Supervisor: The Users

* Fall 2015: Research Assistant
  * GitHub University
  * Duties included: Merging pull requests
  * Supervisor: Professor Hub

* Summer 2015: Research Assistant
  * GitHub University
  * Duties included: Tagging issues
  * Supervisor: Professor Git
  
{% endcomment %}

Research Interests
------
* Affective computing
* On-device intelligence systems
* Large multimodal models for sensing

Previous Research
------
* Learned indexes for in-memory databases

Publications
------
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
{% comment %}
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
  
Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
{% endcomment %}

Service and leadership
------
* Served on Nanjing University’s Hunan admissions team for four consecutive years as an undergraduate.

Contact
------
[Office address and WeChat]({{ '/' | relative_url }}#contact)

</div>
