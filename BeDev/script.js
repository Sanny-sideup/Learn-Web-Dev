/* ============================================
   WEB DEV CATALOG — script.js
   Interactive Learning Playground
   ============================================ */

// ===========================================
// 1. CONCEPT DATA
// ===========================================
const concepts = [
  // ---- CSS BASICS ----
  {
    id: 1, title: "Color", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "🎨",
    description: "Control the text color of any element using the color property.",
    tooltip: "Sets the foreground color of text content and text decorations.",
    syntax: "selector {\n  color: value;\n}",
    code: `<div class="demo">\n  <p class="red">Red Text</p>\n  <p class="blue">Blue Text</p>\n  <p class="gradient">Gradient Text</p>\n</div>`,
    css: `.red { color: #e74c3c; font-size: 24px; font-weight: bold; }\n.blue { color: #3498db; font-size: 24px; font-weight: bold; }\n.gradient {\n  font-size: 24px; font-weight: bold;\n  background: linear-gradient(90deg, #6c5ce7, #00b894);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}`,
    explanation: "The `color` property sets the text color. You can use named colors (red, blue), hex codes (#ff0000), RGB (rgb(255,0,0)), or HSL values. Modern CSS also supports gradients on text using background-clip."
  },
  {
    id: 2, title: "Background", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "🖼️",
    description: "Set background colors, gradients, and images for elements.",
    tooltip: "Controls the background rendering area of an element.",
    syntax: "selector {\n  background-color: #hex;\n  background-image: url('...');\n  background: linear-gradient(...);\n}",
    code: `<div class="demo">\n  <div class="box solid">Solid Color</div>\n  <div class="box grad">Gradient</div>\n  <div class="box pattern">Pattern</div>\n</div>`,
    css: `.demo { display: flex; gap: 12px; flex-wrap: wrap; }\n.box { padding: 24px; border-radius: 12px; color: #fff; font-weight: 600; text-align: center; min-width: 120px; }\n.solid { background-color: #6c5ce7; }\n.grad { background: linear-gradient(135deg, #00b894, #0984e3); }\n.pattern { background: repeating-linear-gradient(45deg, #e17055, #e17055 10px, #fab387 10px, #fab387 20px); }`,
    explanation: "The `background` property is a shorthand for background-color, background-image, background-position, and more. Gradients are created with linear-gradient() or radial-gradient()."
  },
  {
    id: 3, title: "Border", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "🔲",
    description: "Add borders around elements with various styles, widths, and colors.",
    tooltip: "Shorthand for border-width, border-style, and border-color.",
    syntax: "selector {\n  border: width style color;\n  border-radius: value;\n}",
    code: `<div class="demo">\n  <div class="box b1">Solid</div>\n  <div class="box b2">Dashed</div>\n  <div class="box b3">Rounded</div>\n  <div class="box b4">Circle</div>\n</div>`,
    css: `.demo { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }\n.box { width: 90px; height: 90px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; }\n.b1 { border: 3px solid #6c5ce7; }\n.b2 { border: 3px dashed #00b894; border-radius: 8px; }\n.b3 { border: 3px solid #0984e3; border-radius: 16px; }\n.b4 { border: 3px solid #e17055; border-radius: 50%; }`,
    explanation: "Borders wrap around elements. Use `border-radius` to round corners — set it to 50% for a perfect circle. You can also target individual sides with border-top, border-right, etc."
  },
  {
    id: 4, title: "Margin", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "↔️",
    description: "Create space outside an element, pushing it away from neighbors.",
    tooltip: "Margin is the outermost layer of the CSS box model.",
    syntax: "selector {\n  margin: top right bottom left;\n  margin: 20px; /* all sides */\n}",
    code: `<div class="demo">\n  <div class="outer"><div class="box m0">No margin</div></div>\n  <div class="outer"><div class="box m1">20px margin</div></div>\n  <div class="outer"><div class="box m2">Auto center</div></div>\n</div>`,
    css: `.demo { display: flex; gap: 12px; flex-wrap: wrap; }\n.outer { background: rgba(108,92,231,.1); border-radius: 8px; border: 2px dashed rgba(108,92,231,.3); }\n.box { background: #6c5ce7; color: #fff; padding: 12px; font-size: 13px; font-weight: 600; border-radius: 6px; }\n.m0 { margin: 0; }\n.m1 { margin: 20px; }\n.m2 { margin: 20px auto; width: 120px; text-align: center; }`,
    explanation: "Margin creates space OUTSIDE the element's border. Use `margin: auto` to horizontally center a block element. Margins can collapse — vertical margins of adjacent elements may merge.",
    hasComparison: true,
    before: { label: "No Margin", html: '<div style="background:#6c5ce7;color:#fff;padding:12px;border-radius:6px;">Box</div>' },
    after: { label: "With Margin", html: '<div style="background:#6c5ce7;color:#fff;padding:12px;border-radius:6px;margin:24px;">Box</div>' }
  },
  {
    id: 5, title: "Padding", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "📐",
    description: "Create space inside an element, between content and border.",
    tooltip: "Padding is the space between the content and the border.",
    syntax: "selector {\n  padding: top right bottom left;\n  padding: 20px; /* all sides */\n}",
    code: `<div class="demo">\n  <div class="box p0">No padding</div>\n  <div class="box p1">16px padding</div>\n  <div class="box p2">32px padding</div>\n</div>`,
    css: `.demo { display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-start; }\n.box { background: #0984e3; color: #fff; font-size: 13px; font-weight: 600; border-radius: 8px; border: 2px dashed rgba(255,255,255,.4); }\n.p0 { padding: 0; }\n.p1 { padding: 16px; }\n.p2 { padding: 32px; }`,
    explanation: "Padding creates space INSIDE the element, between the content and the border. Unlike margin, padding is included in the element's background area.",
    hasComparison: true,
    before: { label: "No Padding", html: '<div style="background:#0984e3;color:#fff;border-radius:8px;font-weight:600;">Text</div>' },
    after: { label: "With Padding", html: '<div style="background:#0984e3;color:#fff;padding:24px;border-radius:8px;font-weight:600;">Text</div>' }
  },
  {
    id: 6, title: "Width & Height", category: "css", subcategory: "CSS Basics", difficulty: "beginner", icon: "📏",
    description: "Control the dimensions of elements using width and height.",
    tooltip: "Sets the width and height of an element's content area.",
    syntax: "selector {\n  width: 200px;\n  height: 100px;\n  max-width: 100%;\n  min-height: 50px;\n}",
    code: `<div class="demo">\n  <div class="box a">Fixed 100×100</div>\n  <div class="box b">50% width</div>\n  <div class="box c">max-width 200px</div>\n</div>`,
    css: `.demo { display: flex; flex-direction: column; gap: 12px; }\n.box { background: #00b894; color: #fff; padding: 12px; font-size: 13px; font-weight: 600; border-radius: 8px; }\n.a { width: 100px; height: 100px; display:flex; align-items:center; justify-content:center; }\n.b { width: 50%; }\n.c { max-width: 200px; }`,
    explanation: "Use `width` and `height` for fixed sizes. Prefer `max-width` for responsive designs. Percentage values are relative to the parent element. Use `min-height` to ensure a minimum size."
  },
  // ---- LAYOUT ----
  {
    id: 7, title: "Display", category: "css", subcategory: "Layout", difficulty: "beginner", icon: "📦",
    description: "Control how elements are rendered — block, inline, flex, grid, or hidden.",
    tooltip: "Determines the display behavior (block, inline, flex, grid, none).",
    syntax: "selector {\n  display: block | inline | inline-block |\n          flex | grid | none;\n}",
    code: `<div class="demo">\n  <span class="inline-el">Inline</span>\n  <span class="inline-el">Inline</span>\n  <div class="block-el">Block</div>\n  <span class="ib-el">Inline-Block</span>\n  <span class="ib-el">Inline-Block</span>\n</div>`,
    css: `.inline-el { background: #6c5ce7; color: #fff; padding: 6px 12px; border-radius: 4px; }\n.block-el { background: #00b894; color: #fff; padding: 12px; border-radius: 4px; margin: 8px 0; display: block; }\n.ib-el { display: inline-block; background: #e17055; color: #fff; padding: 12px 20px; border-radius: 4px; margin: 4px; }`,
    explanation: "`block` elements take full width and stack vertically. `inline` elements flow within text. `inline-block` combines both — flows inline but respects width/height. `none` hides the element completely."
  },
  {
    id: 8, title: "Position", category: "css", subcategory: "Layout", difficulty: "intermediate", icon: "📌",
    description: "Control element placement with static, relative, absolute, fixed, or sticky.",
    tooltip: "Sets the positioning scheme: static, relative, absolute, fixed, or sticky.",
    syntax: "selector {\n  position: relative;\n  top: 10px;\n  left: 20px;\n}",
    code: `<div class="demo">\n  <div class="parent">\n    <div class="child static">Static</div>\n    <div class="child relative">Relative (moved)</div>\n    <div class="child absolute">Absolute</div>\n  </div>\n</div>`,
    css: `.parent { position: relative; background: rgba(108,92,231,.08); border: 2px dashed rgba(108,92,231,.3); border-radius: 12px; height: 160px; padding: 12px; }\n.child { padding: 8px 14px; font-size: 12px; font-weight: 600; border-radius: 6px; color: #fff; }\n.static { background: #6c5ce7; position: static; }\n.relative { background: #0984e3; position: relative; top: 10px; left: 20px; }\n.absolute { background: #e17055; position: absolute; bottom: 12px; right: 12px; }`,
    explanation: "`static` is default flow. `relative` offsets from normal position. `absolute` positions relative to the nearest positioned ancestor. `fixed` stays on screen during scroll. `sticky` toggles between relative and fixed."
  },
  {
    id: 9, title: "Float & Clear", category: "css", subcategory: "Layout", difficulty: "intermediate", icon: "🌊",
    description: "Float elements to the left or right, and clear floats.",
    tooltip: "Floats an element to the left or right of its container.",
    syntax: "selector {\n  float: left | right | none;\n}\n.clearfix::after {\n  content: '';\n  display: table;\n  clear: both;\n}",
    code: `<div class="demo clearfix">\n  <div class="float-box left">Float Left</div>\n  <div class="float-box right">Float Right</div>\n  <p class="text">This text wraps around the floated elements. Float was the original way to create layouts before Flexbox and Grid.</p>\n</div>`,
    css: `.demo { background: rgba(108,92,231,.06); padding: 16px; border-radius: 12px; }\n.float-box { padding: 16px; color: #fff; font-weight: 600; font-size: 13px; border-radius: 8px; margin: 4px; }\n.left { float: left; background: #6c5ce7; }\n.right { float: right; background: #00b894; }\n.text { font-size: 13px; color: #555; line-height: 1.6; }\n.clearfix::after { content: ''; display: table; clear: both; }`,
    explanation: "Float removes elements from normal flow and pushes them left or right. Text and inline elements wrap around floated items. Use `clear` or the clearfix hack to contain floats. Modern layouts prefer Flexbox/Grid."
  },
  {
    id: 10, title: "Overflow", category: "css", subcategory: "Layout", difficulty: "beginner", icon: "📜",
    description: "Control what happens when content overflows its container.",
    tooltip: "Handles content that exceeds the element's box.",
    syntax: "selector {\n  overflow: visible | hidden | scroll | auto;\n}",
    code: `<div class="demo">\n  <div class="box vis">Overflow visible — this text goes beyond the box boundary</div>\n  <div class="box hid">Overflow hidden — this text is clipped at the boundary</div>\n  <div class="box scr">Overflow scroll — this text can be scrolled to see more content</div>\n</div>`,
    css: `.demo { display: flex; gap: 16px; flex-wrap: wrap; padding-bottom: 30px; }\n.box { width: 140px; height: 80px; padding: 12px; font-size: 12px; border-radius: 8px; background: rgba(108,92,231,.08); border: 2px solid rgba(108,92,231,.2); }\n.vis { overflow: visible; }\n.hid { overflow: hidden; }\n.scr { overflow: auto; }`,
    explanation: "`visible` (default) lets content overflow freely. `hidden` clips it. `scroll` always shows scrollbars. `auto` only shows scrollbars when needed. You can control x and y independently."
  },
  {
    id: 11, title: "Z-Index", category: "css", subcategory: "Layout", difficulty: "intermediate", icon: "🔢",
    description: "Control the stacking order of overlapping elements.",
    tooltip: "Only works on positioned elements (not static).",
    syntax: "selector {\n  position: relative;\n  z-index: 10;\n}",
    code: `<div class="demo">\n  <div class="stack a">z-index: 3</div>\n  <div class="stack b">z-index: 1</div>\n  <div class="stack c">z-index: 2</div>\n</div>`,
    css: `.demo { position: relative; height: 150px; }\n.stack { position: absolute; width: 120px; height: 80px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; border-radius: 10px; color: #fff; border: 2px solid rgba(255,255,255,.3); }\n.a { background: #6c5ce7; z-index: 3; top: 10px; left: 10px; }\n.b { background: #e17055; z-index: 1; top: 30px; left: 50px; }\n.c { background: #00b894; z-index: 2; top: 50px; left: 90px; }`,
    explanation: "z-index controls which elements appear on top when they overlap. Higher values are rendered in front. It only works on positioned elements (relative, absolute, fixed, sticky) — never on static."
  },
  // ---- FLEXBOX ----
  {
    id: 12, title: "Flexbox Container", category: "css", subcategory: "Flexbox", difficulty: "beginner", icon: "📐",
    description: "Create flexible, one-dimensional layouts with the Flexbox container.",
    tooltip: "display: flex creates a flex container for its children.",
    syntax: "selector {\n  display: flex;\n  flex-direction: row | column;\n  flex-wrap: wrap;\n}",
    code: `<div class="demo flex-container">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n</div>`,
    css: `.flex-container { display: flex; gap: 12px; flex-wrap: wrap; }\n.item { background: #6c5ce7; color: #fff; padding: 20px 28px; border-radius: 10px; font-weight: 700; font-size: 18px; flex: 1; min-width: 60px; text-align: center; }`,
    explanation: "Setting `display: flex` turns an element into a flex container. Children become flex items that can be arranged in rows or columns. Use `gap` for spacing, `flex-wrap` to allow wrapping."
  },
  {
    id: 13, title: "Justify & Align", category: "css", subcategory: "Flexbox", difficulty: "beginner", icon: "↕️",
    description: "Align flex items along the main axis and cross axis.",
    tooltip: "justify-content works on main axis, align-items on cross axis.",
    syntax: "selector {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
    code: `<div class="demo">\n  <div class="row jc-center"><div class="item">Center</div><div class="item">Center</div></div>\n  <div class="row jc-between"><div class="item">Space</div><div class="item">Between</div></div>\n  <div class="row jc-around"><div class="item">Space</div><div class="item">Around</div></div>\n</div>`,
    css: `.demo { display: flex; flex-direction: column; gap: 12px; }\n.row { display: flex; align-items: center; background: rgba(108,92,231,.06); padding: 12px; border-radius: 8px; min-height: 50px; }\n.jc-center { justify-content: center; gap: 8px; }\n.jc-between { justify-content: space-between; }\n.jc-around { justify-content: space-around; }\n.item { background: #6c5ce7; color: #fff; padding: 8px 16px; border-radius: 6px; font-weight: 600; font-size: 13px; }`,
    explanation: "`justify-content` aligns items along the main axis (horizontal by default). `align-items` aligns along the cross axis. Common values: center, flex-start, flex-end, space-between, space-around."
  },
  // ---- GRID ----
  {
    id: 14, title: "CSS Grid Layout", category: "css", subcategory: "Grid", difficulty: "intermediate", icon: "🔲",
    description: "Create powerful two-dimensional layouts with rows and columns.",
    tooltip: "Grid is ideal for complex, 2D page layouts.",
    syntax: "selector {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-template-rows: auto;\n  gap: 16px;\n}",
    code: `<div class="demo grid-container">\n  <div class="cell header">Header</div>\n  <div class="cell sidebar">Sidebar</div>\n  <div class="cell main">Main Content</div>\n  <div class="cell footer">Footer</div>\n</div>`,
    css: `.grid-container { display: grid; grid-template-columns: 1fr 2fr; grid-template-rows: auto 1fr auto; gap: 10px; min-height: 200px; }\n.cell { padding: 16px; border-radius: 10px; font-weight: 700; color: #fff; font-size: 14px; display: flex; align-items: center; justify-content: center; }\n.header { background: #6c5ce7; grid-column: 1 / -1; }\n.sidebar { background: #0984e3; }\n.main { background: #00b894; }\n.footer { background: #e17055; grid-column: 1 / -1; }`,
    explanation: "CSS Grid creates a 2D layout system. `grid-template-columns` and `grid-template-rows` define the track sizes. Use `fr` units for flexible fractions. Items can span multiple tracks with `grid-column` and `grid-row`."
  },
  {
    id: 15, title: "Grid Areas", category: "css", subcategory: "Grid", difficulty: "intermediate", icon: "🗺️",
    description: "Name your grid areas for a more readable, visual layout definition.",
    tooltip: "grid-template-areas lets you 'draw' your layout with names.",
    syntax: "selector {\n  grid-template-areas:\n    'header header'\n    'sidebar main'\n    'footer footer';\n}",
    code: `<div class="demo layout">\n  <div class="cell hd">Header</div>\n  <div class="cell sd">Sidebar</div>\n  <div class="cell mn">Main</div>\n  <div class="cell ft">Footer</div>\n</div>`,
    css: `.layout { display: grid; grid-template-areas: 'hd hd' 'sd mn' 'ft ft'; grid-template-columns: 180px 1fr; grid-template-rows: auto 1fr auto; gap: 10px; min-height: 200px; }\n.cell { padding: 16px; border-radius: 10px; font-weight: 700; color: #fff; font-size: 14px; display: flex; align-items: center; justify-content: center; }\n.hd { grid-area: hd; background: #6c5ce7; }\n.sd { grid-area: sd; background: #0984e3; }\n.mn { grid-area: mn; background: #00b894; }\n.ft { grid-area: ft; background: #e17055; }`,
    explanation: "Named grid areas make layouts very readable. You 'draw' the layout using `grid-template-areas` with string values. Each child uses `grid-area: name` to place itself."
  },
  // ---- TYPOGRAPHY ----
  {
    id: 16, title: "Font Family", category: "css", subcategory: "Typography", difficulty: "beginner", icon: "🔤",
    description: "Choose fonts for your text using font-family stacks.",
    tooltip: "Always include a generic fallback family like sans-serif.",
    syntax: "selector {\n  font-family: 'Inter', sans-serif;\n}",
    code: `<div class="demo">\n  <p class="f1">Sans-Serif Font (Inter)</p>\n  <p class="f2">Serif Font (Georgia)</p>\n  <p class="f3">Monospace Font (Courier)</p>\n</div>`,
    css: `.demo p { font-size: 20px; margin-bottom: 10px; }\n.f1 { font-family: 'Inter', 'Segoe UI', sans-serif; }\n.f2 { font-family: Georgia, 'Times New Roman', serif; }\n.f3 { font-family: 'Courier New', Courier, monospace; }`,
    explanation: "font-family specifies a prioritized list of fonts. The browser uses the first available one. Always end with a generic family (sans-serif, serif, monospace) as a safe fallback."
  },
  {
    id: 17, title: "Font Size & Weight", category: "css", subcategory: "Typography", difficulty: "beginner", icon: "🔡",
    description: "Control text size and boldness.",
    tooltip: "Use rem for scalable, accessible font sizes.",
    syntax: "selector {\n  font-size: 1.2rem;\n  font-weight: 700;\n}",
    code: `<div class="demo">\n  <p class="s1">Small (0.8rem)</p>\n  <p class="s2">Normal (1rem)</p>\n  <p class="s3">Large (1.5rem)</p>\n  <p class="s4">Bold (700)</p>\n  <p class="s5">Lighter (300)</p>\n</div>`,
    css: `.demo p { margin-bottom: 6px; }\n.s1 { font-size: 0.8rem; }\n.s2 { font-size: 1rem; }\n.s3 { font-size: 1.5rem; }\n.s4 { font-size: 1rem; font-weight: 700; }\n.s5 { font-size: 1rem; font-weight: 300; }`,
    explanation: "font-size sets text size. Use `rem` (relative to root) for consistency. font-weight controls boldness — normal is 400, bold is 700. You can use values from 100-900."
  },
  {
    id: 18, title: "Text Align & Decoration", category: "css", subcategory: "Typography", difficulty: "beginner", icon: "📝",
    description: "Align text and add decorations like underline or strikethrough.",
    tooltip: "text-align works on block-level elements, text-decoration on inline.",
    syntax: "selector {\n  text-align: center;\n  text-decoration: underline;\n  line-height: 1.6;\n}",
    code: `<div class="demo">\n  <p class="t1">Left aligned (default)</p>\n  <p class="t2">Center aligned</p>\n  <p class="t3">Right aligned</p>\n  <p class="t4">Underlined text</p>\n  <p class="t5">Line-through text</p>\n</div>`,
    css: `.demo p { padding: 8px; margin-bottom: 6px; background: rgba(108,92,231,.05); border-radius: 6px; }\n.t1 { text-align: left; }\n.t2 { text-align: center; }\n.t3 { text-align: right; }\n.t4 { text-decoration: underline wavy #6c5ce7; }\n.t5 { text-decoration: line-through #e17055; }`,
    explanation: "text-align positions text within its block container. text-decoration adds lines above, below, or through text. line-height controls the space between lines — 1.5 to 1.8 improves readability."
  },
  // ---- BOX MODEL ----
  {
    id: 19, title: "Box Model", category: "css", subcategory: "Box Model", difficulty: "beginner", icon: "📦",
    description: "Understand the CSS Box Model: content, padding, border, and margin.",
    tooltip: "Every element is a box: content + padding + border + margin.",
    syntax: "selector {\n  box-sizing: border-box;\n  /* includes padding & border in width */\n}",
    code: `<div class="demo">\n  <div class="box-model">\n    <div class="margin-layer">Margin\n      <div class="border-layer">Border\n        <div class="padding-layer">Padding\n          <div class="content-layer">Content</div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>`,
    css: `.box-model { display: inline-block; }\n.margin-layer { background: rgba(253,203,110,.3); padding: 20px; border-radius: 12px; font-size: 11px; color: #666; font-weight: 600; }\n.border-layer { background: rgba(225,112,85,.3); padding: 16px; border-radius: 10px; }\n.padding-layer { background: rgba(0,184,148,.3); padding: 16px; border-radius: 8px; }\n.content-layer { background: #6c5ce7; color: #fff; padding: 20px; border-radius: 6px; text-align: center; font-weight: 700; }`,
    explanation: "Every element is a rectangular box. From inside out: Content → Padding → Border → Margin. Use `box-sizing: border-box` to include padding and border in the element's declared width/height."
  },
  // ---- EFFECTS ----
  {
    id: 20, title: "Hover Effects", category: "css", subcategory: "Effects", difficulty: "beginner", icon: "👆",
    description: "Change styles when the user hovers over an element.",
    tooltip: "Use :hover pseudo-class for interactive visual feedback.",
    syntax: "selector:hover {\n  /* styles applied on hover */\n  background: #new-color;\n  transform: scale(1.05);\n}",
    code: `<div class="demo">\n  <button class="btn b1">Hover: Scale</button>\n  <button class="btn b2">Hover: Glow</button>\n  <button class="btn b3">Hover: Slide</button>\n</div>`,
    css: `.demo { display: flex; gap: 12px; flex-wrap: wrap; }\n.btn { padding: 12px 28px; border: none; border-radius: 10px; font-weight: 700; font-size: 14px; color: #fff; cursor: pointer; transition: all 0.3s ease; }\n.b1 { background: #6c5ce7; }\n.b1:hover { transform: scale(1.1); box-shadow: 0 6px 20px rgba(108,92,231,.4); }\n.b2 { background: #00b894; }\n.b2:hover { box-shadow: 0 0 25px rgba(0,184,148,.6); }\n.b3 { background: #e17055; position: relative; overflow: hidden; }\n.b3::after { content: '→'; position: absolute; right: -20px; top: 50%; transform: translateY(-50%); transition: right 0.3s ease; }\n.b3:hover::after { right: 12px; }\n.b3:hover { padding-right: 40px; }`,
    explanation: "The `:hover` pseudo-class applies styles when the cursor is over an element. Always pair hover effects with `transition` for smooth animations. Great for buttons, links, and cards."
  },
  {
    id: 21, title: "Transitions", category: "css", subcategory: "Effects", difficulty: "beginner", icon: "🔄",
    description: "Smoothly animate property changes over a specified duration.",
    tooltip: "transition is shorthand for property, duration, timing, delay.",
    syntax: "selector {\n  transition: property duration timing-fn delay;\n  transition: all 0.3s ease;\n}",
    code: `<div class="demo">\n  <div class="trans-box t1">Ease</div>\n  <div class="trans-box t2">Linear</div>\n  <div class="trans-box t3">Bounce</div>\n</div>`,
    css: `.demo { display: flex; flex-direction: column; gap: 12px; }\n.trans-box { padding: 16px 24px; border-radius: 10px; font-weight: 700; font-size: 14px; color: #fff; cursor: pointer; width: 120px; text-align: center; }\n.t1 { background: #6c5ce7; transition: width 0.5s ease; }\n.t1:hover { width: 100%; }\n.t2 { background: #0984e3; transition: width 0.5s linear; }\n.t2:hover { width: 100%; }\n.t3 { background: #00b894; transition: width 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55); }\n.t3:hover { width: 100%; }`,
    explanation: "Transitions animate changes between two states. Specify which property, how long, and what easing to use. `ease` starts slow, speeds up, slows down. `linear` is constant speed. Custom cubic-bezier curves let you create bouncy or springy effects."
  },
  {
    id: 22, title: "Transform", category: "css", subcategory: "Effects", difficulty: "intermediate", icon: "🔀",
    description: "Scale, rotate, translate, and skew elements with CSS transforms.",
    tooltip: "transform doesn't affect layout flow — great for animations.",
    syntax: "selector {\n  transform: scale(1.2) rotate(45deg)\n             translateX(20px);\n}",
    code: `<div class="demo">\n  <div class="tf-box a">Scale</div>\n  <div class="tf-box b">Rotate</div>\n  <div class="tf-box c">Translate</div>\n  <div class="tf-box d">Skew</div>\n</div>`,
    css: `.demo { display: flex; gap: 24px; flex-wrap: wrap; align-items: center; justify-content: center; padding: 20px; }\n.tf-box { width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-weight: 700; font-size: 12px; color: #fff; cursor: pointer; transition: transform 0.4s ease; }\n.a { background: #6c5ce7; }\n.a:hover { transform: scale(1.3); }\n.b { background: #0984e3; }\n.b:hover { transform: rotate(180deg); }\n.c { background: #00b894; }\n.c:hover { transform: translateY(-16px); }\n.d { background: #e17055; }\n.d:hover { transform: skewX(-10deg); }`,
    explanation: "transform modifies an element visually without changing its layout. `scale()` resizes, `rotate()` spins, `translate()` moves, and `skew()` tilts. Combine multiple transforms in one declaration."
  },
  {
    id: 23, title: "Animations", category: "css", subcategory: "Effects", difficulty: "intermediate", icon: "🎬",
    description: "Create complex, multi-step animations with @keyframes.",
    tooltip: "Use @keyframes to define animation steps, then apply with animation property.",
    syntax: "@keyframes name {\n  0%   { ... }\n  100% { ... }\n}\nselector {\n  animation: name 2s ease infinite;\n}",
    code: `<div class="demo">\n  <div class="anim-box pulse-anim">Pulse</div>\n  <div class="anim-box spin-anim">Spin</div>\n  <div class="anim-box bounce-anim">Bounce</div>\n</div>`,
    css: `.demo { display: flex; gap: 24px; justify-content: center; align-items: center; padding: 20px; }\n.anim-box { width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; border-radius: 14px; font-weight: 700; font-size: 12px; color: #fff; }\n.pulse-anim { background: #6c5ce7; animation: pulse 1.5s ease-in-out infinite; }\n@keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }\n.spin-anim { background: #0984e3; animation: spin 3s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n.bounce-anim { background: #00b894; animation: bounce 1s ease infinite; }\n@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }`,
    explanation: "@keyframes defines animation steps using percentages or from/to. Apply it with the `animation` shorthand: name, duration, timing, delay, iteration count, direction. Use `infinite` for looping."
  },
  {
    id: 24, title: "Shadows", category: "css", subcategory: "Effects", difficulty: "beginner", icon: "🌑",
    description: "Add depth with box-shadow and text-shadow.",
    tooltip: "Shadows take: offset-x, offset-y, blur, spread, color.",
    syntax: "selector {\n  box-shadow: 4px 4px 12px rgba(0,0,0,.15);\n  text-shadow: 2px 2px 4px rgba(0,0,0,.3);\n}",
    code: `<div class="demo">\n  <div class="shd-box s1">Soft</div>\n  <div class="shd-box s2">Elevated</div>\n  <div class="shd-box s3">Glow</div>\n  <p class="shadow-text">Text Shadow</p>\n</div>`,
    css: `.demo { display: flex; gap: 20px; flex-wrap: wrap; align-items: center; }\n.shd-box { width: 100px; height: 100px; display: flex; align-items: center; justify-content: center; border-radius: 16px; font-weight: 700; font-size: 13px; background: #fff; color: #333; }\n.s1 { box-shadow: 0 2px 10px rgba(0,0,0,.08); }\n.s2 { box-shadow: 0 8px 30px rgba(0,0,0,.12); }\n.s3 { box-shadow: 0 0 30px rgba(108,92,231,.4); }\n.shadow-text { font-size: 28px; font-weight: 800; color: #6c5ce7; text-shadow: 3px 3px 6px rgba(108,92,231,.3); }`,
    explanation: "box-shadow adds shadows to the element's box. text-shadow adds shadows to text. Both accept: horizontal offset, vertical offset, blur radius, and color. Use `inset` for inner shadows."
  },
  {
    id: 25, title: "Opacity", category: "css", subcategory: "Effects", difficulty: "beginner", icon: "👁️",
    description: "Control the transparency of an element.",
    tooltip: "0 = fully transparent, 1 = fully opaque.",
    syntax: "selector {\n  opacity: 0.5;\n}",
    code: `<div class="demo">\n  <div class="op-box" style="opacity:1">1.0</div>\n  <div class="op-box" style="opacity:0.75">0.75</div>\n  <div class="op-box" style="opacity:0.5">0.5</div>\n  <div class="op-box" style="opacity:0.25">0.25</div>\n</div>`,
    css: `.demo { display: flex; gap: 12px; flex-wrap: wrap; }\n.op-box { width: 80px; height: 80px; background: #6c5ce7; color: #fff; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-weight: 700; font-size: 16px; }`,
    explanation: "Opacity controls how see-through an element is. A value of 1 is fully opaque, and 0 is fully transparent. Note: opacity affects the ENTIRE element including its children."
  },
  // ---- RESPONSIVE ----
  {
    id: 26, title: "Media Queries", category: "css", subcategory: "Responsive Design", difficulty: "intermediate", icon: "📱",
    description: "Apply styles based on screen size or device characteristics.",
    tooltip: "Key breakpoints: 480px (phone), 768px (tablet), 1024px (desktop).",
    syntax: "@media (max-width: 768px) {\n  selector {\n    /* mobile styles */\n  }\n}",
    code: `<div class="demo responsive-grid">\n  <div class="r-item">Item 1</div>\n  <div class="r-item">Item 2</div>\n  <div class="r-item">Item 3</div>\n</div>\n<p class="resize-hint">↔ Resize the preview to see changes!</p>`,
    css: `.responsive-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n.r-item { background: #6c5ce7; color: #fff; padding: 20px; text-align: center; font-weight: 700; border-radius: 10px; }\n.resize-hint { margin-top: 10px; font-size: 12px; color: #888; text-align: center; }\n@media (max-width: 400px) { .responsive-grid { grid-template-columns: 1fr; } .r-item { background: #e17055; } }`,
    explanation: "Media queries let you apply CSS based on conditions like viewport width. Use `max-width` for mobile-first styles. Common breakpoints: 480px, 768px, 1024px, 1200px."
  },
  {
    id: 27, title: "Viewport Units", category: "css", subcategory: "Responsive Design", difficulty: "intermediate", icon: "🖥️",
    description: "Use vw, vh, vmin, and vmax for viewport-relative sizing.",
    tooltip: "1vw = 1% of viewport width, 1vh = 1% of viewport height.",
    syntax: "selector {\n  width: 50vw;\n  height: 100vh;\n  font-size: 4vmin;\n}",
    code: `<div class="demo">\n  <div class="vp-box a">50% viewport width</div>\n  <div class="vp-box b">Viewport-sized text</div>\n</div>`,
    css: `.demo { display: flex; flex-direction: column; gap: 12px; }\n.vp-box { padding: 16px; border-radius: 10px; font-weight: 600; color: #fff; }\n.a { background: #6c5ce7; width: 50%; }\n.b { background: #00b894; font-size: clamp(14px, 3vw, 28px); }`,
    explanation: "Viewport units are relative to the browser window. `vw` = viewport width %, `vh` = viewport height %. Use `clamp()` to set a responsive font-size with min and max limits."
  },
  // ---- FORMS ----
  {
    id: 28, title: "Basic Forms", category: "html", subcategory: "Forms", difficulty: "beginner", icon: "📝",
    description: "Essential structure for gathering user text and intent.",
    tooltip: "Always wrap inputs in a <form> for valid submission.",
    syntax: "<form>\n  <input type=\"text\">\n  <input type=\"password\">\n  <button type=\"submit\">Go</button>\n</form>",
    code: `<form class="demo-form" onsubmit="return false">
  <div class="field"><label>Full Name</label><input type="text" placeholder="John Doe"></div>
  <div class="field"><label>Password</label><input type="password" placeholder="••••••••"></div>
  <div class="field"><label>Comments</label><textarea rows="3" placeholder="Tell us more..."></textarea></div>
  <div class="btn-group">
    <button type="submit">Submit Form</button>
    <button type="reset" class="secondary">Reset</button>
    <button type="button" class="tertiary">Cancel</button>
  </div>
</form>`,
    css: `.demo-form { display: flex; flex-direction: column; gap: 14px; max-width: 320px; }\n.field { display: flex; flex-direction: column; gap: 4px; }\n.field label { font-size: 13px; font-weight: 600; color: #333; }\n.field input, .field textarea { padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-family: inherit; font-size: 14px; transition: all 0.2s; }\n.field input:focus { border-color: #6c5ce7; outline: none; box-shadow: 0 0 0 3px rgba(108,92,231,0.1); }\n.btn-group { display: flex; gap: 8px; margin-top: 10px; }\nbutton { flex: 1; padding: 10px; background: #6c5ce7; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; transition: background 0.2s; }\nbutton:hover { background: #5a4bd1; }\n.secondary { background: #00b894; }\n.secondary:hover { background: #00a887; }\n.tertiary { background: #f1f2f6; color: #2f3542; }\n.tertiary:hover { background: #dfe4ea; }`,
    explanation: "Forms wrap user inputs. `type=\"submit\"` triggers the form submission, `type=\"reset\"` clears all fields, and `type=\"button\"` is a generic button for JS triggers. Use `<label>` for accessibility.",
    tips: [
      "Use `id` on inputs and `for` on labels to link them.",
      "Buttons inside forms default to `submit` — always specify the type.",
      "The `<button>` element is preferred over `<input type='button'>` for styling."
    ]
  },
  {
    id: 29, title: "Input Validation", category: "html", subcategory: "Forms", difficulty: "intermediate", icon: "✅",
    description: "Use HTML5 built-in validation attributes for form inputs.",
    tooltip: "required, pattern, min, max, minlength, maxlength are HTML attributes.",
    syntax: "<input type=\"email\" required\n  minlength=\"5\" maxlength=\"50\"\n  pattern=\"[a-z]+\">",
    code: `<form class="demo-form" onsubmit="return false">\n  <div class="field"><label>Required Field</label><input type="text" required placeholder="Can't be empty"></div>\n  <div class="field"><label>Email (validated)</label><input type="email" required placeholder="user@example.com"></div>\n  <div class="field"><label>Number (1-100)</label><input type="number" min="1" max="100" placeholder="1–100"></div>\n  <button type="submit">Validate</button>\n</form>`,
    css: `.demo-form { display: flex; flex-direction: column; gap: 14px; max-width: 300px; }\n.field { display: flex; flex-direction: column; gap: 4px; }\n.field label { font-size: 13px; font-weight: 600; }\n.field input { padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-size: 14px; transition: all 0.2s; }\n.field input:valid { border-color: #00b894; }\n.field input:invalid:not(:placeholder-shown) { border-color: #e17055; }\nbutton { padding: 12px; background: #6c5ce7; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }`,
    explanation: "HTML5 has built-in validation: `required` prevents empty submission, `type=\"email\"` checks email format, `min`/`max` set numeric ranges, `pattern` accepts regex. Use CSS `:valid` and `:invalid` pseudo-classes for visual feedback."
  },
  {
    id: 46, title: "Advanced Inputs", category: "html", subcategory: "Forms", difficulty: "intermediate", icon: "📅",
    description: "Specialized inputs for dates, times, colors, and files.",
    tooltip: "Browser support varies for color and date pickers.",
    syntax: "<input type=\"date\">\n<input type=\"color\">\n<input type=\"range\" min=\"0\" max=\"100\">",
    code: `<form class="demo-form" onsubmit="return false">
  <div class="field"><label>Pick a Date</label><input type="date"></div>
  <div class="field"><label>Choose Time</label><input type="time"></div>
  <div class="field"><label>Favorite Color</label><input type="color" style="width:100%; height:40px; padding:2px;"></div>
  <div class="field"><label>Volume (0-100)</label><input type="range" min="0" max="100"></div>
  <div class="field"><label>Upload Avatar</label><input type="file" class="file-input"></div>
</form>`,
    css: `.demo-form { display: flex; flex-direction: column; gap: 14px; max-width: 320px; }\n.field { display: flex; flex-direction: column; gap: 4px; }\n.field label { font-size: 13px; font-weight: 600; }\ninput { padding: 10px; border: 2px solid #e0e0e0; border-radius: 8px; font-family: inherit; font-size: 14px; }\n.file-input { padding: 8px; border: 2px dashed #6c5ce7; background: rgba(108,92,231,0.05); }`,
    explanation: "Modern browsers provide specialized widgets for `date`, `time`, and `color`. The `range` input creates a slider, and `file` allows users to pick local documents for upload.",
    tips: [
      "Use the `accept` attribute on file inputs to restrict file types (e.g., `image/*`).",
      "`type='date'` output is always YYYY-MM-DD regardless of locale.",
      "The `step` attribute can control precision for range/number inputs."
    ]
  },
  {
    id: 47, title: "Selection Controls", category: "html", subcategory: "Forms", difficulty: "beginner", icon: "🔘",
    description: "Checkboxes, radio buttons, and dropdown selection menus.",
    tooltip: "Use 'name' attribute to group radio buttons together.",
    syntax: "<input type=\"checkbox\">\n<input type=\"radio\" name=\"group\">\n<select><option>...</option></select>",
    code: `<form class="demo-form" onsubmit="return false">
  <div class="field-item"><input type="checkbox" id="check1"><label for="check1">Accept Terms</label></div>
  <hr style="border:0; border-top:1px solid #eee; margin:5px 0;">
  <div class="field-label">Choose One:</div>
  <div class="field-item"><input type="radio" name="r" id="r1"><label for="r1">Option A</label></div>
  <div class="field-item"><input type="radio" name="r" id="r2"><label for="r2">Option B</label></div>
  <hr style="border:0; border-top:1px solid #eee; margin:5px 0;">
  <div class="field">
    <label>City Selection</label>
    <select>
      <option value="">Select City...</option>
      <option>New York</option>
      <option>London</option>
      <option>Tokyo</option>
    </select>
  </div>
</form>`,
    css: `.demo-form { display: flex; flex-direction: column; gap: 10px; max-width: 320px; }\n.field-item { display: flex; align-items: center; gap: 8px; font-size: 14px; }\n.field-label { font-size: 13px; font-weight: 600; margin-bottom: 2px; }\n.field select { padding: 10px; border: 2px solid #e0e0e0; border-radius: 8px; width: 100%; }`,
    explanation: "Checkboxes allow multiple selections, while Radio buttons allow only one per `name` group. `<select>` creates a dropdown menu for clean layout with many options.",
    tips: [
      "Add the `checked` attribute to a checkbox/radio to select it by default.",
      "Always use `<label for='...'>` to make the entire text clickable for better UX.",
      "The `<optgroup>` tag can organize large `<select>` menus into sections."
    ]
  },
  // ---- TABLES ----
  {
    id: 30, title: "Tables", category: "html", subcategory: "Tables", difficulty: "beginner", icon: "📊",
    description: "Create structured data tables with proper HTML semantics.",
    tooltip: "Use <thead>, <tbody>, <th> for accessible, semantic tables.",
    syntax: "<table>\n  <thead>\n    <tr><th>Header</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Data</td></tr>\n  </tbody>\n</table>",
    code: `<table class="styled-table">\n  <thead>\n    <tr><th>Property</th><th>Value</th><th>Status</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>display</td><td>flex</td><td>✅ Supported</td></tr>\n    <tr><td>grid</td><td>auto</td><td>✅ Supported</td></tr>\n    <tr><td>container</td><td>inline-size</td><td>⚠️ Partial</td></tr>\n  </tbody>\n</table>`,
    css: `.styled-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.styled-table thead { background: #6c5ce7; color: #fff; }\n.styled-table th, .styled-table td { padding: 12px 16px; text-align: left; }\n.styled-table th { font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }\n.styled-table tbody tr { border-bottom: 1px solid #eee; transition: background 0.2s; }\n.styled-table tbody tr:hover { background: rgba(108,92,231,.05); }\n.styled-table tbody tr:nth-child(even) { background: rgba(108,92,231,.02); }`,
    explanation: "Tables display structured data. Use `<thead>` for headers and `<tbody>` for data. `border-collapse: collapse` removes double borders. Style alternating rows with `:nth-child(even)` for readability."
  },
  // ---- SEMANTIC HTML ----
  {
    id: 31, title: "Semantic HTML", category: "html", subcategory: "Semantic HTML", difficulty: "beginner", icon: "🏗️",
    description: "Use semantic tags like header, nav, main, section, article, and footer.",
    tooltip: "Semantic tags improve accessibility, SEO, and code readability.",
    syntax: "<header>...</header>\n<nav>...</nav>\n<main>\n  <section>\n    <article>...</article>\n  </section>\n</main>\n<footer>...</footer>",
    code: `<div class="demo page-layout">\n  <header class="sem header-s">&#60;header&#62;</header>\n  <nav class="sem nav-s">&#60;nav&#62;</nav>\n  <main class="sem main-s">\n    <section class="sem section-s">&#60;section&#62;\n      <article class="sem article-s">&#60;article&#62;</article>\n    </section>\n    <aside class="sem aside-s">&#60;aside&#62;</aside>\n  </main>\n  <footer class="sem footer-s">&#60;footer&#62;</footer>\n</div>`,
    css: `.page-layout { display: grid; grid-template: 'hd hd' auto 'nav nav' auto 'mn as' 1fr 'ft ft' auto / 1fr 120px; gap: 6px; min-height: 220px; }\n.sem { padding: 12px; border-radius: 8px; font-size: 12px; font-weight: 700; color: #fff; display: flex; align-items: center; justify-content: center; }\n.header-s { grid-area: hd; background: #6c5ce7; }\n.nav-s { grid-area: nav; background: #0984e3; }\n.main-s { grid-area: mn; background: transparent; display:flex; flex-direction:column; gap:6px; }\n.section-s { background: #00b894; flex:1; padding: 12px; border-radius: 8px; }\n.article-s { background: rgba(0,0,0,.15); margin-top: 6px; }\n.aside-s { grid-area: as; background: #e17055; }\n.footer-s { grid-area: ft; background: #636e72; }`,
    explanation: "Semantic HTML uses meaningful tags instead of generic `<div>`. <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer> describe the PURPOSE of content. This helps screen readers, search engines, and developer readability."
  },
  // ---- LISTS ----
  {
    id: 32, title: "Lists", category: "html", subcategory: "Lists", difficulty: "beginner", icon: "📃",
    description: "Create ordered, unordered, and description lists.",
    tooltip: "Use <ul> for unordered, <ol> for ordered, <dl> for key-value pairs.",
    syntax: "<ul>\n  <li>Item</li>\n</ul>\n<ol>\n  <li>Step 1</li>\n</ol>",
    code: `<div class="demo lists">\n  <div><h4>Unordered</h4>\n    <ul class="styled-list"><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>\n  </div>\n  <div><h4>Ordered</h4>\n    <ol class="styled-list"><li>Learn HTML</li><li>Learn CSS</li><li>Learn JS</li></ol>\n  </div>\n  <div><h4>Description</h4>\n    <dl class="desc-list"><dt>HTML</dt><dd>Structure</dd><dt>CSS</dt><dd>Styling</dd></dl>\n  </div>\n</div>`,
    css: `.lists { display: flex; gap: 24px; flex-wrap: wrap; }\n.lists h4 { font-size: 14px; margin-bottom: 8px; color: #6c5ce7; }\n.styled-list { padding-left: 20px; }\n.styled-list li { padding: 4px 0; font-size: 14px; }\nul.styled-list { list-style: disc; }\nol.styled-list { list-style: decimal; }\n.desc-list dt { font-weight: 700; font-size: 14px; color: #6c5ce7; }\n.desc-list dd { margin-left: 16px; font-size: 13px; margin-bottom: 6px; color: #555; }`,
    explanation: "`<ul>` creates bullet lists, `<ol>` creates numbered lists. `<dl>` is for definition/description lists with `<dt>` (term) and `<dd>` (definition) pairs. Use CSS `list-style-type` to change bullet/number styles."
  },
  // ---- IMAGES & MEDIA ----
  {
    id: 33, title: "Images & Media", category: "html", subcategory: "Images & Media", difficulty: "beginner", icon: "🖼️",
    description: "Embed images, video, and audio with proper HTML tags.",
    tooltip: "Always add alt text to images for accessibility.",
    syntax: "<img src=\"photo.jpg\" alt=\"Description\">\n<video src=\"clip.mp4\" controls></video>\n<audio src=\"song.mp3\" controls></audio>",
    code: `<div class="demo">\n  <div class="media-box">\n    <div class="img-placeholder">🌄 <span>img tag</span></div>\n    <p class="cap">&#60;img src="..." alt="Sunset"&#62;</p>\n  </div>\n  <div class="media-box">\n    <div class="img-placeholder vid">🎥 <span>video tag</span></div>\n    <p class="cap">&#60;video controls&#62;...&#60;/video&#62;</p>\n  </div>\n  <div class="media-box">\n    <div class="img-placeholder aud">🔊 <span>audio tag</span></div>\n    <p class="cap">&#60;audio controls&#62;...&#60;/audio&#62;</p>\n  </div>\n</div>`,
    css: `.demo { display: flex; gap: 16px; flex-wrap: wrap; }\n.media-box { text-align: center; }\n.img-placeholder { width: 120px; height: 90px; border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 28px; background: rgba(108,92,231,.1); gap: 4px; }\n.img-placeholder span { font-size: 11px; font-weight: 600; color: #6c5ce7; }\n.vid { background: rgba(0,184,148,.1); }\n.vid span { color: #00b894; }\n.aud { background: rgba(225,112,85,.1); }\n.aud span { color: #e17055; }\n.cap { font-size: 11px; color: #888; margin-top: 6px; font-family: monospace; }`,
    explanation: "`<img>` embeds images — always include `alt` for accessibility. `<video>` and `<audio>` embed multimedia — use `controls` to show playback controls. Use CSS `object-fit` (cover, contain, fill) to control how media fills its container."
  },
  // ---- ADVANCED CSS ----
  {
    id: 34, title: "CSS Variables", category: "css", subcategory: "Advanced CSS", difficulty: "intermediate", icon: "🔧",
    description: "Define reusable values with CSS custom properties (variables).",
    tooltip: "Define with --name and use with var(--name).",
    syntax: ":root {\n  --primary: #6c5ce7;\n}\nselector {\n  color: var(--primary);\n}",
    code: `<div class="demo vars-demo">\n  <div class="card-v c1">Primary</div>\n  <div class="card-v c2">Secondary</div>\n  <div class="card-v c3">Accent</div>\n</div>`,
    css: `.vars-demo { --clr-primary: #6c5ce7; --clr-secondary: #00b894; --clr-accent: #e17055; --radius: 12px; display: flex; gap: 12px; flex-wrap: wrap; }\n.card-v { padding: 24px; border-radius: var(--radius); color: #fff; font-weight: 700; text-align: center; min-width: 100px; }\n.c1 { background: var(--clr-primary); }\n.c2 { background: var(--clr-secondary); }\n.c3 { background: var(--clr-accent); }`,
    explanation: "CSS variables (custom properties) start with `--` and are accessed with `var()`. Define them in `:root` for global scope, or on any element for local scope. They make themes and design systems easy to manage."
  },
  {
    id: 35, title: "Pseudo-Classes", category: "css", subcategory: "Advanced CSS", difficulty: "intermediate", icon: "🎯",
    description: "Target specific states or positions with :hover, :nth-child, :focus, etc.",
    tooltip: "Pseudo-classes select elements based on state or position.",
    syntax: "a:hover { ... }\nli:nth-child(odd) { ... }\ninput:focus { ... }\np:first-child { ... }",
    code: `<div class="demo">\n  <ul class="pseudo-list">\n    <li>Item 1 (first-child)</li>\n    <li>Item 2</li>\n    <li>Item 3 (odd)</li>\n    <li>Item 4</li>\n    <li>Item 5 (last-child)</li>\n  </ul>\n</div>`,
    css: `.pseudo-list { padding-left: 0; list-style: none; }\n.pseudo-list li { padding: 12px 16px; margin-bottom: 4px; border-radius: 8px; font-size: 14px; font-weight: 500; transition: all 0.2s; cursor: pointer; }\n.pseudo-list li:first-child { background: rgba(108,92,231,.1); border-left: 4px solid #6c5ce7; }\n.pseudo-list li:last-child { background: rgba(0,184,148,.1); border-left: 4px solid #00b894; }\n.pseudo-list li:nth-child(odd) { background: rgba(9,132,227,.05); }\n.pseudo-list li:hover { background: rgba(108,92,231,.15); transform: translateX(8px); }`,
    explanation: "Pseudo-classes select elements by state or position. `:hover` targets mouse-over, `:focus` targets keyboard focus, `:nth-child()` targets by position, `:first-child`/`:last-child` target first/last. They don't add new HTML — they refine selection."
  },
  {
    id: 36, title: "Pseudo-Elements", category: "css", subcategory: "Advanced CSS", difficulty: "intermediate", icon: "✨",
    description: "Insert decorative content with ::before and ::after.",
    tooltip: "::before and ::after create virtual elements via CSS.",
    syntax: "selector::before {\n  content: '★';\n  /* styles */\n}\nselector::after {\n  content: '';\n}",
    code: `<div class="demo">\n  <p class="quote">Design is not just what it looks like. Design is how it works.</p>\n  <span class="badge-pe">New Feature</span>\n</div>`,
    css: `.quote { font-size: 16px; font-style: italic; color: #555; padding: 16px 20px; border-left: 4px solid #6c5ce7; background: rgba(108,92,231,.05); border-radius: 0 8px 8px 0; position: relative; }\n.quote::before { content: '"'; font-size: 48px; color: #6c5ce7; position: absolute; top: -8px; left: 8px; opacity: .3; }\n.badge-pe { display: inline-block; margin-top: 16px; padding: 8px 20px; background: #00b894; color: #fff; font-weight: 700; font-size: 13px; border-radius: 20px; position: relative; }\n.badge-pe::after { content: '✦'; margin-left: 6px; animation: sparkle 1s ease infinite; }\n@keyframes sparkle { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }`,
    explanation: "Pseudo-elements create 'virtual' elements via CSS. `::before` inserts before the content, `::after` inserts after. Both REQUIRE the `content` property (even if empty). Great for decorations, icons, and visual effects without extra HTML."
  },
  // ---- UNITS ----
  {
    id: 37, title: "CSS Units", category: "css", subcategory: "Units", difficulty: "beginner", icon: "📐",
    description: "Understand px, %, em, rem, vw, vh and when to use each.",
    tooltip: "Use rem for typography, % and vw/vh for layouts.",
    syntax: "/* Absolute */\nwidth: 200px;\n/* Relative */\nwidth: 50%;\nfont-size: 1.2rem;\nheight: 100vh;",
    code: `<div class="demo">\n  <div class="unit-row"><span class="label">200px</span><div class="bar" style="width:200px"></div></div>\n  <div class="unit-row"><span class="label">50%</span><div class="bar pct"></div></div>\n  <div class="unit-row"><span class="label">1.5em</span><div class="bar em-bar"></div></div>\n  <div class="unit-row"><span class="label">2rem</span><div class="bar rem-bar"></div></div>\n</div>`,
    css: `.demo { display: flex; flex-direction: column; gap: 10px; }\n.unit-row { display: flex; align-items: center; gap: 10px; }\n.label { font-size: 12px; font-weight: 700; min-width: 50px; color: #6c5ce7; font-family: monospace; }\n.bar { height: 28px; border-radius: 6px; background: linear-gradient(90deg, #6c5ce7, #0984e3); }\n.pct { width: 50%; }\n.em-bar { width: 1.5em; font-size: 40px; }\n.rem-bar { width: calc(2 * 16px); }`,
    explanation: "`px` is absolute (fixed size). `%` is relative to the parent. `em` is relative to the element's font-size. `rem` is relative to the root font-size (usually 16px). `vw`/`vh` are relative to viewport width/height. Use rem for fonts, %, vw/vh for layouts."
  },
  // ---- ACCESSIBILITY ----
  {
    id: 38, title: "Accessibility Basics", category: "html", subcategory: "Accessibility", difficulty: "beginner", icon: "♿",
    description: "Make your website usable by everyone with alt text, labels, and semantic HTML.",
    tooltip: "Good accessibility also improves SEO and overall UX.",
    syntax: "<img src=\"...\" alt=\"Description\">\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\">\n<button aria-label=\"Close\">×</button>",
    code: `<div class="demo">\n  <div class="a11y-good">\n    <h4>✅ Accessible</h4>\n    <div class="a11y-item">🖼️ <code>&#60;img alt="A sunset"&#62;</code></div>\n    <div class="a11y-item">📋 <code>&#60;label for="email"&#62;</code></div>\n    <div class="a11y-item">🏗️ <code>&#60;main&#62; &#60;nav&#62; &#60;header&#62;</code></div>\n    <div class="a11y-item">🔘 <code>&#60;button aria-label="Close"&#62;</code></div>\n  </div>\n  <div class="a11y-bad">\n    <h4>❌ Not Accessible</h4>\n    <div class="a11y-item">🖼️ <code>&#60;img&#62;</code> (no alt)</div>\n    <div class="a11y-item">📋 No <code>&#60;label&#62;</code></div>\n    <div class="a11y-item">🏗️ Only <code>&#60;div&#62;</code> tags</div>\n    <div class="a11y-item">🔘 <code>&#60;div onclick&#62;</code></div>\n  </div>\n</div>`,
    css: `.demo { display: flex; gap: 16px; flex-wrap: wrap; }\n.a11y-good, .a11y-bad { flex: 1; min-width: 200px; padding: 16px; border-radius: 12px; }\n.a11y-good { background: rgba(0,184,148,.08); border: 1px solid rgba(0,184,148,.2); }\n.a11y-bad { background: rgba(225,112,85,.08); border: 1px solid rgba(225,112,85,.2); }\n.a11y-good h4, .a11y-bad h4 { font-size: 14px; margin-bottom: 10px; }\n.a11y-item { font-size: 13px; padding: 6px 0; }\n.a11y-item code { font-size: 12px; background: rgba(0,0,0,.05); padding: 2px 6px; border-radius: 4px; }`,
    explanation: "Accessibility (a11y) ensures everyone can use your site. Key practices: 1) Add `alt` text to all images. 2) Use `<label>` for form inputs. 3) Use semantic HTML tags. 4) Ensure keyboard navigability. 5) Use ARIA attributes when semantic HTML isn't enough."
  },
  // ---- MORE CONCEPTS ----
  {
    id: 39, title: "Object Fit", category: "css", subcategory: "Images & Media", difficulty: "intermediate", icon: "🖼️",
    description: "Control how images and videos fit inside their containers.",
    tooltip: "object-fit works like background-size but for replaced elements.",
    syntax: "img {\n  object-fit: cover | contain |\n             fill | none;\n}",
    code: `<div class="demo">\n  <div class="fit-box"><div class="fake-img cover">cover</div></div>\n  <div class="fit-box"><div class="fake-img contain">contain</div></div>\n  <div class="fit-box"><div class="fake-img fill">fill</div></div>\n</div>`,
    css: `.demo { display: flex; gap: 16px; flex-wrap: wrap; }\n.fit-box { width: 120px; height: 90px; border: 2px dashed rgba(108,92,231,.3); border-radius: 10px; overflow: hidden; }\n.fake-img { width: 160px; height: 60px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; color: #fff; }\n.cover { background: #6c5ce7; width: 100%; height: 100%; }\n.contain { background: #00b894; width: 80px; height: 60px; margin: auto; }\n.fill { background: #e17055; width: 100%; height: 100%; }`,
    explanation: "`object-fit` controls how an <img> or <video> fills its container. `cover` fills the entire box (may crop). `contain` fits inside without cropping. `fill` stretches to fill. `none` keeps original dimensions."
  },
  {
    id: 40, title: "Flexbox Wrapping", category: "css", subcategory: "Flexbox", difficulty: "beginner", icon: "↩️",
    description: "Allow flex items to wrap to new lines when they run out of space.",
    tooltip: "flex-wrap: wrap allows items to flow onto multiple lines.",
    syntax: "selector {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}",
    code: `<div class="demo wrap-demo">\n  <div class="tag">HTML</div><div class="tag">CSS</div><div class="tag">JavaScript</div>\n  <div class="tag">React</div><div class="tag">Node.js</div><div class="tag">Python</div>\n  <div class="tag">Git</div><div class="tag">Flexbox</div><div class="tag">Grid</div>\n</div>`,
    css: `.wrap-demo { display: flex; flex-wrap: wrap; gap: 10px; }\n.tag { padding: 8px 18px; background: linear-gradient(135deg, #6c5ce7, #0984e3); color: #fff; border-radius: 20px; font-size: 13px; font-weight: 600; transition: all 0.2s; cursor: pointer; }\n.tag:hover { transform: scale(1.08); box-shadow: 0 4px 14px rgba(108,92,231,.3); }`,
    explanation: "By default, flex items try to fit on one line. `flex-wrap: wrap` allows items to flow to the next line when there's no room. Combined with `gap`, it creates clean, responsive tag clouds, toolbars, and card grids."
  },
  {
    id: 41, title: "Grid Gap & Rows", category: "css", subcategory: "Grid", difficulty: "beginner", icon: "📏",
    description: "Control spacing between grid cells and define row sizes.",
    tooltip: "gap (shorthand for row-gap and column-gap) adds gutters.",
    syntax: "selector {\n  display: grid;\n  gap: 16px;\n  grid-template-rows: 60px auto 1fr;\n}",
    code: `<div class="demo gap-demo">\n  <div class="g-cell">1</div><div class="g-cell">2</div><div class="g-cell">3</div>\n  <div class="g-cell">4</div><div class="g-cell">5</div><div class="g-cell">6</div>\n</div>`,
    css: `.gap-demo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.g-cell { background: linear-gradient(135deg, #6c5ce7, #0984e3); color: #fff; padding: 24px; text-align: center; font-weight: 800; font-size: 20px; border-radius: 12px; transition: transform 0.2s; }\n.g-cell:hover { transform: scale(1.05); }`,
    explanation: "`gap` adds consistent spacing between grid cells without adding margin to individual items. Use `row-gap` and `column-gap` individually. `grid-template-rows` defines the height of each row — use `auto`, fixed values, or `fr` units."
  },
  {
    id: 42, title: "Line Height", category: "css", subcategory: "Typography", difficulty: "beginner", icon: "↕️",
    description: "Control the spacing between lines of text for readability.",
    tooltip: "Unitless values (1.5, 1.6) are preferred for line-height.",
    syntax: "selector {\n  line-height: 1.6;\n}",
    code: `<div class="demo">\n  <p class="lh-tight">Tight spacing (1.0): Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n  <p class="lh-normal">Normal spacing (1.6): Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n  <p class="lh-loose">Loose spacing (2.2): Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>\n</div>`,
    css: `.demo p { font-size: 14px; max-width: 300px; padding: 12px; margin-bottom: 12px; border-radius: 8px; background: rgba(108,92,231,.04); border-left: 3px solid #6c5ce7; }\n.lh-tight { line-height: 1.0; }\n.lh-normal { line-height: 1.6; }\n.lh-loose { line-height: 2.2; }`,
    explanation: "line-height controls the space between lines of text. A unitless value like 1.6 means 1.6 times the font size. Good readability typically needs 1.4–1.8. Too tight is hard to read, too loose wastes space."
  },
  {
    id: 43, title: "Transitions", category: "css", subcategory: "Advanced CSS", difficulty: "intermediate", icon: "⏳",
    description: "Create smooth property changes over a duration.",
    tooltip: "Smoothly animate property changes like color or size.",
    syntax: "selector {\n  transition: all 0.3s ease;\n}",
    code: `<button class="trans-btn">Hover Me</button>`,
    css: `.trans-btn {\n  padding: 12px 24px;\n  background: #6c5ce7;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);\n}\n.trans-btn:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 10px 20px rgba(108, 92, 231, 0.3);\n}`,
    explanation: "Transitions allow you to change property values smoothly, over a given duration. Use `transition-property`, `transition-duration`, `transition-timing-function`, and `transition-delay`."
  },
  {
    id: 44, title: "Keyframe Animations", category: "css", subcategory: "Advanced CSS", difficulty: "advanced", icon: "🎬",
    description: "Animate styles from one configuration to another using keyframes.",
    tooltip: "Define complex animations with multiple steps.",
    syntax: "@keyframes name {\n  0% { opacity: 0; }\n  100% { opacity: 1; }\n}",
    code: `<div class="ball"></div>`,
    css: `.ball {\n  width: 50px;\n  height: 50px;\n  background: #00b894;\n  border-radius: 50%;\n  animation: bounce 1s infinite alternate ease-in-out;\n}\n@keyframes bounce {\n  from { transform: translateY(0); }\n  to { transform: translateY(-30px); }\n}`,
    explanation: "Keyframes allow you to control the intermediate steps in a CSS animation sequence by defining styles at specific points during the animation."
  },
  {
    id: 45, title: "Transform Origin", category: "css", subcategory: "Advanced CSS", difficulty: "intermediate", icon: "📍",
    description: "Sets the point around which a transformation is applied.",
    tooltip: "Change the pivot point for rotations and scaling.",
    syntax: "selector {\n  transform-origin: center;\n}",
    code: `<div class="origin-demo">\n  <div class="box rotated">Rotate</div>\n</div>`,
    css: `.origin-demo { padding: 40px; }\n.box {\n  width: 100px;\n  height: 100px;\n  background: #e17055;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform-origin: top left;\n  animation: spin 3s linear infinite;\n}\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}`,
    explanation: "The `transform-origin` property allows you to change the position of transformed elements. For example, you can make a square rotate around its top-left corner instead of its center."
  }
];

