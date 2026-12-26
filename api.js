/* =========================================================
   Joy Land Art — MOCK API LAYER
   ---------------------------------------------------------
   This is the ONLY file that touches data.
   Every page reads and writes through this module, and every
   method returns a Promise, so replacing it with real HTTP
   calls is a swap, not a rebuild.

   To go live, replace each method body with a fetch() to your
   backend and keep the same method names and return shapes.
   See README.md, section "Replacing the mock API".
   ========================================================= */
(function (global) {
  "use strict";

  const KEYS = {
    orders: "joyland.orders.v1",
    joins: "joyland.joins.v1",
    bourse: "joyland.bourse.v1",
    lang: "joyland.lang"
  };

  const NETWORK_DELAY = 160;

  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms === undefined ? NETWORK_DELAY : ms);
    });
  }

  function readStore(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function makeRef(prefix) {
    const now = new Date();
    const stamp =
      String(now.getFullYear()).slice(2) +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0");
    const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
    return prefix + "-" + stamp + "-" + rand;
  }

  /* ---------------- Catalogue (demo data) ---------------- */

  const CATEGORIES = [
    { id: "paintings", ar: "لوحات", en: "Paintings" },
    { id: "sculptures", ar: "منحوتات", en: "Sculptures" },
    { id: "design", ar: "تصميم فني", en: "Art Design" },
    { id: "digital", ar: "فن رقمي", en: "Digital Art" },
    { id: "mixed", ar: "أعمال مختلطة", en: "Mixed Media" },
    { id: "handmade", ar: "أعمال يدوية", en: "Handmade" }
  ];

  const ARTISTS = [
    {
      id: "sara",
      name: { ar: "سارة النيل", en: "Sarah El-Nile" },
      bio: {
        ar: "فنانة تعمل على اللون والضوء، ومهتمة بالمشاهد التي تتحول مع الوقت.",
        en: "An artist working with colour and light, drawn to scenes that change with time."
      }
    },
    {
      id: "ahmed",
      name: { ar: "أحمد كريم", en: "Ahmed Karim" },
      bio: {
        ar: "فنان بصري يجمع بين المشهد الطبيعي والوسائط الرقمية في أعماله.",
        en: "A visual artist mixing landscape and digital media in his work."
      }
    },
    {
      id: "laila",
      name: { ar: "ليلى حسن", en: "Laila Hassan" },
      bio: {
        ar: "فنانة تجريبية تعمل على الطبقات والملمس والمساحات الهادئة.",
        en: "An experimental artist working with layers, texture and quiet space."
      }
    },
    {
      id: "mona",
      name: { ar: "منى فؤاد", en: "Mona Fouad" },
      bio: {
        ar: "نحاتة وحرفية تعمل بالطين والخامات الطبيعية.",
        en: "A sculptor and maker working with clay and natural materials."
      }
    },
    {
      id: "karim",
      name: { ar: "كريم منصور", en: "Karim Mansour" },
      bio: {
        ar: "مصمم فني يعمل على الخط والحرف العربي في صياغات معاصرة.",
        en: "A designer working with Arabic letterforms in contemporary form."
      }
    }
  ];

  const PAINTINGS = [
    {
      id: "golden",
      image: "img/img_renoir-flowers.jpg",
      credit: { title: "Still Life with Flowers and Prickly Pears", artist: "Auguste Renoir", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "الألوان الذهبية", en: "Golden Colours" },
      artistId: "sara",
      category: "paintings",
      price: 40000,
      size: { ar: "120 × 90 سم", en: "120 × 90 cm" },
      desc: {
        ar: "مساحات ذهبية دافئة تتغير مع الضوء، مبنية على طبقات من اللون.",
        en: "Warm golden fields that shift with the light, built in layers of colour."
      },
      art: "radial-gradient(circle at 32% 28%, #F6DC96 0%, #E3AE43 34%, #B8761F 64%, #6B3A0E 100%)",
      bourse: { likes: 1248, change: "+12.5%" }
    },
    {
      id: "breeze",
      image: "img/img_seascape.jpg",
      credit: { title: "Seascape", artist: "Walter Shirlaw", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "نسيم البحر", en: "Sea Breeze" },
      artistId: "ahmed",
      category: "paintings",
      price: 32500,
      size: { ar: "100 × 80 سم", en: "100 × 80 cm" },
      desc: {
        ar: "سطح مائي هادئ وسماء مفتوحة، بلون بارد يوازن حرارة المشهد.",
        en: "Still water and open sky, in cool tones that balance the warmth of the scene."
      },
      art: "linear-gradient(165deg, #D6E6EF 0%, #8FB9CE 42%, #3F6E8A 74%, #1B3A52 100%)",
      bourse: { likes: 986, change: "+8.3%" }
    },
    {
      id: "desert",
      image: "img/img_vangogh-wheat.jpg",
      credit: { title: "Wheat Field with Cypresses", artist: "Vincent van Gogh", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "الصحراء الهادئة", en: "The Quiet Desert" },
      artistId: "laila",
      category: "paintings",
      price: 27800,
      size: { ar: "110 × 85 سم", en: "110 × 85 cm" },
      desc: {
        ar: "رمال ناعمة وخط أفق واسع، عمل يعتمد على السكون أكثر من التفصيل.",
        en: "Soft sand and a wide horizon; a work built on stillness more than detail."
      },
      art: "linear-gradient(150deg, #F8E9C9 0%, #E3BC82 38%, #B5834A 72%, #7A4E28 100%)",
      bourse: { likes: 754, change: "+5.2%" }
    },
    {
      id: "palms",
      image: "img/img_roesen-flowers.jpg",
      credit: { title: "Still Life: Flowers and Fruit", artist: "Severin Roesen", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "ظل النخيل", en: "Shadow of the Palms" },
      artistId: "sara",
      category: "paintings",
      price: 18500,
      size: { ar: "80 × 60 سم", en: "80 × 60 cm" },
      desc: {
        ar: "ظلال طويلة على أرضية ترابية، بلون أخضر عميق ولمسة ذهبية.",
        en: "Long shadows across earthen ground, in deep green with a touch of gold."
      },
      art: "linear-gradient(200deg, #14532D 0%, #2E7B4B 38%, #8FA83F 70%, #D9B85C 100%)"
    },
    {
      id: "clay",
      image: "img/img_eros-bronze.jpg",
      credit: { title: "Bronze statue of Eros sleeping", artist: "Unknown", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "رقصة الطين", en: "Clay Dance" },
      artistId: "mona",
      category: "sculptures",
      price: 22000,
      size: { ar: "45 × 30 × 30 سم", en: "45 × 30 × 30 cm" },
      desc: {
        ar: "شكل طيني ملتف يحتفظ بأثر اليد في سطحه.",
        en: "A coiled clay form that keeps the mark of the hand on its surface."
      },
      art: "radial-gradient(circle at 58% 34%, #EFC3A0 0%, #C4713F 46%, #7A3A1C 100%)"
    },
    {
      id: "arabic-line",
      image: "img/img_tile.jpg",
      credit: { title: "Tile from a Frieze", artist: "Unknown", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "خط عربي حر", en: "Free Arabic Line" },
      artistId: "karim",
      category: "design",
      price: 9500,
      size: { ar: "70 × 50 سم", en: "70 × 50 cm" },
      desc: {
        ar: "حروف عربية ممدودة في مساحة بيضاء، بضربة واحدة متصلة.",
        en: "Extended Arabic letters on white space, drawn in one continuous stroke."
      },
      art: "linear-gradient(135deg, #FFF8EC 0%, #EFDC9E 46%, #C9A227 72%, #14284B 100%)"
    },
    {
      id: "digital-city",
      image: "img/img_tile.jpg",
      credit: { title: "Tile from a Frieze", artist: "Unknown", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "مدينة رقمية", en: "Digital City" },
      artistId: "ahmed",
      category: "digital",
      price: 14000,
      size: { ar: "رقمي - طبعة محدودة", en: "Digital - limited print" },
      desc: {
        ar: "مشهد حضري مبني بالضوء، من طبقات رقمية متتابعة.",
        en: "An urban scene built from light, layer by layer in the digital studio."
      },
      art: "linear-gradient(180deg, #14284B 0%, #2A3F66 52%, #B4551F 84%, #E4712B 100%)"
    },
    {
      id: "layers",
      image: "img/img_fantin-flowers.jpg",
      credit: { title: "Still Life with Flowers and Fruit", artist: "Henri Fantin-Latour", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "طبقات", en: "Layers" },
      artistId: "laila",
      category: "mixed",
      price: 26500,
      size: { ar: "95 × 70 سم", en: "95 × 70 cm" },
      desc: {
        ar: "خامات متعددة فوق بعضها، كل طبقة تترك أثرا في التي تحتها.",
        en: "Mixed materials stacked over one another, each layer leaving its mark."
      },
      art: "linear-gradient(120deg, #C9A227 0%, #E4712B 34%, #14532D 68%, #14284B 100%)"
    },
    {
      id: "basket",
      image: "img/img_roesen-flowers.jpg",
      credit: { title: "Still Life: Flowers and Fruit", artist: "Severin Roesen", museum: "The Metropolitan Museum of Art", license: "CC0" },
      title: { ar: "سلة من القش", en: "Straw Basket" },
      artistId: "mona",
      category: "handmade",
      price: 4800,
      size: { ar: "35 × 35 سم", en: "35 × 35 cm" },
      desc: {
        ar: "عمل يدوي من القش المجدول، بنمط متكرر وطبيعي.",
        en: "A hand-woven straw piece, in a repeating natural pattern."
      },
      art: "linear-gradient(160deg, #F4E3BE 0%, #D8B775 48%, #A9821F 100%)"
    }
  ];

  /* ---------------- Demo audience data ----------------
     Names and points here are demo data. There is no accounts system
     behind them: nothing here is earned per user, stored per user or paid out. */
  const LEADER_HANDLES = [
    "Sara M.", "Omar H.", "Layla K.", "Youssef A.", "Nour S.",
    "Hana T.", "Karim B.", "Mona R.", "Ali F.", "Dina W."
  ];
  const LEADER_SHARE = [1, 0.72, 0.58, 0.47, 0.39, 0.33, 0.28, 0.24, 0.21, 0.18];

  /* Gift tiers: 1 point per 10 EGP of the gift price. Demo only - no payment. */
  const GIFT_TIERS = [
    { egp: 250, points: 25 },
    { egp: 500, points: 50 },
    { egp: 1000, points: 100 },
    { egp: 2500, points: 250 }
  ];

  function leadersFor(painting) {
    const base =
      (painting.bourse && painting.bourse.likes ? painting.bourse.likes * 7 : Math.round(painting.price / 40)) + 180;
    return LEADER_HANDLES.map(function (name, i) {
      return { rank: i + 1, name: name, points: Math.round(base * LEADER_SHARE[i]) };
    });
  }

  /* ---------------- Internal helpers ---------------- */

  function artistById(id) {
    return ARTISTS.filter(function (a) {
      return a.id === id;
    })[0];
  }

  function decorate(painting) {
    const artist = artistById(painting.artistId);
    const category = CATEGORIES.filter(function (c) {
      return c.id === painting.category;
    })[0];
    return {
      id: painting.id,
      title: painting.title,
      artist: { id: artist.id, name: artist.name },
      category: { id: category.id, ar: category.ar, en: category.en },
      price: painting.price,
      currency: "EGP",
      size: painting.size,
      desc: painting.desc,
      art: painting.art,
      image: painting.image || null,
      leaders: leadersFor(painting),
      credit: painting.credit ? clone(painting.credit) : null,
      bourse: painting.bourse ? { likes: painting.bourse.likes, change: painting.bourse.change } : null
    };
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    const needle = q.trim().toLowerCase();
    if (!needle) return true;
    const haystack = [
      item.title.ar,
      item.title.en,
      item.artist.name.ar,
      item.artist.name.en,
      item.category.ar,
      item.category.en,
      item.desc.ar,
      item.desc.en
    ]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(needle) !== -1;
  }

  function bourseState() {
    const saved = readStore(KEYS.bourse, null);
    const state = { points: {}, likes: {} };
    PAINTINGS.forEach(function (p) {
      if (!p.bourse) return;
      const base = p.bourse.likes;
      const sp = saved && saved.points ? saved.points[p.id] : undefined;
      const sl = saved && saved.likes ? saved.likes[p.id] : undefined;
      state.points[p.id] = typeof sp === "number" ? sp : base;
      state.likes[p.id] = typeof sl === "number" ? sl : base;
    });
    return state;
  }

  function saveBourse(state) {
    writeStore(KEYS.bourse, { points: state.points, likes: state.likes });
  }

  /* ---------------- Public API ---------------- */

  const API = {
    /* --- preferences --- */
    getLang: function () {
      return wait(0).then(function () {
        try {
          return global.localStorage.getItem(KEYS.lang) === "en" ? "en" : "ar";
        } catch (e) {
          return "ar";
        }
      });
    },

    setLang: function (lang) {
      return wait(0).then(function () {
        const value = lang === "en" ? "en" : "ar";
        try {
          global.localStorage.setItem(KEYS.lang, value);
        } catch (e) {}
        return value;
      });
    },

    /* --- catalogue --- */
    listCategories: function () {
      return wait().then(function () {
        return clone(CATEGORIES);
      });
    },

    listPaintings: function (filters) {
      const f = filters || {};
      return wait().then(function () {
        return PAINTINGS.map(decorate)
          .filter(function (item) {
            return !f.category || f.category === "all" || item.category.id === f.category;
          })
          .filter(function (item) {
            return matchesQuery(item, f.q);
          })
          .map(function (item) {
            return item;
          });
      });
    },

    getPainting: function (id) {
      return wait().then(function () {
        const found = PAINTINGS.filter(function (p) {
          return p.id === id;
        })[0];
        if (!found) throw new Error("PAINTING_NOT_FOUND");
        return decorate(found);
      });
    },

    listGiftTiers: function () {
      return wait(60).then(function () {
        return clone(GIFT_TIERS);
      });
    },

    listArtists: function () {
      return wait().then(function () {
        return ARTISTS.map(function (artist) {
          const works = PAINTINGS.filter(function (p) {
            return p.artistId === artist.id;
          }).length;
          return { id: artist.id, name: clone(artist.name), bio: clone(artist.bio), works: works };
        });
      });
    },

    getArtist: function (id) {
      return wait().then(function () {
        const artist = artistById(id);
        if (!artist) throw new Error("ARTIST_NOT_FOUND");
        const works = PAINTINGS.filter(function (p) {
          return p.artistId === id;
        }).map(decorate);
        return { id: artist.id, name: clone(artist.name), bio: clone(artist.bio), works: works };
      });
    },

    /* --- bourse --- */
    getBourse: function () {
      return wait().then(function () {
        const state = bourseState();
        const list = PAINTINGS.filter(function (p) {
          return !!p.bourse;
        })
          .map(function (p) {
            const item = decorate(p);
            item.points = state.points[p.id];
            item.likes = state.likes[p.id];
            return item;
          })
          .sort(function (a, b) {
            if (b.points !== a.points) return b.points - a.points;
            return b.likes - a.likes;
          });
        list.forEach(function (item, i) {
          item.rank = i + 1;
        });
        return list;
      });
    },

    like: function (id) {
      return wait().then(function () {
        const state = bourseState();
        if (typeof state.points[id] !== "number") throw new Error("NOT_IN_BOURSE");
        state.points[id] += 1;
        state.likes[id] += 1;
        saveBourse(state);
        return { id: id, points: state.points[id], likes: state.likes[id] };
      });
    },

    gift: function (id, value) {
      return wait().then(function () {
        const amount = parseInt(value, 10);
        if (![50, 100, 500].includes(amount)) throw new Error("BAD_GIFT_VALUE");
        const state = bourseState();
        if (typeof state.points[id] !== "number") throw new Error("NOT_IN_BOURSE");
        state.points[id] += amount;
        saveBourse(state);
        return { id: id, points: state.points[id], likes: state.likes[id], value: amount };
      });
    },

    resetBourse: function () {
      return wait().then(function () {
        try {
          global.localStorage.removeItem(KEYS.bourse);
        } catch (e) {}
        return true;
      });
    },

    /* --- orders / purchase --- */
    createOrder: function (paintingId) {
      return wait().then(function () {
        const painting = PAINTINGS.filter(function (p) {
          return p.id === paintingId;
        })[0];
        if (!painting) throw new Error("PAINTING_NOT_FOUND");
        const decorated = decorate(painting);
        const orders = readStore(KEYS.orders, []);
        const order = {
          id: "ord-" + Date.now().toString(36),
          ref: makeRef("JL"),
          paintingId: painting.id,
          title: clone(painting.title),
          artist: clone(decorated.artist.name),
          category: clone(decorated.category),
          size: clone(painting.size),
          art: painting.art,
          subtotal: painting.price,
          total: painting.price,
          currency: "EGP",
          status: "awaiting_payment",
          createdAt: new Date().toISOString(),
          paidAt: null
        };
        orders.unshift(order);
        writeStore(KEYS.orders, orders.slice(0, 50));
        return clone(order);
      });
    },

    getOrder: function (orderId) {
      return wait().then(function () {
        const orders = readStore(KEYS.orders, []);
        const order = orders.filter(function (o) {
          return o.id === orderId;
        })[0];
        if (!order) throw new Error("ORDER_NOT_FOUND");
        return clone(order);
      });
    },

    payOrder: function (orderId) {
      return wait().then(function () {
        const orders = readStore(KEYS.orders, []);
        const index = orders.findIndex(function (o) {
          return o.id === orderId;
        });
        if (index === -1) throw new Error("ORDER_NOT_FOUND");
        if (orders[index].status === "demo_paid") return clone(orders[index]);
        orders[index].status = "demo_paid";
        orders[index].paidAt = new Date().toISOString();
        writeStore(KEYS.orders, orders);
        return clone(orders[index]);
      });
    },

    listOrders: function () {
      return wait().then(function () {
        return clone(readStore(KEYS.orders, []));
      });
    },

    /* --- join the artists community --- */
    joinArtist: function (payload) {
      return wait().then(function () {
        const data = payload || {};
        const errors = {};
        const name = (data.name || "").trim();
        const email = (data.email || "").trim();
        const discipline = (data.discipline || "").trim();

        if (name.length < 2) errors.name = "NAME_REQUIRED";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "EMAIL_INVALID";
        if (!discipline) errors.discipline = "DISCIPLINE_REQUIRED";

        if (Object.keys(errors).length) {
          return { ok: false, errors: errors };
        }

        const applications = readStore(KEYS.joins, []);
        const record = {
          id: "join-" + Date.now().toString(36),
          ref: makeRef("JLA"),
          name: name,
          email: email,
          discipline: discipline,
          message: (data.message || "").trim(),
          createdAt: new Date().toISOString()
        };
        applications.unshift(record);
        writeStore(KEYS.joins, applications.slice(0, 100));
        return { ok: true, application: clone(record) };
      });
    }
  };

  global.JLApi = API;
})(window);
