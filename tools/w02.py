#!/usr/bin/env python3
"""W02: versioned save, critical hits, enemy death fx, pause sheet with build info."""
import shutil

GAME = '/workspace/azeroth-survivors/game.js'
shutil.copyfile(GAME, '/tmp/game_backup.js')
s = open(GAME).read()


def rep(old, new):
    global s
    assert s.count(old) == 1, 'anchor %d: %r' % (s.count(old), old[:70])
    s = s.replace(old, new, 1)


# ------------------------------------------------------------------ save system
old_meta = s[s.index("  var meta = { shards: 0"):s.index("  function metaMods() {")]
rep(old_meta, """  var SAVE_VERSION = 2;
  var meta = { shards: 0, weapon: 0, armor: 0, talents: {}, unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive' };
  var saveBroken = false;

  function clampInt(v, lo, hi) {
    v = Math.round(Number(v));
    if (!isFinite(v)) { return lo; }
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function sanitizeMeta(raw) {
    var out = { shards: 0, weapon: 0, armor: 0, talents: {}, unlocked: { glaive: 1, chaos: 1 }, pick: 'glaive' };
    if (!raw || typeof raw !== 'object') { return out; }
    out.shards = clampInt(raw.shards, 0, 99999999);
    out.weapon = clampInt(raw.weapon, 0, ARM_MAX);
    out.armor = clampInt(raw.armor, 0, ARM_MAX);
    if (raw.talents && typeof raw.talents === 'object') {
      for (var tid in META_TALENTS) {
        var lvl = clampInt(raw.talents[tid] || 0, 0, META_TALENTS[tid].max);
        if (lvl > 0) { out.talents[tid] = lvl; }
      }
    }
    if (raw.unlocked && typeof raw.unlocked === 'object') {
      for (var rk in RACK) { if (raw.unlocked[rk]) { out.unlocked[rk] = 1; } }
    }
    out.unlocked.glaive = 1;
    out.unlocked.chaos = 1;
    if (raw.pick && RACK[raw.pick] && out.unlocked[raw.pick]) { out.pick = raw.pick; }
    return out;
  }

  function migrateMeta(raw) {
    if (!raw || typeof raw !== 'object') { return sanitizeMeta(null); }
    var version = clampInt(raw.v || 1, 1, SAVE_VERSION);
    if (version < 2) {
      if (!raw.unlocked) { raw.unlocked = { glaive: 1, chaos: 1 }; }
      if (!raw.pick) { raw.pick = 'glaive'; }
    }
    return sanitizeMeta(raw);
  }

  function loadMeta() {
    var raw = null;
    try { raw = localStorage.getItem(META_KEY); } catch (e) { raw = null; }
    if (!raw) { return; }
    try {
      var parsed = JSON.parse(raw);
      meta = migrateMeta(parsed);
      if (!parsed.v || parsed.v < SAVE_VERSION) {
        try { localStorage.setItem(META_KEY, JSON.stringify(serializeMeta())); } catch (e) {}
      }
    } catch (e) {
      saveBroken = true;
      try { localStorage.setItem('azeroth.meta.corrupt', raw); } catch (e2) {}
      meta = sanitizeMeta(null);
    }
  }

  function serializeMeta() {
    var out = { v: SAVE_VERSION, shards: meta.shards, weapon: meta.weapon, armor: meta.armor,
      talents: meta.talents, unlocked: meta.unlocked, pick: meta.pick };
    return out;
  }

  function saveMeta() {
    try {
      localStorage.setItem('azeroth.meta.bak', localStorage.getItem(META_KEY) || '');
      localStorage.setItem(META_KEY, JSON.stringify(serializeMeta()));
    } catch (e) {}
  }

  function exportSave() {
    var payload = { v: SAVE_VERSION, meta: serializeMeta(), best: Math.round(best), endless: endlessUnlocked };
    var json = JSON.stringify(payload);
    if (typeof btoa === 'function') {
      try { return 'AZ1:' + btoa(unescape(encodeURIComponent(json))); } catch (e) { return 'AZ0:' + json; }
    }
    return 'AZ0:' + json;
  }

  function importSave(text) {
    if (!text || typeof text !== 'string') { return 'vuoto'; }
    var body = text.trim();
    var json = body;
    if (body.indexOf('AZ1:') === 0) {
      try { json = decodeURIComponent(escape(atob(body.slice(4)))); } catch (e) { return 'formato non riconosciuto'; }
    } else if (body.indexOf('AZ0:') === 0) {
      json = body.slice(4);
    }
    var data;
    try { data = JSON.parse(json); } catch (e) { return 'JSON non valido'; }
    var incoming = data && data.meta ? data.meta : data;
    if (!incoming || typeof incoming !== 'object') { return 'nessun salvataggio dentro'; }
    meta = migrateMeta(incoming);
    if (data && typeof data.best === 'number' && isFinite(data.best)) {
      best = Math.max(0, Math.round(data.best));
      try { localStorage.setItem('azeroth.best.v1', String(best)); } catch (e) {}
    }
    if (data && data.endless) {
      endlessUnlocked = true;
      try { localStorage.setItem('azeroth.endless', '1'); } catch (e) {}
      refreshEndlessButton();
    }
    saveMeta();
    renderStation(HUB.open);
    return null;
  }

  loadMeta();

""")