// ===========================================
// 2. STATE
// ===========================================
let activeCategory = 'all';
let activeDifficulty = 'all';
let activeSubcategory = 'all';
let searchQuery = '';
let selectedCardId = null;

let masteredConcepts = JSON.parse(localStorage.getItem('masteredConcepts') || '[]');

// ===========================================
// 3. DOM REFERENCES
// ===========================================
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

// ===========================================
// 4. INITIALIZATION
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
  renderStats();
  renderCards();
  setupEventListeners();
  applyTheme(localStorage.getItem('theme') || 'light');
  updateGlobalProgress();
});

// ===========================================
// 5. RENDERING
// ===========================================
function getFilteredConcepts() {
  return concepts.filter(c => {
    const matchCat = activeCategory === 'all' || c.category === activeCategory;
    const matchDiff = activeDifficulty === 'all' || c.difficulty === activeDifficulty;
    const matchSub = activeSubcategory === 'all' || c.subcategory === activeSubcategory;
    const matchSearch = !searchQuery ||
      c.title.toLowerCase().includes(searchQuery) ||
      c.description.toLowerCase().includes(searchQuery) ||
      c.subcategory.toLowerCase().includes(searchQuery);
    return matchCat && matchDiff && matchSub && matchSearch;
  });
}

function renderStats() {
  const total = concepts.length;
  const cssCount = concepts.filter(c => c.category === 'css').length;
  const htmlCount = concepts.filter(c => c.category === 'html').length;
  const categories = [...new Set(concepts.map(c => c.subcategory))].length;

  const statsEl = $('#stats-container');
  if (!statsEl) return;
  statsEl.innerHTML = `
    <div class="stat-card"><div class="stat-icon purple">📚</div><div class="stat-info"><h3>${total}</h3><p>Total Concepts</p></div></div>
    <div class="stat-card"><div class="stat-icon blue">🎨</div><div class="stat-info"><h3>${cssCount}</h3><p>CSS Properties</p></div></div>
    <div class="stat-card"><div class="stat-icon coral">🏗️</div><div class="stat-info"><h3>${htmlCount}</h3><p>HTML Concepts</p></div></div>
    <div class="stat-card"><div class="stat-icon green">📂</div><div class="stat-info"><h3>${categories}</h3><p>Categories</p></div></div>
  `;
}

