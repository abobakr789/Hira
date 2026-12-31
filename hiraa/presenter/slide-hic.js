/* حراء: رسوم مكتبة HIRAA Icons (v13 وV1.4) وأيقونات خطية ونقاط ملوّنة بدل الإيموجي في شرائح العروض وقت العرض فقط، دون تعديل ملفات العروض (يُولَّد بـ _tools/hic/make_slide_hic.py) */
(function () {
    const P = {
      masks: '<path d="M2 3c3.3 1.4 6.7 1.4 10 0v7.5a5 5 0 0 1-10 0z"/><path d="M5 7.5h.01M9 7.5h.01M5 11.5c1.2 1 2.8 1 4 0"/><path d="M12 8c3.3 1.4 6.7 1.4 10 0v7.5a5 5 0 0 1-10 0"/><path d="M15 12.5h.01M19 12.5h.01M15 17.3c1.2-1 2.8-1 4 0"/>',
      hero: '<path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/>',
      telescope: '<path d="M4 13l12-6 2 4-12 6z"/><path d="M16 7l3-1.5 2 4-3 1.5"/><path d="M10 16l-3 5M10 16l3 5"/><path d="M3 12.5l1 2"/>',
      crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',
      robot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5M2 12v3M22 12v3"/><circle cx="12" cy="3.5" r="1"/>',
      feather: '<path d="M20 4c-7 0-13 5-13 12v4"/><path d="M20 4c0 8-5 13-12 13"/><path d="M7 20l-3 1M10 13h5M12 9h5"/>',
      print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
      edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
      write: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',
      book: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
      save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
      clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      up: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
      down: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
      trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
      repeat: '<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
      chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      phones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
      screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M10 7l5 3-5 3z"/>',
      mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>',
      users: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9"/>',
      medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 2h4l2 5 2-5h4l-2.5 8"/>',
      cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      compass: '<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',
      vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
      eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
      gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
      globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
      mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
      cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
      moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
      tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
      cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6"/>',
      cards: '<rect x="2" y="6" width="13" height="16" rx="2"/><path d="M8 2h12a2 2 0 0 1 2 2v14"/>',
      bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
      chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      star: '<path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/>',
      lanF: '<path d="M12 1.800v2.200M8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path fill="currentColor" fill-rule="evenodd" d="M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600h1.500l-1.700 10.800h-7L6.800 7.600zM12 9.600c1.900 2 2.300 3 2.300 4.100a2.300 2.300 0 0 1-4.600 0c0-1.100.4-2.100 2.300-4.100z"/>',
      home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
      bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
      image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
      pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      box: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
      scale: '<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
      bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
      phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
      teach: '<rect x="9" y="3" width="13" height="9" rx="1"/><circle cx="5" cy="8" r="2.5"/><path d="M1.5 21v-3.5A3.5 3.5 0 0 1 5 14h1.5l3.5-3"/>',
      map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
      type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
      puzzle: '<path d="M19.4 14.9a2.5 2.5 0 1 0 0-3.8V7h-4.1a2.5 2.5 0 1 0-3.8 0H7.4v4.1a2.5 2.5 0 1 1 0 3.8V19h4.1a2.5 2.5 0 1 1 3.8 0h4.1z"/>',
      sprout: '<path d="M12 22v-9"/><path d="M12 13C12 8 8 6 3 6c0 5 4 7 9 7zM12 11c0-4 3-6 8-6 0 4-3 6-8 6z"/>',
      hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
      mirror: '<ellipse cx="12" cy="10" rx="6" ry="8"/><path d="M12 18v4M8 22h8M10 6.5a3 3 0 0 1 2-1"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
      door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><path d="M15 12h.01"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mosque: '<path d="M12 3c-3 2-5 3.5-5 6.5h10C17 6.5 15 5 12 3z"/><path d="M5 21V12h14v9M10 21v-4a2 2 0 0 1 4 0v4M2 21h20M21 21V8M3 21V8"/>',
      ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
    };
    const M = { "↗": "ext", "🎒": "user", "🪞": "mirror", "⏰": "clock", "▶": "play", "🚪": "door", "👦": "user", "👧": "user", "🧒": "user", "🎖": "medal", "👋": "hand", "🖨": "print", "✏": "edit", "✎": "edit", "📝": "write", "✍": "write", "🖋": "write", "🗒": "write", "📖": "book", "📚": "book", "📘": "book", "📗": "book",
      "💾": "save", "📋": "clip", "➕": "plus", "📤": "up", "⬇": "down", "🗑": "trash", "🔁": "repeat", "🔄": "refresh", "📊": "chart", "📈": "chart", "✅": "check", "✔": "check",
      "🎧": "phones", "📽": "screen", "📺": "screen", "🎙": "mic", "👨‍👩‍👧": "users", "👥": "users", "👪": "users", "🏅": "medal", "🏆": "medal", "📅": "cal", "📆": "cal", "🗓": "cal",
      "🧭": "compass", "🔊": "vol", "👁": "eye", "👀": "eye", "🎁": "gift", "🔗": "link", "📎": "link", "🌍": "globe", "🎯": "target", "🎲": "shuffle", "🔀": "shuffle",
      "📄": "file", "📑": "file", "✉": "mail", "📧": "mail", "📬": "mail", "📷": "cam", "🔒": "lock", "🗂": "box", "🌙": "moon", "🔓": "unlock", "🎓": "cap", "💭": "chat", "🃏": "cards", "🔑": "lock", "🔔": "bell", "💬": "chat", "⭐": "star", "✨": "star", "★": "lanF", "☆": "star", "✦": "star",
      "🏠": "home", "🏡": "home", "⚡": "bolt", "🖼": "image", "🛠": "tool", "🔧": "tool", "📌": "pin", "📍": "pin", "📦": "box", "🗄": "box", "📁": "box", "🧳": "box", "⚖": "scale", "💡": "bulb", "📲": "phone", "🧑‍🏫": "teach", "👩‍🏫": "teach", "👨‍🏫": "teach", "🗺": "map", "🔤": "type", "🧩": "puzzle", "🌱": "sprout", "🙋": "hand", "🕌": "mosque", "🌟": "star", "📜": "file", "📒": "book", "🗣": "chat", "📮": "mail", "🛂": "file" };
    const keys = Object.keys(M).sort((a, b) => b.length - a.length);
    Object.assign(P, {"pause": "<path d=\"M8 5v14M16 5v14\"/>", "stop": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/>", "alert": "<path d=\"M12 3L2 20h20z\"/><path d=\"M12 10v4M12 17h.01\"/>", "hcoin": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\"/>", "mute": "<path d=\"M11 5L6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3\"/>", "thermo": "<path d=\"M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8M12 17h.01\"/>", "smile": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01\"/>", "flat": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8.5 15h7M9 9.5h.01M15 9.5h.01\"/>", "frown": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 16s1.5-2 4-2 4 2 4 2M9 9.5h.01M15 9.5h.01\"/>", "next": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "upar": "<path d=\"M12 19V5M6 11l6-6 6 6\"/>", "cross": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "heart": "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>", "skip": "<path d=\"M5 5l9 7-9 7zM18 5v14\"/>"});
    Object.assign(M, {"⏸": "pause", "⏹": "stop", "⏭": "skip", "⚠": "alert", "🪙": "hcoin", "🤫": "mute", "🔎": "search", "🔍": "search", "🕵": "search", "🌡": "thermo", "❓": "help", "❔": "help", "🙂": "smile", "😊": "smile", "😐": "flat", "😣": "frown", "😟": "frown", "🤔": "help", "➡": "next", "⬆": "upar", "❌": "cross", "💛": "heart", "⏱": "clock", "⏳": "clock", "🎡": "shuffle", "📂": "file", "🏮": "bulb", "🎬": "play", "🧰": "tool", "🪑": "users", "👑": "medal", "🧍": "user", "👫": "users", "👭": "users", "🧑": "user", "👷": "user", "🚦": "vol", "🙈": "eye", "🧹": "refresh", "🧠": "bulb", "🔠": "type", "🔢": "type", "🎭": "users", "🧊": "box", "🙌": "hand", "🎮": "puzzle", "🎟": "cards", "🌿": "sprout", "🧪": "tool", "🤝": "hand", "💎": "star", "🥉": "medal", "🥈": "medal", "🥇": "medal", "📣": "bell", "🎚": "tool", "🏁": "target", "📱": "phone", "🏫": "home", "📨": "mail", "👍": "check", "👤": "user", "✋": "hand", "🤲": "hand", "🎉": "star"});
    Object.assign(P, {"thumbup": "<path d=\"M7 10v12\"/><path d=\"M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z\"/>", "thumbdown": "<path d=\"M17 14V2\"/><path d=\"M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z\"/>", "grin": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M7.6 13.2h8.8a4.4 4.4 0 0 1-8.8 0z\"/><path d=\"M9 9.4h.01M15 9.4h.01\"/>", "sad": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 16.4s1.5-2 4-2 4 2 4 2M9 9.4h.01M15 9.4h.01\"/><path d=\"M8.4 12c-.7 1-.7 1.9 0 2.5.7-.6.7-1.5 0-2.5z\"/>", "angry": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 16.2s1.5-2 4-2 4 2 4 2M7.5 8l3 1.6M16.5 8l-3 1.6M9 11.6h.01M15 11.6h.01\"/>", "hug": "<circle cx=\"12\" cy=\"11\" r=\"7\"/><path d=\"M9 12.6s1 1.6 3 1.6 3-1.6 3-1.6M9.5 9h.01M14.5 9h.01\"/><path d=\"M2.5 21c1-3.2 3-4.4 5.2-4.4M21.5 21c-1-3.2-3-4.4-5.2-4.4\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "torch": "<path d=\"M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z\"/><path d=\"M6 6h12M12 12h.01\"/>", "tag": "<path d=\"M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z\"/><path d=\"M7.5 7.5h.01\"/>", "recycle": "<path d=\"M21 12a9 9 0 0 0-15.5-6.2L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M3 12a9 9 0 0 0 15.5 6.2L21 16\"/><path d=\"M16 16h5v5\"/>", "pointup": "<path d=\"M12 3v10\"/><path d=\"M8 7l4-4 4 4\"/><path d=\"M6 21v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4\"/>", "key": "<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"m21 2-9.6 9.6\"/><path d=\"m15.5 7.5 3 3L22 7l-3-3\"/>", "clap": "<path d=\"M4 20l5-5a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 0 2.8 0L20 10.5a2 2 0 0 0-2.8-2.8L14 11\"/><path d=\"M5 5l1.5 1.5M9 3v2M3 9h2\"/>"});
    Object.assign(M, {"👍": "thumbup", "👎": "thumbdown", "😀": "grin", "😃": "grin", "😄": "grin", "😢": "sad", "😭": "sad", "😠": "angry", "😡": "angry", "🤗": "hug", "🚫": "ban", "🔦": "torch", "🏷": "tag", "♻": "recycle", "👆": "pointup", "👏": "clap", "🔑": "key"});
    window.__HIC = { P, M, OVR: {"👍": "thumbup", "👎": "thumbdown", "😀": "grin", "😃": "grin", "😄": "grin", "😢": "sad", "😭": "sad", "😠": "angry", "😡": "angry", "🤗": "hug", "🚫": "ban", "🔦": "torch", "🏷": "tag", "♻": "recycle", "👆": "pointup", "👏": "clap", "🔑": "key"} };
  })();
  /* v410 «طابع بشري»: كل رمز تعبيري في نصوص الموقع يصير أيقونة خطية موحّدة، أو يُحذف إن كان زخرفة فقط.
     يعمل على كل ما يُرسم الآن أو لاحقًا. لا يمسّ: حقول الكتابة، نص القرآن، صور الكلمات في شرائح الصغار، الألعاب. */
  (function () {
    const H = window.__HIC; if (!H) return;
    const P = Object.assign({}, H.P, {
      alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
      sky: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
      shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
      help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
      x: '<path d="M18 6 6 18M6 6l12 12"/>',
      pause: '<circle cx="12" cy="12" r="10"/><path d="M10 9v6M14 9v6"/>',
      stop: '<circle cx="12" cy="12" r="10"/><rect x="9" y="9" width="6" height="6"/>',
      next: '<path d="m5 4 10 8-10 8zM19 5v14"/>',
      hourglass: '<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10M17 2c0 5-5 6-5 10s5 5 5 10"/>',
      kaaba: '<path d="M4 7l8-4 8 4v11l-8 4-8-4z"/><path d="M4 9.5l8 4 8-4"/>',
      heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
      school: '<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5"/>',
      coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v1.5M12 16v1.5"/>',
      flag: '<path d="M4 22V4M4 4h16v10H4"/><path d="M4 7.3h16M4 10.7h16"/>',
      ear: '<path d="M6 8.5a6 6 0 0 1 12 0c0 4-4 4.5-4 8a3 3 0 0 1-5.5 1.5"/><path d="M10 8.5a2 2 0 0 1 4 0"/>'
    });
    const M2 = Object.assign({}, H.M, {
      "⏳": "hourglass", "⌛": "hourglass", "⏱": "clock", "🕒": "clock", "🕐": "clock", "🧠": "bulb", "🌟": "star", "⚠": "alert", "🛡": "shield", "⚙": "gear", "❓": "help", "❔": "help",
      "❌": "x", "✖": "x", "⏸": "pause", "⏹": "stop", "⏭": "next", "▶️": "play", "🕋": "kaaba", "🕌": "mosque", "🇦🇪": "flag", "❤": "heart", "💗": "heart", "💚": "heart", "🤍": "heart",
      "🏫": "school", "💰": "coin", "💵": "coin", "👂": "ear", "🎤": "mic", "🥇": "medal", "🥈": "medal", "🥉": "medal", "🏆": "medal", "🎮": "puzzle", "🤝": "hand", "✋": "hand", "🤲": "hand",
      "🐪": "mosque", "🎭": "masks", "🦸": "hero", "🔭": "telescope", "👑": "crown", "🤖": "robot", "🪶": "feather", "🌠": "sky", "🌿": "sprout", "🌳": "sprout", "🌴": "sprout", "📜": "file", "📒": "book", "📓": "book", "📙": "book", "📕": "book", "🗒": "write", "📨": "mail", "🗃": "box", "🧪": "bulb", "🔬": "bulb",
      "📢": "vol", "📣": "vol", "🔈": "vol", "🔉": "vol", "🔇": "vol", "🧑‍🎓": "user", "👩‍🎓": "user", "👨‍🎓": "user", "👤": "user", "👩": "user", "👨": "user", "🧕": "user", "👴": "user", "👵": "user",
      "🏁": "target", "🚩": "pin", "📐": "tool", "🧮": "chart", "📉": "chart", "🗳": "box", "🪜": "chart", "🧾": "file", "📃": "file", "📰": "file", "🌐": "globe", "🗣": "chat", "🗨": "chat"
    });
    Object.keys(M2).forEach((k) => { if (H.OVR && H.OVR[k.replace(/\uFE0F/g, '')]) delete M2[k]; }); Object.assign(M2, H.OVR || {});
    const keys = Object.keys(M2).map((k) => k.replace(/️/g, "")).sort((a, b) => b.length - a.length);
    const MAP = {}; Object.keys(M2).forEach((k) => { MAP[k.replace(/️/g, "")] = M2[k]; });
    const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // emoji sequences (flags, ZWJ, keycaps excluded); typographic ✓ ✗ ✕ ☐ ← → are kept as they are
    const EMO = "(?:[\\u{1F1E6}-\\u{1F1FF}]{2}|(?:[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{26FF}\\u{2700}-\\u{2712}\\u{2714}\\u{2716}-\\u{2756}\\u{2758}-\\u{27BF}\\u{2B50}\\u{2B55}\\u{231A}\\u{231B}\\u{23E9}-\\u{23FA}\\u{25B6}\\u{25C0}\\u{2934}\\u{2935}\\u{2B05}-\\u{2B07}]|\\u{2605})\\uFE0F?(?:\\u200D[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]\\uFE0F?)*)";
    const RE = new RegExp("(" + keys.map(esc).join("|") + ")\\uFE0F?|" + EMO, "gu");
    const TEST = new RegExp("[\\u{1F1E6}-\\u{1F1FF}\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}\\u{231A}\\u{231B}\\u{23E9}-\\u{23FA}\\u{25B6}\\u{2605}]", "u");
    const DOTS = { "🔴": "#D64545", "🟠": "#E8892B", "🟡": "#E8B923", "🟢": "#2E9E5B", "🔵": "#2F6FD6", "🟣": "#7A4FC2", "⚪": "#D9DEE3", "⚫": "#333", "🟥": "#D64545", "🟧": "#E8892B", "🟨": "#E8B923", "🟩": "#2E9E5B", "🟦": "#2F6FD6" };
    const KEEP = new Set(["✓", "✗", "✕", "☐", "☑", "✔"]); // 23 Dec 2026 (teacher): the lantern replaces the star everywhere
    const SKIPC = "aside, .hb-keep, textarea, input, select, option, [contenteditable], script, style, svg, code, .qf, .td-quran, .quran-ref, .mf, .mk-ayah, .kid-ic, .kid-pic, .kid-boy, .ky-pic, [class^='arc'], [class*=' arc-'], #arcBox, .fc-card, .g-opt, .g-chip, .g-sentence, .em-keep, .rd-page .rd-art, .rd-page .rd-txt, .rd-words, .rd-conf, .rd-cv-art, .emoji-pick, .lv-podium, .race-list, .lv-board";
    const CS = document.currentScript && document.currentScript.src;
    const ART = CS ? CS.replace(/hiraa\/presenter\/slide-hic\.js.*$/, "art/") : "/art/";
    const LIB = {"❤": "icons-v13/heart", "🕌": "icons-v13/mosque", "🙏": "icons-v13/dua-hands", "🤲": "icons-v13/dua-hands", "🛤": "icons-v13/road", "🐪": "icons-v13/camel", "🐫": "icons-v13/camel", "🐑": "icons-v13/sheep", "🌳": "icons-v13/tree", "🌲": "icons-v13/tree", "🕋": "icons-v13/kaaba", "☀": "icons-v13/sun", "🌞": "icons-v13/sun", "💧": "icons-v13/water-drop", "💰": "icons-v13/money-bag", "👑": "icons-v13/crown", "🛡": "icons-v13/shield", "🌊": "icons-v13/wave", "🌅": "icons-v13/sunrise", "☕": "icons-v13/coffee", "🎒": "icons-v13/school-bag", "🏙": "icons-v13/city", "🏘": "icons-v13/neighbourhood", "🌐": "icons-v13/globe", "💪": "icons-v13/strength", "👂": "icons-v13/ear", "🔬": "icons-v13/microscope", "🕊": "icons-v13/dove", "🌤": "icons-v13/sun-cloud", "⛅": "icons-v13/sun-cloud", "👶": "icons-v13/baby", "🌠": "icons-v13/shooting-star", "🥗": "icons-v13/salad", "🛣": "icons-v13/road", "🌌": "icons-v13/night-sky", "🌉": "icons-v13/night-city", "🏠": "icons-v13/house", "🏡": "icons-v13/home-garden", "🚦": "icons-v13/traffic-light", "📖": "icons-v13/open-book", "👥": "icons-v13/people", "🔁": "icons-v13/repeat", "🔂": "icons-v13/repeat", "🏢": "icons-v13/building", "🏬": "icons-v13/building", "🌬": "icons-v13/wind", "🚰": "icons-v13/tap", "🧼": "icons-v13/soap", "🪥": "icons-v13/toothbrush", "🐾": "icons-v13/paw-prints", "📿": "icons-v13/prayer-beads", "🌇": "icons-v13/city-evening", "🌏": "icons-v13/globe", "🌎": "icons-v13/globe", "🌍": "icons-v13/globe", "🧸": "icons-v13/teddy", "🌗": "icons-v13/moon-phase", "🌘": "icons-v13/moon-phase", "🌒": "icons-v13/moon-phase", "🧽": "icons-v13/sponge", "🛁": "icons-v13/bath", "💐": "icons-v13/bouquet", "🌼": "icons-v13/flower", "🌸": "icons-v13/flower", "🩹": "icons-v13/plaster", "💚": "icons-v13/green-heart", "💗": "icons-v13/pink-heart", "🩷": "icons-v13/pink-heart", "💔": "icons-v13/broken-heart", "🧱": "icons-v13/bricks", "🍲": "icons-v13/food-pot", "🔥": "icons-v13/fire", "🧠": "icons-v13/brain", "🤝": "icons-v13/handshake", "💼": "icons-v13/briefcase", "🛒": "icons-v13/cart", "📉": "icons-v13/chart-down", "🏞": "icons-v13/landscape", "👴": "icons-v13/grandfather", "👵": "icons-v13/grandmother", "⛰": "icons-v13/mountain", "🏔": "icons-v13/mountain", "⛵": "icons-v13/boat", "🚢": "icons-v13/boat", "🏜": "icons-v13/desert", "🌴": "icons-v13/palm", "✈": "icons-v13/plane", "🍽": "icons-v13/plate", "🏭": "icons-v13/factory", "🏰": "icons-v13/fort", "🏯": "icons-v13/fort", "🦅": "icons-v13/falcon", "🍎": "icons-v13/apple", "🐦": "icons-v13/bird", "⚽": "icons-v13/football", "🔭": "icons-v13/telescope", "🚌": "icons-v13/bus", "🛏": "icons-v13/bed", "📞": "icons-v13/telephone", "☎": "icons-v13/telephone", "🐱": "icons-v13/cat", "🐈": "icons-v13/cat", "🐘": "icons-v13/elephant", "🌹": "icons-v13/rose", "🐕": "icons-v13/dog", "🐶": "icons-v13/dog", "🐝": "icons-v13/bee", "🦁": "icons-v13/lion", "🌋": "icons-v13/volcano", "🐄": "icons-v13/cow", "🐋": "icons-v13/whale", "🫒": "icons-v13/olive", "🐢": "icons-v13/turtle", "🐎": "icons-v13/horse", "🐴": "icons-v13/horse", "🌻": "icons-v13/flower", "🍞": "icons-v13/bread", "🌧": "icons-v13/rain", "☔": "icons-v13/rain", "🏖": "icons-v13/beach", "🌕": "icons-v13/moon-phase", "🌑": "icons-v13/new-moon", "📹": "icons-v13/video", "🎵": "icons-v13/ear", "🎶": "icons-v13/ear", "🎼": "icons-v13/ear", "🎤": "icons-v14/microphone", "🪜": "icons-v14/ladder", "🚀": "icons-v14/rocket", "🤖": "icons-v14/robot", "🔮": "icons-v14/prediction", "🎨": "icons-v14/palette", "🗳": "icons-v14/ballot-box", "🚩": "icons-v14/flag", "🏛": "icons-v14/institution", "🏺": "icons-v14/clay-jug", "🌾": "icons-v14/wheat", "🏪": "icons-v14/shop", "🏥": "icons-v14/hospital", "📏": "icons-v14/ruler", "💻": "icons-v14/laptop", "📸": "icons-v14/camera", "🏃": "icons-v14/running", "🚶": "icons-v14/walking", "⚔": "icons-v14/crossed-swords", "🚗": "icons-v14/car", "🛢": "icons-v14/oil-barrel", "👩": "icons-v14/woman", "👨": "icons-v14/man", "🛍": "icons-v15/shopping-bags", "🏗": "icons-v15/crane", "🩺": "icons-v15/stethoscope", "⚓": "icons-v15/anchor", "🐟": "icons-v15/fish", "🐠": "icons-v15/fish", "🖥": "icons-v15/desktop-computer", "🏝": "icons-v15/island", "🧵": "icons-v15/thread", "🤿": "icons-v15/snorkel", "🪨": "icons-v15/rock", "❄": "icons-v15/snowflake", "🖍": "icons-v15/crayon", "💌": "icons-v15/love-letter", "💍": "icons-v15/ring", "🎣": "icons-v15/fishing-rod", "🧺": "icons-v15/basket", "🧥": "icons-v15/coat", "🛋": "icons-v15/sofa-lamp", "🏳": "icons-v15/white-flag", "🦪": "icons-v15/pearl-oyster", "🐺": "icons-v15/wolf", "👕": "icons-v15/tshirt", "💸": "icons-v15/flying-money", "👮": "icons-v15/police", "👮‍♂": "icons-v15/police", "👮‍♀": "icons-v15/police", "👃": "icons-v15/nose", "🧴": "icons-v15/lotion", "🏦": "icons-v15/bank", "🦌": "icons-v15/deer", "🚲": "icons-v15/bicycle", "🦋": "icons-v15/butterfly", "🛰": "icons-v15/satellite", "⛺": "icons-v15/tent", "🏨": "icons-v15/hotel", "🚧": "icons-v15/barrier", "🍬": "icons-v15/candy", "🥛": "icons-v15/milk", "⏩": "icons-v15/fast-forward", "🏕": "icons-v15/camping", "💓": "icons-v15/beating-heart", "🖊": "icons-v15/pen", "🦊": "icons-v15/fox", "✂": "icons-v15/scissors", "🧶": "icons-v15/yarn", "💥": "icons-v15/collision", "🌶": "icons-v15/chili", "🧣": "icons-v15/scarf", "⬆": "icons-v15/arrow-up", "🚇": "icons-v15/metro", "🪵": "icons-v15/logs", "🍳": "icons-v15/fried-egg", "🥣": "icons-v15/porridge", "🧘": "icons-v15/sitting-man", "🧘‍♂": "icons-v15/sitting-man", "🧘‍♀": "icons-v15/sitting-man", "👘": "icons-v15/kimono", "⛏": "icons-v15/pickaxe", "🧎": "icons-v15/kneeling-man", "🧎‍♂": "icons-v15/kneeling-man", "🧎‍♀": "icons-v15/kneeling-man", "☝": "icons-v15/index-up", "⚕": "icons-v15/caduceus", "🦠": "icons-v15/virus", "🔺": "icons-v15/red-triangle", "🗿": "icons-v15/moai", "💞": "icons-v15/revolving-hearts", "🛑": "icons-v15/stop-sign", "🎪": "icons-v15/circus-tent", "👳": "icons-v15/turban-man", "👳‍♂": "icons-v15/turban-man", "👳‍♀": "icons-v15/turban-man", "🪖": "icons-v15/helmet", "🚸": "icons-v15/school-crossing", "🍔": "icons-v15/burger", "🥕": "icons-v15/carrot", "🐐": "icons-v15/goat", "🗂": "icons-v15/card-index", "🎆": "icons-v15/fireworks", "🏴": "icons-v15/black-flag", "🕸": "icons-v15/spider-web", "🏊": "icons-v15/swimmer", "🏊‍♂": "icons-v15/swimmer", "🏊‍♀": "icons-v15/swimmer", "🔚": "icons-v15/end-arrow", "🌀": "icons-v15/spiral", "🪐": "icons-v15/planet", "🐔": "icons-v15/chicken", "🕯": "icons-v15/candle", "🔟": "icons-v15/keycap-10", "🕰": "icons-v15/mantel-clock", "♿": "icons-v15/wheelchair-sign", "📔": "icons-v15/notebook", "🚨": "icons-v15/siren", "🚒": "icons-v15/fire-truck", "🇪🇺": "icons-v15/eu-flag", "🫖": "icons-v15/teapot", "💊": "icons-v15/pill", "🎩": "icons-v15/top-hat", "🧂": "icons-v15/salt", "🐜": "icons-v15/ant", "🍚": "icons-v15/rice-bowl", "⛔": "icons-v15/no-entry", "📡": "icons-v15/satellite-dish", "🌪": "icons-v15/tornado", "🩸": "icons-v15/blood-drop", "🦸": "icons-v15/superhero", "🦸‍♂": "icons-v15/superhero", "🦸‍♀": "icons-v15/superhero", "🍁": "icons-v15/leaves", "🎀": "icons-v15/bow", "💯": "icons-v15/hundred", "🪶": "icons-v15/feather", "⭕": "icons-v15/red-ring", "🧬": "icons-v15/dna", "💳": "icons-v15/credit-card", "🫀": "icons-v15/heart-organ", "🕳": "icons-v15/hole", "🔖": "icons-v15/bookmark", "🐂": "icons-v15/ox", "🦩": "icons-v15/flamingo", "🐒": "icons-v15/monkey", "🪣": "icons-v15/bucket", "🥚": "icons-v15/egg", "👔": "icons-v15/shirt-tie", "🪄": "icons-v15/magic-wand", "🏚": "icons-v15/ruined-house", "🚂": "icons-v15/steam-train", "🛶": "icons-v15/canoe", "☁": "icons-v15/cloud", "🎂": "icons-v19/cake", "🧗": "icons-v15/climber", "🧗‍♂": "icons-v15/climber", "🧗‍♀": "icons-v15/climber", "👗": "icons-v15/dress", "🔨": "icons-v15/hammer", "🍛": "icons-v15/curry", "⛽": "icons-v15/fuel-pump", "📥": "icons-v15/inbox", "✊": "icons-v15/fist", "⬇": "icons-v15/arrow-down", "👉": "icons-v15/point-right", "🚑": "icons-v15/ambulance", "🏇": "icons-v15/horse-racing", "🏇‍♂": "icons-v15/horse-racing", "🏇‍♀": "icons-v15/horse-racing", "🤸": "icons-v15/cartwheel", "🤸‍♂": "icons-v15/cartwheel", "🤸‍♀": "icons-v15/cartwheel", "🗼": "icons-v15/tokyo-tower", "🍇": "icons-v15/grapes", "🖐": "icons-v15/raised-hand", "💱": "icons-v15/currency-exchange", "🏹": "icons-v15/archery", "🪰": "icons-v15/fly", "🎠": "icons-v15/carousel", "🏋": "icons-v15/weightlifter", "🏋‍♂": "icons-v15/weightlifter", "🏋‍♀": "icons-v15/weightlifter", "🌫": "icons-v15/fog", "🐚": "icons-v15/shell", "🧡": "icons-v15/orange-heart", "🛫": "icons-v15/plane-takeoff", "🦽": "icons-v15/manual-wheelchair", "🐍": "icons-v15/snake", "👅": "icons-v15/tongue", "🦚": "icons-v15/peacock", "🐆": "icons-v15/leopard", "🍄": "icons-v15/mushroom", "🙅": "icons-v15/x-arms", "🙅‍♂": "icons-v15/x-arms", "🙅‍♀": "icons-v15/x-arms", "🚚": "icons-v15/truck", "🎥": "icons-v15/film-camera", "⚒": "icons-v15/hammer-pick", "🐉": "icons-v15/dragon", "🚜": "icons-v15/tractor", "🚓": "icons-v15/police-car", "🦟": "icons-v15/mosquito", "🦫": "icons-v15/beaver", "🤰": "icons-v15/pregnant", "🤰‍♂": "icons-v15/pregnant", "🤰‍♀": "icons-v15/pregnant", "🍌": "icons-v15/banana", "🐻": "icons-v15/bear", "🍯": "icons-v15/honey", "🖌": "icons-v15/paintbrush", "⏪": "icons-v15/rewind", "🙇": "icons-v15/bowing", "🙇‍♂": "icons-v15/bowing", "🙇‍♀": "icons-v15/bowing", "👣": "icons-v15/footprints", "🏟": "icons-v15/stadium", "🚣": "icons-v15/rowing", "🚣‍♂": "icons-v15/rowing", "🚣‍♀": "icons-v15/rowing", "🥬": "icons-v15/lettuce", "⛈": "icons-v15/thunderstorm", "🥁": "icons-v13/announce", "💉": "icons-v15/syringe", "🇷🇺": "icons-v15/ru-flag", "🎈": "icons-v15/balloon", "➗": "icons-v15/divide", "🍫": "icons-v15/chocolate", "🦴": "icons-v15/bone", "🇺🇳": "icons-v15/un-flag", "🌽": "icons-v15/corn", "💝": "icons-v15/gift-heart", "🖋": "icons-v15/fountain-pen", "🔗": "icons-v15/chain", "🪂": "icons-v15/parachute", "🥫": "icons-v15/canned-food", "👟": "icons-v15/sneaker", "🚿": "icons-v15/shower", "🔌": "icons-v15/plug", "🪓": "icons-v15/axe", "🟫": "icons-v15/brown-square", "🪴": "icons-v15/potted-plant", "🦒": "icons-v15/giraffe", "👓": "icons-v15/glasses", "⚰": "icons-v15/coffin", "♾": "icons-v15/infinity", "🍃": "icons-v15/leaf-wind", "🪪": "icons-v15/id-card", "🥽": "icons-v15/goggles", "🇮🇳": "icons-v15/in-flag", "🗽": "icons-v15/statue-liberty", "📯": "icons-v15/post-horn", "🍕": "icons-v15/pizza", "🍵": "icons-v15/tea", "🥧": "icons-v15/pie", "🛖": "icons-v15/hut", "🦆": "icons-v15/duck", "😇": "faces/halo.svg", "😔": "faces/pensive.svg", "😴": "faces/sleep.svg", "🤒": "faces/sick.svg", "😞": "faces/disappointed.svg", "😒": "faces/unamused.svg", "🤐": "faces/zipper.svg", "😤": "faces/steam.svg", "😨": "faces/fearful.svg", "😰": "faces/anxious.svg", "😌": "faces/relieved.svg", "😂": "faces/joy.svg", "🤣": "faces/joy.svg", "🤩": "faces/starstruck.svg", "😮": "faces/surprised.svg", "😳": "faces/flushed.svg", "🥰": "faces/inlove.svg", "😍": "faces/inlove.svg", "😵": "faces/dizzy.svg", "😕": "faces/confused.svg", "😖": "faces/confounded.svg", "🤤": "faces/drool.svg", "🤕": "faces/bandaged.svg", "😮‍💨": "faces/exhale.svg", "😏": "faces/smirk.svg", "🤑": "faces/money.svg", "🤢": "faces/nausea.svg", "🤮": "faces/nausea.svg", "🥱": "faces/yawn.svg", "😲": "faces/astonished.svg", "😓": "faces/downcast.svg", "😶": "faces/mouthless.svg", "😥": "faces/sad.svg", "😋": "faces/yum.svg", "😆": "faces/laugh.svg", "😁": "faces/grin.svg", "🥵": "faces/hot.svg", "🙄": "faces/eyeroll.svg", "🥺": "faces/pleading.svg", "😅": "faces/sweat_grin.svg", "🤨": "faces/raised.svg", "🤧": "faces/sneeze.svg", "😎": "faces/cool.svg", "😝": "faces/tongue.svg", "😛": "faces/tongue.svg", "😜": "faces/tongue.svg", "😷": "faces/mask.svg", "🙃": "faces/upside.svg", "😩": "faces/weary.svg", "😫": "faces/weary.svg", "😟": "faces/worried.svg", "😧": "faces/worried.svg", "🙁": "faces/worried.svg", "☹": "faces/worried.svg", "😦": "faces/worried.svg", "😱": "faces/scream.svg", "🤥": "faces/lying.svg", "📚": "icons-v16/books-stack", "💡": "icons-v16/light-bulb", "🍰": "icons-v19/cake", "🎲": "icons-v18/puzzle", "♟": "icons-v18/puzzle", "🃏": "icons-v15/card-index", "🏮": "icons-v17/qandeel", "💃": "icons-v14/running", "🕺": "icons-v14/running", "🎹": "icons-v14/palette", "🎻": "icons-v14/palette", "🎸": "icons-v14/palette", "🎺": "icons-v14/palette", "🎷": "icons-v14/palette"};
    const RM = {"🐷": ["p", "icons-v13/money-bag"], "🐖": ["p", "icons-v13/money-bag"], "🐽": ["p", "icons-v13/money-bag"], "🌈": ["p", "icons-v13/sun-cloud"], "☠": ["s", "alert"], "😈": ["s", "alert"], "👿": ["s", "alert"]};
    const RG = {"stages": {"kids": [1, 6], "mid": [7, 9], "upper": [10, 13]}, "maxP": 4};
    const STG = (() => { const h = String(location.href) + " " + String(document.title); const m = h.match(/-Y(\d{1,2})-/) || h.match(/\/g(\d{1,2})\//); const y = m ? +m[1] : 0; return !y || y <= RG.stages.kids[1] ? "kids" : y <= RG.stages.mid[1] ? "mid" : "upper"; })();
    const AO = {}; ["⏩", "⏪", "☝", "♾", "♿", "⛔", "✂", "✊", "❤", "➗", "⬆", "⬇", "⭕", "🌍", "🌎", "🌏", "🌐", "🎤", "🏠", "🏡", "🏢", "🏬", "👉", "👥", "💯", "💰", "📖", "🔁", "🔂", "🔌", "🔖", "🔗", "🔚", "🔟", "🔥", "🔺", "🖊", "🖋", "🚨", "🚸", "🛑", "🛡", "🟫", "🤝", "🧠"].forEach((x) => { AO[x] = 1; });
    const picImg = (D, f, alone, raw) => { const im = D.createElement("img"); im.className = "hi-pic"; im.src = ART + f + (/\.\w+$/.test(f) ? "" : ".webp"); im.alt = ""; im.draggable = false; im.decoding = "async"; im.onerror = () => { if (im.parentNode) { const sp = D.createElement("span"); sp.className = "hb-keep"; sp.textContent = raw; im.parentNode.replaceChild(sp, im); } };
      im.style.cssText = alone ? "width:1em;height:1em;object-fit:contain;display:inline-block;vertical-align:middle;flex:none" : "width:1.2em;height:1.2em;object-fit:contain;display:inline-block;vertical-align:-.24em;flex:none;margin-inline:.05em .25em"; return im; };
    const svg = (k) => `<svg class="bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
    // in lessons that speak of the real stars (النجوم، الكواكب) the star stays a star; everywhere else it is the lantern
    const STARS = new Set(["⭐", "🌟", "★", "☆", "✨"]), skyNear = (e) => { if (document.getElementById("main")) return false; const T = (x) => String((x && x.textContent) || ""), own = T(e), up = T(e.parentElement); return /نجم|نجوم|كوكب|كواكب|\bstars?\b|\bplanets?\b/i.test((own.trim().length > 6 || up.length > 160 ? own : up).slice(0, 200).replace(/[\u064B-\u0652\u0670]/g, "")); };
    const fixText = (t, pr = true) => {
      const v = t.nodeValue; if (!v || !TEST.test(v)) return;
      const par = t.parentElement; if (!par || par.closest(SKIPC)) return;
      const D = t.ownerDocument;
      // on printed sheets an emoji standing alone in its box is a picture (word cards): keep it unless it has a drawn icon
      const alone = pr && !v.replace(RE, "").trim() && !(par.textContent || "").replace(RE, "").trim();
      RE.lastIndex = 0; let m, last = 0, changed = false; const f = D.createDocumentFragment();
      while ((m = RE.exec(v))) {
        const raw = m[0], base0 = raw.replace(/️/g, ""), base = STARS.has(base0) && skyNear(par) ? "🌠" : base0;
        if (KEEP.has(base)) continue;
        const k = MAP[base];
        let pic = LIB[base] && (alone || !AO[base] || !(k && P[k])) ? LIB[base] : "";
        if (pic && k && P[k]) { if (STG === "upper" || (STG === "mid" && !alone)) pic = ""; }
        if (pic && !alone && k && P[k]) { const sec = par.closest("section.sl"); if (sec) { sec.__np = (sec.__np || 0) + 1; if (sec.__np > RG.maxP) pic = ""; } }
        const dc = DOTS[base];
        const rm = RM[base];
        if (rm) { f.appendChild(D.createTextNode(v.slice(last, m.index))); last = m.index + raw.length;
          if (alone) { if (rm[0] === "p") f.appendChild(picImg(D, rm[1], true, "")); else { const sp = D.createElement("span"); sp.className = "bi-w bi-in"; sp.style.cssText = "display:inline-flex;vertical-align:-.15em"; sp.innerHTML = svg(rm[1]).replace('class="bi"', 'class="bi" width="1em" height="1em" style="width:1em;height:1em"'); f.appendChild(sp); } }
          else if (v.charAt(last) === " " && (m.index === 0 || v.charAt(m.index - 1) === " ")) last++;
          changed = true; continue; }
        if (alone && !dc && !pic && !(k && P[k])) continue;
        f.appendChild(D.createTextNode(v.slice(last, m.index)));
        if (dc) { const sp = D.createElement("span"); sp.className = "em-dot"; sp.style.cssText = `background:${dc};display:inline-block;width:.7em;height:.7em;border-radius:50%;margin-inline:.1em .35em`; f.appendChild(sp); last = m.index + raw.length; }
        else if (pic) { f.appendChild(picImg(D, pic, alone, raw)); last = m.index + raw.length; }
        else if (k && P[k]) { const sp = D.createElement("span"); sp.className = "bi-w bi-in"; sp.style.cssText = "display:inline-flex;vertical-align:-.15em;margin-inline:.1em .3em"; sp.innerHTML = svg(k).replace('class="bi"', 'class="bi" width="1.1em" height="1.1em" style="width:1.1em;height:1.1em"'); f.appendChild(sp); last = m.index + raw.length; }
        else { f.appendChild(D.createTextNode(raw)); last = m.index + raw.length; }
        changed = true;
      }
      if (!changed) return;
      f.appendChild(D.createTextNode(v.slice(last)));
      t.parentNode.replaceChild(f, t);
    };

    const svgPass = (root) => {
      const list = root.matches && root.matches("svg text") ? [root] : [...root.querySelectorAll("svg text")];
      list.forEach((t) => {
        if (t.__sv || !t.closest("section.sl")) return;
        const raw = (t.textContent || "").trim(); if (!raw || !TEST.test(raw)) return;
        RE.lastIndex = 0; const mm = RE.exec(raw); if (!mm || mm[0].length !== raw.length) return;
        const base = raw.replace(/\uFE0F/g, ""); const k = MAP[base]; const line = k && P[k];
        let pic = LIB[base] || ""; if (pic && line && STG === "upper") pic = "";
        if (!pic && !line) return;
        t.__sv = 1;
        const D = t.ownerDocument, NS = "http://www.w3.org/2000/svg";
        const fs = parseFloat(t.getAttribute("font-size")) || 40, x = parseFloat(t.getAttribute("x")) || 0, y = parseFloat(t.getAttribute("y")) || 0;
        const an = t.getAttribute("text-anchor") || "start", w = fs * 1.1;
        const left = an === "middle" ? x - w / 2 : an === "end" ? x - w : x, top = y - fs * 0.9;
        let el;
        if (pic) {
          el = D.createElementNS(NS, "image");
          el.setAttribute("href", ART + pic + (/\.\w+$/.test(pic) ? "" : ".webp")); el.setAttribute("x", left); el.setAttribute("y", top); el.setAttribute("width", w); el.setAttribute("height", w); el.setAttribute("preserveAspectRatio", "xMidYMid meet");
          el.addEventListener("error", () => { if (el.parentNode) el.parentNode.replaceChild(t, el); });
        } else {
          el = D.createElementNS(NS, "g");
          const c = t.parentNode && t.parentNode.querySelector("circle[stroke]"); const col = (c && c.getAttribute("stroke")) || t.getAttribute("fill") || "currentColor";
          el.setAttribute("transform", "translate(" + left + " " + top + ") scale(" + (w / 24) + ")"); el.setAttribute("fill", "none"); el.setAttribute("stroke", col);
          el.setAttribute("stroke-width", "1.9"); el.setAttribute("stroke-linecap", "round"); el.setAttribute("stroke-linejoin", "round"); el.innerHTML = P[k];
        }
        el.setAttribute("class", "hi-svg"); if (t.getAttribute("class")) el.setAttribute("class", "hi-svg " + t.getAttribute("class"));
        t.parentNode.replaceChild(el, t);
      });
    };
    const STARD = /^\s*M(50 6 ?L62 3[68] ?L9[46] |60 16 ?l9 26 ?l27 1 )/i;
    const starPass = (root) => {
      const list = root.matches && root.matches("svg path[d]") ? [root] : [...root.querySelectorAll("svg path[d]")];
      list.forEach((t) => {
        if (!STARD.test(t.getAttribute("d") || "") || !t.closest("section.sl")) return;
        const S = t.ownerSVGElement, box = S && S.viewBox && S.viewBox.baseVal && S.viewBox.baseVal.width; if (!box) return;
        const card = S.closest(".dc") ? null : S.parentElement; if (card && skyNear(card)) return;
        const g = t.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g"), fill = t.getAttribute("fill");
        g.setAttribute("transform", "scale(" + box / 24 + ")"); g.setAttribute("fill", "none"); g.setAttribute("stroke-width", fill && fill !== "none" ? "1.7" : "1.2");
        if (fill && fill !== "none") g.setAttribute("stroke", fill);
        g.setAttribute("stroke-linecap", "round"); g.setAttribute("stroke-linejoin", "round"); g.setAttribute("class", "hi-svg"); g.innerHTML = P[MAP["⭐"]];
        const nx = t.nextElementSibling; if (nx && /^M98 86 l6 6/.test(nx.getAttribute("d") || "")) nx.remove();
        t.parentNode.replaceChild(g, t);
      });
    };
    const walk = (root, pr) => {
      if (!root) return;
      if (root.nodeType === 1 && root.querySelectorAll) { svgPass(root); starPass(root); }
      if (root.nodeType === 3) { fixText(root, pr); return; }
      if (root.nodeType !== 1) return;
      const opts = root.tagName === "OPTION" ? [root] : root.querySelectorAll ? [...root.querySelectorAll("option")] : [];
      opts.forEach((o) => { const v = o.textContent; if (v && TEST.test(v)) o.textContent = v.replace(RE, (x) => KEEP.has(x.replace(/\uFE0F/g, "")) ? x : "").replace(/\s{2,}/g, " ").trim(); });
      if (root.closest && root.closest(SKIPC)) return;
      const w = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => TEST.test(n.nodeValue) ? 1 : 3 });
      const list = []; let n; while ((n = w.nextNode())) list.push(n); list.forEach((x) => fixText(x, pr));
      if (root.querySelectorAll) root.querySelectorAll("[placeholder],[title],[aria-label]").forEach((el) => ["placeholder", "title", "aria-label"].forEach((a) => { const v = el.getAttribute(a); if (v && TEST.test(v)) el.setAttribute(a, v.replace(RE, (x) => KEEP.has(x.replace(/️/g, "")) ? x : "").replace(/\s{2,}/g, " ").trim()); }));
    };
    const SCOPE = "section.sl";
    const inScope = (n) => { const e = n && (n.nodeType === 3 ? n.parentElement : n); return !!(e && e.closest && e.closest(SCOPE)); };
    let pend = new Set(), q = false;
    const flush = () => { q = false; const arr = [...pend]; pend = new Set(); arr.forEach((n) => { if (n.isConnected) walk(n); }); };
    new MutationObserver((recs) => { recs.forEach((r) => { if (r.type === "characterData") { if (inScope(r.target)) pend.add(r.target); } else r.addedNodes.forEach((n) => { if (inScope(n)) pend.add(n); }); }); if (!q && pend.size) { q = true; requestAnimationFrame(flush); } })
      .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    window.__slAudit = { LIB, MAP, DOTS, P, SKIPC };
    document.querySelectorAll(SCOPE).forEach((n) => walk(n));
  })();