# ------------------------------------------------------------- crit + death fx
rep("""  var cam = { x: 0, y: 0 };
  var enemies = [], proj = [], eproj = [], rings = [], zones = [], pulses = [];""",
    """  var cam = { x: 0, y: 0 };
  var deaths = [];
  var enemies = [], proj = [], eproj = [], rings = [], zones = [], pulses = [];""")

rep("""    P.regen = 0.35 + 0.7 * (p.regen || 0);""",
    """    P.regen = 0.35 + 0.7 * (p.regen || 0);
    P.crit = Math.min(0.55, 0.06 + 0.02 * (p.might || 0) + 0.015 * ((meta.talents && meta.talents.force) || 0));
    P.critMul = 2.0;""")

rep("""  function addDamageNumber(x, y, val) {
    dmgNumbers.push({ x: x + rand(-5, 5), y: y - 6, val: val, life: 0.7, vy: -48 });
    if (dmgNumbers.length > 60) { dmgNumbers.shift(); }
  }""",
    """  function addDamageNumber(x, y, val, crit) {
    dmgNumbers.push({ x: x + rand(-5, 5), y: y - 6, val: val, life: crit ? 0.95 : 0.7, vy: crit ? -62 : -48, crit: !!crit });
    if (dmgNumbers.length > 60) { dmgNumbers.shift(); }
  }

  function addDeathFx(e) {
    deaths.push({ x: e.x, y: e.y, r: e.r, art: e.art, col: e.col, life: e.boss ? 0.6 : 0.34, max: e.boss ? 0.6 : 0.34 });
    if (deaths.length > 40) { deaths.shift(); }
  }

  function updateDeaths(dt) {
    for (var i = deaths.length - 1; i >= 0; i--) {
      deaths[i].life -= dt;
      if (deaths[i].life <= 0) { deaths.splice(i, 1); }
    }
  }""")

rep("""  function damageEnemy(e, dmg, sx, sy) {
    if (e.dead) { return; }
    e.hp -= dmg;
    e.flash = 0.09;""",
    """  function damageEnemy(e, dmg, sx, sy, element) {
    if (e.dead) { return; }
    var crit = false;
    if (P.crit > 0 && Math.random() < P.crit) {
      crit = true;
      dmg *= P.critMul;
      S.hitstop = Math.max(S.hitstop, 0.03);
      if (!S.shakeOff) { S.shake = Math.max(S.shake, 3.5); }
    }
    e.hp -= dmg;
    e.flash = crit ? 0.16 : 0.09;
    if (element) {
      addParticle(e.x, e.y, element, crit ? 130 : 80, crit ? 6 : 3);
    }""")