function renderCards() {
  const grid = $('#cards-grid');
  if (!grid) return;

  const filtered = getFilteredConcepts();

  // Update result count
  const countEl = $('#result-count');
  if (countEl) countEl.textContent = `${filtered.length} concept${filtered.length !== 1 ? 's' : ''} found`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <h3>No concepts found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((c, i) => `
    <div class="concept-card ${selectedCardId === c.id ? 'selected' : ''} ${masteredConcepts.includes(c.id) ? 'mastered' : ''}" 
         data-id="${c.id}" 
         style="animation-delay: ${i * 0.03}s"
         onclick="openModal(${c.id})"
         tabindex="0"
         role="button"
         aria-label="View details for ${c.title}">
      <div class="card-header">
        <div class="card-icon ${c.category === 'css' ? 'css-icon' : 'html-icon'}">${c.icon}</div>
        <div class="card-badges">
          <span class="badge ${c.category}">${c.category.toUpperCase()}</span>
          <span class="badge ${c.difficulty}">${c.difficulty}</span>
        </div>
      </div>
      <div class="card-title">${c.title}</div>
      <div class="card-description">${c.description}</div>
      <div class="card-footer">
        <span class="card-category">${c.subcategory}</span>
        <div class="card-arrow">→</div>
      </div>
    </div>
  `).join('');
}

