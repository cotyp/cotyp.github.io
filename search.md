---
layout: default
title: Search
permalink: /search/
---
<h1 class="page-title">Search</h1>

<div class="filters">
  <input id="q" type="search" placeholder="Search titles, games, authors, publishers, designers">
  <div class="filter-row">
    <label>Post type
      <select id="category">
        <option value="">All</option>
        <option>Opinion</option><option>Lego</option><option>Review</option>
        <option>Preview</option><option>How to play</option><option>Travel</option>
        <option>My Week in Plays</option>
      </select>
    </label>
    <label>Game type
      <select id="game_type">
        <option value="">All</option>
        <option>Card game</option><option>Dice</option><option>Roll and write</option>
        <option>Party</option><option>Strategy</option>
      </select>
    </label>
    <label>Players
      <select id="players">
        <option value="">Any</option>
        <option>1</option><option>2</option><option>3</option><option>4</option>
        <option>5</option><option>6</option><option value="6+">6+</option>
      </select>
    </label>
    <label>Publisher
      <select id="publisher"><option value="">All</option></select>
    </label>
    <label>Designer
      <select id="designer"><option value="">All</option></select>
    </label>
  </div>
  <button id="reset" type="button">Clear filters</button>
</div>

<p id="count" class="meta"></p>
<ul id="results" class="post-list"></ul>

<script>window.SEARCH_URL = "{{ '/search.json' | relative_url }}";</script>
<script src="{{ '/assets/search.js' | relative_url }}"></script>
