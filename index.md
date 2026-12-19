---
layout: default
title: Home
---
<style>
  .category-nav { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin: -.5rem 0 2.5rem; }
  .category-nav a {
    font-family: var(--serif); font-size: .8rem; letter-spacing: .08em; text-transform: uppercase;
    text-decoration: none; border: 1px solid var(--line); padding: .45rem .9rem; min-height: 40px;
    display: inline-flex; align-items: center;
  }
  .category-nav a:hover { background: var(--ink); color: #fff; }
  .category-section { margin: 0 0 3.5rem; scroll-margin-top: 90px; }
  .section-head {
    display: flex; justify-content: space-between; align-items: baseline; gap: 1rem;
    border-bottom: 1px solid var(--hair); padding-bottom: .6rem; margin-bottom: 1.5rem;
  }
  .section-title { font-family: var(--serif); font-weight: 400; font-size: 1.4rem; letter-spacing: .05em; text-transform: uppercase; margin: 0; }
  .see-all { font-family: var(--serif); font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; }
</style>

<h1 class="blog-title">The Blog</h1>

{% assign cats = "Review|Preview|How to play|Opinion|Lego|Travel|My Week in Plays" | split: "|" %}

<nav class="category-nav" aria-label="Post types">
  {% for cat in cats %}
    <a href="#{{ cat | slugify }}">{{ cat }}</a>
  {% endfor %}
</nav>

{% for cat in cats %}
  {% assign items = site.posts | where: "category", cat %}
  {% if items.size > 0 %}
  <section class="category-section" id="{{ cat | slugify }}">
    <div class="section-head">
      <h2 class="section-title">{{ cat }}</h2>
      <a class="see-all" href="{{ '/search/?category=' | append: cat | url_encode | relative_url }}">See all</a>
    </div>
    <ul class="post-grid">
      {% for post in items limit: 4 %}
        <li class="card">
          <a class="card-image{% unless post.image %} no-image{% endunless %}" href="{{ post.url | relative_url }}">
            {% if post.image %}<img src="{{ post.image | relative_url }}" alt="" loading="lazy">{% endif %}
          </a>
          <div class="card-body">
            <p class="card-byline">{% if post.author %}{{ post.author }}<br>{% endif %}{{ post.date | date: "%b %-d, %Y" }}</p>
            <h3 class="card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
            {% if post.description %}<p class="card-excerpt">{{ post.description }}</p>{% endif %}
            {% if post.game_type %}<p class="card-footer">{{ post.game_type | join: ", " }}</p>{% endif %}
          </div>
        </li>
      {% endfor %}
    </ul>
  </section>
  {% endif %}
{% endfor %}

<p class="center"><a class="button" href="{{ '/search/' | relative_url }}">Search all posts</a></p>