// ===========================================
// 6. MODAL
// ===========================================
function openModal(id) {
  var c = concepts.find(function(x) { return x.id === id; });
  if (!c) return;

  selectedCardId = id;
  renderCards();

  var overlay = $('#modal-overlay');
  var body = $('#modal-body');

  // Modal header
  $('#modal-icon').className = 'modal-icon ' + (c.category === 'css' ? 'css-icon' : 'html-icon');
  $('#modal-icon').textContent = c.icon;
  $('#modal-title').textContent = c.title;
  $('#modal-subtitle').textContent = c.subcategory + ' · ' + c.difficulty;

  // Build body header for grid
  var html = '<div class="modal-grid">';

  // LEFT COLUMN (Main Content)
  html += '<div class="modal-left">';
  
  // Explanation Section
  html += '<div class="detail-section highlight-bg">';
  html += '<h3><span class="section-icon">💡</span> Explanation</h3>';
  html += '<p class="explanation">' + processText(c.explanation) + '</p>';
  html += '</div>';

  // Syntax Section
  html += '<div class="detail-section">';
  html += '<h3><span class="section-icon">📝</span> Syntax Reference</h3>';
  html += '<div class="syntax-box code-mastery"><pre>' + highlightCode(c.syntax, c.category === 'css' ? 'css' : 'html') + '</pre></div>';
  html += '</div>';

  // Live Preview Section
  var previewSrc = buildPreviewHTML(c);
  html += '<div class="detail-section">';
  html += '<h3><span class="section-icon">👁️</span> Interactive Preview</h3>';
  html += '<div class="live-preview" id="live-preview">';
  html += '<span class="live-preview-label">Rendered Output</span>';
  html += '<iframe class="preview-iframe" srcdoc="' + escapeAttr(previewSrc) + '" style="width:100%;border:none;min-height:180px;border-radius:12px;background:#fff;box-shadow:inset 0 2px 4px rgba(0,0,0,0.05);"></iframe>';
  html += '</div></div>';
  
  html += '</div>'; // close modal-left

  // RIGHT COLUMN (Tips & Editor)
  html += '<div class="modal-right">';
  
  // Professional Tips Section
  html += '<div class="detail-section tips-container">';
  html += '<h3><span class="section-icon">🚀</span> Pro Tips</h3>';
  html += '<ul class="tips-list">';
  const tips = c.tips || [
    "Test your layout across multiple screen sizes.",
    "Prioritize accessibility using semantic HTML.",
    "Keep your code modular and reuse components."
  ];
  tips.forEach(t => {
     html += '<li>' + processText(t) + '</li>';
  });
  html += '</ul></div>';

  // Editable Playground Section
  var fullCode = buildFullCode(c);
  html += '<div class="try-it-section">';
  html += '<h3><span class="section-icon">🧪</span> Code Sandbox</h3>';
  html += '<div class="editor-pane">';
  html += '<textarea id="editor-code" spellcheck="false" class="code-mastery">' + escapeHtml(fullCode) + '</textarea>';
  html += '</div>';
  html += '<div class="editor-actions">';
  html += '<button class="run-btn" onclick="runEditorCode()">▶ Refresh Preview</button>';
  html += '<button class="copy-btn secondary" data-code="' + encodeURIComponent(fullCode) + '" onclick="copyCodeFromBtn(this)">📋 Copy Source</button>';
  html += '</div>';
  html += '<iframe id="editor-preview" style="width:100%;border:none;min-height:160px;background:#fff;margin-top:12px;border-radius:12px;box-shadow:inset 0 2px 4px rgba(0,0,0,0.05);"></iframe>';
  html += '</div>';

  html += '</div>'; // close modal-right
  html += '</div>'; // close modal-grid

  // FOOTER (Mastery Engagement)
  const isMastered = masteredConcepts.includes(c.id);
  html += '<div class="mastery-footer">';
  html += '<div class="mastery-info">';
  html += '<p class="mastery-hint">Track your progress and build your developer portfolio.</p>';
  html += '</div>';
  html += '<button class="mastery-btn ' + (isMastered ? 'active' : '') + '" onclick="toggleMastery(' + c.id + ', this)">';
  html += '<span>' + (isMastered ? '✓ Mastered' : '○ Mark as Mastered') + '</span>';
  html += '</button></div>';

  body.innerHTML = html;

  setTimeout(function() { runEditorCode(); }, 200);

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function toggleMastery(id, btn) {
  const index = masteredConcepts.indexOf(id);
  if (index === -1) {
    masteredConcepts.push(id);
    btn.classList.add('active');
    btn.querySelector('span').textContent = '✓ Mastered';
  } else {
    masteredConcepts.splice(index, 1);
    btn.classList.remove('active');
    btn.querySelector('span').textContent = '○ Mark as Mastered';
  }
  localStorage.setItem('masteredConcepts', JSON.stringify(masteredConcepts));
  renderCards();
  updateGlobalProgress();
}

function updateGlobalProgress() {
  const percent = Math.round((masteredConcepts.length / concepts.length) * 100);
  const bar = $('#mastery-progress-bar');
  const text = $('#mastery-text');
  if (bar) bar.style.width = percent + '%';
  if (text) text.textContent = percent + '% Mastered';
}

function processText(text) {
  if (!text) return "";
  // Escape HTML tags to prevent rendering bug
  let safe = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Convert `code` to <code>...</code>
  safe = safe.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return safe;
}

function highlightCode(code, lang) {
  if (!code) return "";
  let h = escapeHtml(code);
  
  if (lang === 'css') {
    // Advanced CSS Highlighting
    h = h.replace(/^([^{ ]+)(?=\s*\{)/gm, '<span class="syntax-selector">$1</span>');
    h = h.replace(/([a-z-]+)(?=\s*:)/g, '<span class="syntax-property">$1</span>');
    h = h.replace(/:([^;{}]+)(?=[;}])/g, ':<span class="syntax-value">$1</span>');
    h = h.replace(/(@[a-z-]+)/g, '<span class="syntax-keyword">$1</span>');
  } else {
    // Advanced HTML Highlighting - Containment Strategy
    // Handles &lt;tag, &lt;/tag, attributes, and &quot; enclosed strings
    h = h.replace(/(&lt;.*?&gt;)/g, function(tag) {
      // 1. Strings (enclosed in escaped quotes &quot;)
      tag = tag.replace(/(&quot;)(.*?)(&quot;)/g, '<span class="syntax-string">$1$2$3</span>');
      // 2. Attributes
      tag = tag.replace(/ ([a-z-]+)(?==)/g, ' <span class="syntax-attr">$1</span>');
      // 3. Tag names (after &lt; or &lt;/)
      tag = tag.replace(/(&lt;\/?[a-z1-6]*)/g, '<span class="syntax-tag">$1</span>');
      // 4. Closing boundary
      tag = tag.replace(/(&gt;)/g, '<span class="syntax-tag">$1</span>');
      return tag;
    });
    // 5. Comments
    h = h.replace(/(&lt;!--.*?--&gt;)/g, '<span class="syntax-comment">$1</span>');
  }
  
  return h;
}

function closeModal() {
  const overlay = $('#modal-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  selectedCardId = null;
  renderCards();
}

function buildFullCode(c) {
  return '<style>\n' + c.css + '\n</style>\n\n' + c.code;
}

function buildPreviewHTML(c) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,Segoe UI,sans-serif;padding:16px;margin:0;}*{box-sizing:border-box;}' + c.css + '</style></head><body>' + c.code + '</body></html>';
}

function escapeAttr(str) {
  return str.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function runEditorCode() {
  var codeEl = document.getElementById('editor-code');
  var preview = document.getElementById('editor-preview');
  if (!codeEl || !preview) return;

  var fullHTML = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,Segoe UI,sans-serif;padding:16px;margin:0;}*{box-sizing:border-box;}</style></head><body>' + codeEl.value + '</body></html>';
  preview.srcdoc = fullHTML;
}

function copyCodeFromBtn(btn) {
  const code = decodeURIComponent(btn.getAttribute('data-code'));
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 Copy';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback for non-HTTPS
    const ta = document.createElement('textarea');
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 Copy';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ===========================================
// 7. EVENT LISTENERS
// ===========================================
function setupEventListeners() {
  // Search
  const searchInput = $('#search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCards();
    });
  }

  // Category filter
  const catFilter = $('#filter-category');
  if (catFilter) {
    catFilter.addEventListener('change', (e) => {
      activeCategory = e.target.value;
      renderCards();
    });
  }

  // Difficulty filter
  const diffFilter = $('#filter-difficulty');
  if (diffFilter) {
    diffFilter.addEventListener('change', (e) => {
      activeDifficulty = e.target.value;
      renderCards();
    });
  }

  // Sidebar nav items
  $$('.nav-item[data-sub]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      $$('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      activeSubcategory = item.dataset.sub;
      activeCategory = 'all';
      activeDifficulty = 'all';
      if ($('#filter-category')) $('#filter-category').value = 'all';
      if ($('#filter-difficulty')) $('#filter-difficulty').value = 'all';
      renderCards();
      closeSidebar();
    });
  });

  // Shuffle button
  const shuffleBtn = $('#shuffle-btn');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
      for (let i = concepts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [concepts[i], concepts[j]] = [concepts[j], concepts[i]];
      }
      renderCards();
    });
  }

  // Theme toggle
  const themeBtn = $('#theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  }

  // Close modal
  const closeBtn = $('#modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  const overlay = $('#modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Mobile sidebar toggle
  const sidebarToggle = $('#sidebar-toggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', toggleSidebar);
  }
  const sidebarOverlay = $('#sidebar-overlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }

  // Tooltip Logic (Disabled as requested)
  /*
  const tooltip = $('#tooltip');
  document.addEventListener('mouseover', function(e) {
    var target = e.target.closest('[data-tippy]');
    if (target && tooltip) {
      tooltip.textContent = target.dataset.tippy;
      tooltip.classList.add('active');
      
      var updatePosition = function(event) {
        var x = event.clientX + 15;
        var y = event.clientY + 15;
        
        // Prevent tooltip from going off screen
        var width = tooltip.offsetWidth;
        var height = tooltip.offsetHeight;
        var finalX = (x + width > window.innerWidth) ? x - width - 20 : x;
        var finalY = (y + height > window.innerHeight) ? y - height - 20 : y;
        
        tooltip.style.left = finalX + 'px';
        tooltip.style.top = finalY + 'px';
      };
      
      updatePosition(e);
      target.addEventListener('mousemove', updatePosition);
      
      target.addEventListener('mouseleave', function() {
        tooltip.classList.remove('active');
        target.removeEventListener('mousemove', updatePosition);
      }, { once: true });
    }
  });
  */

  // Keyboard accessibility for cards
  document.addEventListener('keydown', function(e) {
    if (e.target.classList && e.target.classList.contains('concept-card')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var id = parseInt(e.target.dataset.id);
        if (id) openModal(id);
      }
    }
  });
}

// ===========================================
// 8. THEME
// ===========================================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const icon = $('#theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ===========================================
// 9. SIDEBAR (MOBILE)
// ===========================================
function toggleSidebar() {
  const sidebar = $('.sidebar');
  const overlay = $('#sidebar-overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}

function closeSidebar() {
  const sidebar = $('.sidebar');
  const overlay = $('#sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
}

// ===========================================
// 10. UTILITIES
// ===========================================
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
