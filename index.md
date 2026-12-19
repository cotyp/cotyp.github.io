---
layout: default
title: Home
---
<h1 class="page-title">Latest posts</h1>
<p><a class="button" href="{{ '/search/' | relative_url }}">Search all posts</a></p>
<ul class="post-list">
{% for post in site.posts limit: 10 %}
  <li class="result">
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <p class="meta">{{ post.category }} · {{ post.date | date: "%b %-d, %Y" }}</p>
  </li>
{% endfor %}
</ul>