rep("""    addDamageNumber(e.x, e.y - e.r, Math.round(dmg));
    if (e.hp <= 0) { killEnemy(e); }""",
    """    addDamageNumber(e.x, e.y - e.r, Math.round(dmg), crit);
    if (e.hp <= 0) { killEnemy(e); }""")

rep("""  function killEnemy(e) {
    if (e.dead) { return; }
    e.dead = true;
    S.kills++;
    S.deadFlag = true;
    addParticle(e.x, e.y, e.col, e.boss ? 300 : 150, e.boss ? 40 : 8);""",
    """  function killEnemy(e) {
    if (e.dead) { return; }
    e.dead = true;
    S.kills++;
    S.deadFlag = true;
    addDeathFx(e);
    addParticle(e.x, e.y, e.col, e.boss ? 300 : 150, e.boss ? 40 : 8);""")

# crit damage numbers get their own look
rep("""      var str = String(n.val);
      var ax = Math.round((n.x - cam.x) / ART - textW(str) / 2);
      var ay = Math.round((n.y - cam.y) / ART);
      pxText(str, ax, ay, a > 0.6 ? '#ffffff' : '#9fd6ff');""",
    """      var str = n.crit ? n.val + '!' : String(n.val);
      var ax = Math.round((n.x - cam.x) / ART - textW(str) / 2);
      var ay = Math.round((n.y - cam.y) / ART);
      if (n.crit) {
        pxText(str, ax + 1, ay + 1, 'rgba(0,0,0,0.7)');
        pxText(str, ax, ay, a > 0.5 ? '#ffe066' : '#ffb340');
      } else {
        pxText(str, ax, ay, a > 0.6 ? '#ffffff' : '#9fd6ff');
      }""")

# death dissolve drawing, right before the projectile pass
rep("""    for (i = 0; i < proj.length; i++) {
      p = proj[i];""",
    """    for (i = 0; i < deaths.length; i++) {
      var dth = deaths[i];
      var dt2 = dth.life / dth.max;
      var art = ENEMY_ART[dth.art];
      var gw = art ? art.w * ART * art.scale : dth.r * 2;
      var gh = art ? art.h * ART * art.scale : dth.r * 2;
      g2.globalAlpha = Math.max(0, dt2) * 0.85;
      var sc = 1 + (1 - dt2) * 0.45;
      var img = enemyWhite[dth.art] || enemyCanvas[dth.art];
      if (img) {
        g2.drawImage(img, Math.round(dth.x - cam.x - gw * sc / 2), Math.round(dth.y - cam.y - gh * sc / 2),
          Math.round(gw * sc), Math.round(gh * sc));
      }
      g2.strokeStyle = 'rgba(255,255,255,' + (0.5 * dt2).toFixed(2) + ')';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.arc(dth.x - cam.x, dth.y - cam.y, dth.r * (1 + (1 - dt2) * 1.6), 0, TAU);
      g2.stroke();
      g2.fillStyle = dth.col;
      for (var sh = 0; sh < 4; sh++) {
        var sa = (sh / 4) * TAU + dt2 * 2;
        var sr = dth.r * (1 + (1 - dt2) * 1.4);
        g2.fillRect(dth.x - cam.x + Math.cos(sa) * sr, dth.y - cam.y + Math.sin(sa) * sr, 2, 2);
      }
      g2.globalAlpha = 1;
    }

    for (i = 0; i < proj.length; i++) {
      p = proj[i];""")

rep("""  function updateFx(dt) {""",
    """  function updateFx(dt) {
    updateDeaths(dt);""")

# shake can be turned off
rep("""    var sx = 0, sy = 0;
    if (S.shake > 0.5) {""",
    """    var sx = 0, sy = 0;
    if (S.shake > 0.5 && !S.shakeOff) {""")

# element colours for weapon hits: tag projectiles and area hits
rep("""  function hitRadius(x, y, r, dmg) {""",
    """  function weaponElement(id) {
    return WEAPONS[id] ? WEAPONS[id].col : null;
  }

  function hitRadius(x, y, r, dmg, element) {""")

open(GAME, 'w').write(s)
print('save + crit + death fx applied')
