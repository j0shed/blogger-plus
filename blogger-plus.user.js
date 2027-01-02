// ==UserScript==
// @name         Blogger Plus
// @namespace    https://syko.org/
// @version      1.9.261
// @description  Dark mode for the Blogger admin at draft.blogger.com, with a moon/sun toggle and a big blog list with favicons and search. Follows your device setting by default.
// @author       Joshua Shear, Shear LLC
// @homepageURL  https://github.com/j0shed/blogger-plus
// @supportURL   https://github.com/j0shed/blogger-plus/issues
// @updateURL    https://raw.githubusercontent.com/j0shed/blogger-plus/main/blogger-plus.user.js
// @downloadURL  https://raw.githubusercontent.com/j0shed/blogger-plus/main/blogger-plus.user.js
// @match        https://draft.blogger.com/*
// @run-at       document-start
// @grant        none
// @license      MIT
// ==/UserScript==
//
// Blogger has no built-in dark mode for its admin. This script adds one.
// The CSS uses broad, stable hooks (roles, aria-labels, element types)
// instead of Blogger class names that Google can rename at any time.
//
// Version history, short form. Full notes are in the repository README.
// v1.1: clear every element background, not only divs, so post rows
// and stats cards go dark. Toggle uses SVG icons.
// v1.2: a JS pass reads each element's computed colour and only
// lightens text that is actually dark grey or black, leaving orange
// Draft labels, blue links and teal accents alone. Header hamburger
// is forced light and visible.
// v1.7: the Blog Selection control is a native HTML select. Its
// popup is the browser's own, outside the page DOM, with no open
// marker, so it cannot be sized or styled from the page. v1.7
// replaced it with a custom dropdown built from its own options.
// The native select stays in the DOM, hidden, and picking a blog
// sets its value and dispatches a change event. Dialogs, including
// the Publish post dialog, get a solid opaque background.
// v1.8: the big blog list works in light and dark mode both. It is
// 520px wide, full display height, with search, a blog count, a
// Close blog list button, favicons, the blog hostname under each
// name, a check mark on the current blog, and keyboard support:
// type to search, arrow keys to move, Enter to open the highlighted
// blog, Escape to close. Blogger does not expose any other blog's
// public URL or favicon in the admin page, only the current blog's
// View blog link, so the script learns: on every admin page it
// records the current blog's name, option value and View blog
// address in localStorage, and from then on that blog shows its
// real favicon, loaded from the blog's own /favicon.ico, with
// Google's favicon service as a fallback. Blogs not visited yet
// show a coloured letter tile instead of a broken image. Visit a
// blog once and its favicon is learned for good. If Blogger ignores
// the synthetic change event when a blog is picked, the script
// falls back after a short wait to opening that blog's posts page
// directly, using the numeric blog ID from the option.
// v1.9.165: Public in flow CSS order.
// Joshua Jan 1 2027.
//
// v1.9.164: Public and blog bar fade.
// Joshua Jan 1 2027.
//
// v1.9.163: divider gaps closed.
// Joshua Jan 1 2027.
//
// v1.9.162: dividers hidden, positions kept.
// Joshua Jan 1 2027.
//
// v1.9.161: blog icon 24, name left 48.
// Joshua Jan 1 2027.
//
// v1.9.160: B+ logo left 48.
// Joshua Jan 1 2027.
//
// v1.9.159: hamburger left 4px.
// Joshua Jan 1 2027.
//
// v1.9.158: avatar image restored.
// Joshua Jan 1 2027.
//
// v1.9.157: Public offset and colour.
// Joshua Jan 1 2027.
//
// v1.9.156: Public CSS fixed, JS mover off.
// Joshua Jan 1 2027.
//
// v1.9.154: nbsp before New Post text via CSS.
// Joshua Jan 1 2027.
//
// v1.9.153: New Post margin 0.
// Joshua Jan 1 2027.
//
// v1.9.152: New Post right slightly.
// Joshua Jan 1 2027.
//
// v1.9.151: conflicting rules actually removed.
// Joshua Jan 1 2027.
//
// v1.9.150: conflicting New Post rules removed.
// Joshua Jan 1 2027.
//
// v1.9.149: New Post relative left.
// Joshua Jan 1 2027.
//
// v1.9.148: New Post transform left.
// Joshua Jan 1 2027.
//
// v1.9.147: New Post margin -4.
// Joshua Jan 1 2027.
//
// v1.9.146: New Post margin 0.
// Joshua Jan 1 2027.
//
// v1.9.145: New Post left, space cut.
// Joshua Jan 1 2027.
//
// v1.9.144: header reverted, New Post placed.
// Joshua Jan 1 2027.
//
// v1.9.143: watchdog 250ms, search locked.
// Joshua Jan 1 2027.
//
// v1.9.142: duplicate drawer hidden.
// Joshua Jan 1 2027.
//
// v1.9.141: search close bottom inline.
// Joshua Jan 1 2027.
//
// v1.9.140: native menu tooltip hidden.
// Joshua Jan 1 2027.
//
// v1.9.139: condensed bg off, menu label.
// Joshua Jan 1 2027.
//
// v1.9.138: condensed blog icon only.
// Joshua Jan 1 2027.
//
// v1.9.137: transitions off, dump analysis.
// Joshua Jan 1 2027.
//
// v1.9.136: New Post icon right, headings white.
// Joshua Jan 1 2027.
//
// v1.9.135: New Post plus alignment fixed.
// Joshua Jan 1 2027.
//
// v1.9.134: nbsp removed, Public locked.
// Joshua Jan 1 2027.
//
// v1.9.133: New Post text locked.
// Joshua Jan 1 2027.
//
// v1.9.132: native blog picker hidden.
// Joshua Jan 1 2027.
//
// v1.9.131: original Public row hidden.
// Joshua Jan 1 2027.
//
// v1.9.130: logo_blogger image hidden.
// Joshua Jan 1 2027.
//
// v1.9.129: all native header images hidden.
// Joshua Jan 1 2027.
//
// v1.9.128: native logo hidden both modes.
// Joshua Jan 1 2027.
//
// v1.9.127: layout controls right of sidebar.
// Joshua Jan 1 2027.
//
// v1.9.126: layout controls left top bar.
// Joshua Jan 1 2027.
//
// v1.9.125: layout full area, controls top.
// Joshua Jan 1 2027.
//
// v1.9.124: dark layout gadgets inside iframe.
// Joshua Jan 1 2027.
//
// v1.9.123: layout iframe access dump.
// Joshua Jan 1 2027.
//
// v1.9.122: layout iframe box sizing.
// Joshua Jan 1 2027.
//
// v1.9.121: dark layout iframe frame.
// Joshua Jan 1 2027.
//
// v1.9.120: dark layout gadget contrast.
// Joshua Jan 1 2027.
//
// v1.9.119: top frame only, layout iframe untouched.
// Joshua Jan 1 2027.
//
// v1.9.118: layout page dump in shift click.
// Joshua Jan 1 2027.
//
// v1.9.117: layout revert removed.
// Joshua Jan 1 2027.
//
// v1.9.116: layout box untouched by all rules.
// Joshua Jan 1 2027.
//
// v1.9.115: border rule sidebar rows only.
// Joshua Jan 1 2027.
//
// v1.9.114: row borders gone, new post hover.
// Joshua Jan 1 2027.
//
// v1.9.113: new post row, dividers gone, dark colour.
// Joshua Jan 1 2027.
//
// v1.9.112: all drawer layers background 256.
// Joshua Jan 1 2027.
//
// v1.9.111: outer drawer background painted 256.
// Joshua Jan 1 2027.
//
// v1.9.110: dark sidebar background painted 256.
// Joshua Jan 1 2027.
//
// v1.9.109: dark sidebar background reverted.
// Joshua Jan 1 2027.
//
// v1.9.108: dark sidebar background 256.
// Joshua Jan 1 2027.
//
// v1.9.107: blogs footer button 256.
// Joshua Jan 1 2027.
//
// v1.9.105: blog list panel 256 both modes.
// Joshua Jan 1 2027.
//
// v1.9.104: width locks reverted.
// Joshua Jan 1 2027.
//
// v1.9.103: content offset locked both modes.
// Joshua Jan 1 2027.
//
// v1.9.102: inner drawer width locked.
// Joshua Jan 1 2027.
//
// v1.9.101: sidebar width locked both modes.
// Joshua Jan 1 2027.
//
// v1.9.100: sidebar hover all entries squared.
// Joshua Jan 1 2027.
//
// v1.9.99: eyeball aligned with row icons.
// Joshua Jan 1 2027.
//
// v1.9.98: tooltip text targeted background.
// Joshua Jan 1 2027.
//
// v1.9.97: eyeball vertical offset.
// Joshua Jan 1 2027.
//
// v1.9.96: eyeball View link margin reset.
// Joshua Jan 1 2027.
//
// v1.9.95: eyeball glyph unclipped.
// Joshua Jan 1 2027.
//
// v1.9.94: eyeball icon rendering both modes.
// Joshua Jan 1 2027.
//
// v1.9.93: footer container hidden entirely.
// Joshua Jan 1 2027.
//
// v1.9.92: tooltip broad selector reverted.
// Joshua Jan 1 2027.
//
// v1.9.91: tooltips page-wide at load.
// Joshua Jan 1 2027.
//
// v1.9.90: tooltips solid background border.
// Joshua Jan 1 2027.
//
// v1.9.89: B+ logo fixed no jump.
// Joshua Jan 1 2027.
//
// v1.9.88: alert red triangle exclamation.
// Joshua Jan 1 2027.
//
// v1.9.87: native condense expand simple.
// Joshua Jan 1 2027.
//
// v1.9.86: rail removed, native condensed drawer.
// Joshua Jan 1 2027.
//
// v1.9.85: condensed text hides, icons remain native.
// Joshua Jan 1 2027.
//
// v1.9.84: sidebar jump stopped, CSS alignment only.
// Joshua Jan 1 2027.
//
// v1.9.83: loading flash eliminated document-start CSS.
// Joshua Jan 1 2027.
//
// v1.9.82: help and policy hidden in CSS, no flash.
// Joshua Jan 1 2027.
//
// v1.9.81: nbsp before New Post text.
// Joshua Jan 1 2027.
//
// v1.9.80: New Post text gap, View blog left.
// Joshua Jan 1 2027.
//
// v1.9.79: hamburger back, B+ left, View blog left.
// Joshua Jan 1 2027.
//
// v1.9.78: New Post buffer removed, hamburger left.
// Joshua Jan 1 2027.
//
// v1.9.77: New Post and View blog left with icons.
// Joshua Jan 1 2027.
//
// v1.9.76: sidebar icons left under hamburger.
// Joshua Jan 1 2027.
//
// v1.9.75: polish alignment removed, blog name gap.
// Joshua Jan 1 2027.
//
// v1.9.74: alignment nudges removed, native rendering.
// Joshua Jan 1 2027.
//
// v1.9.73: measured auto-alignment, icon and label columns.
// Joshua Jan 1 2027.
//
// v1.9.72: blog list same width as sidebar, 280.
// Joshua Jan 1 2027.
//
// v1.9.71: New Post text right, View blog icon and text,
// hamburger parallel. Joshua Jan 1 2027.
//
// v1.9.70: light dark switch in old help spot.
// Joshua Jan 1 2027.
//
// v1.9.69: help menu and policy links hidden entirely.
// Joshua Jan 1 2027.
//
// v1.9.68: help click intercepted, solid background.
// Joshua Jan 1 2027.
//
// v1.9.67: help menu rewritten, five entries, native hidden.
// Joshua Jan 1 2027.
//
// v1.9.66: help menu grows, links inherit colour.
// Joshua Jan 1 2027.
//
// v1.9.65: policy links injected into native help menu,
// match entries, close with menu. Joshua Jan 1 2027.
//
// v1.9.64: help links panel inside menu, styling fixed.
// Joshua Jan 1 2027.
//
// v1.9.63: Terms Privacy Content Policy in help menu.
// Joshua Jan 1 2027.
//
// v1.9.62: dump tree helper defined, Shift-click works.
// Joshua Jan 1 2027.
//
// v1.9.61: Shift-click capture handler fix, Jan 1 2027.
//
// v1.9.60: full page design dump in Shift-click copy.
// Joshua Jan 1 2027.
//
// v1.9.59: hamburger right, New Post text right, View blog
// icon right text left. Joshua Jan 1 2027.
//
// v1.9.58: View blog icon right text stays, New Post gap
// wider, hamburger left. Joshua Jan 1 2027.
//
// v1.9.57: bell back a little, New Post gap wider, View
// blog text closer. Joshua Jan 1 2027.
//
// v1.9.56: search restored, New Post text gap, View blog
// text closer bigger. Joshua Jan 1 2027.
//
// v1.9.55: New Post icon and gap, View blog text, hamburger
// left, bell closer, search clear, info left search right.
// Joshua Jan 1 2027.
//
// v1.9.54: revert bell, search, navbar width changes,
// Joshua Jan 1 2027. Back to v1.9.51 layout.
//
// v1.9.52: bell closer to help, search narrower clear of
// navbar. Joshua Jan 1 2027.
//
// v1.9.51: New Post right, space above cut, below added,
// Public to View blog gap cut. Joshua Jan 1 2027.
//
// v1.9.50: text column 54 alignment, New Post, View blog,
// footer, Blogs name. Public label 54 exact. Jan 1 2027.
//
// v1.9.49: New Post and View blog nudges, footer down a line,
// search button backgrounds match, narrow search collapses,
// top icons into tool menu. Joshua Jan 1 2027.
//
// v1.9.48: sidebar scroll off, View blog left, New Post text
// right buffer cut, Blogs button footer line not box.
// Joshua Jan 1 2027.
//
// v1.9.47: normal mode tuning, New Post top of section,
// right a little, Public text spacing, View blog right.
// Joshua Jan 1 2027.
//
// v1.9.46: Public label 40 to 54 matching Reading List,
// footer lifted clear of bottom Blogs button. Jan 1 2027.
//
// v1.9.45: hamburger, View blog, New Post further left,
// New Post in icon rail, Public rail icon exact clone,
// settings content padding in icon mode. Jan 1 2027.
//
// v1.9.44: icon column hugs further left both modes,
// Joshua Jan 1 2027.
//
// v1.9.43: all left icons one column expanded and condensed,
// hamburger, New Post, nav, Public, View blog, Blogs button.
// Joshua Jan 1 2027.
//
// v1.9.42: Blogs button bottom of left bar, Joshua Jan 1 2027.
//
// v1.9.41: New Post exact element div[jsname=UOx8F], top 106
// overlapping Blogs button, margin-top 28. Jan 1 2027.
//
// v1.9.40: New Post by aria-label Create New Post, spacing
// applied there. Footer flush confirmed Jan 1 2027.
//
// v1.9.39: footer link padding removed, Privacy and Content
// Policy indent gone. New Post scan all elements, not only
// button and link. Public label left 70 exact Jan 1 2027.
//
// v1.9.38: Public label left 64 to 70 matching Reading List,
// footer separator dot text nodes removed, New Post and
// footer scan in dump. Joshua Jan 1 2027.
//
// v1.9.37: icon rail placement matches expanded nav icons,
// 48px rows from Posts position, icons slide over on
// condense. Joshua Jan 1 2027.
//
// v1.9.36: condensed icon rail, all section icons on side,
// Joshua Jan 1 2027. Rail built from native nav rows, icon
// glyph and link copied, tooltips name each section.
//
// v1.9.35: footer separator dots hidden, gaps tightened,
// Public icon and label size matched, New Post match by
// containing text. Condensed mode confirmed Jan 1 2027.
//
// v1.9.34: Public aligned with nav rows, New Post spacing,
// Terms Privacy Content Policy three aligned lines.
// Joshua screenshot Jan 1 2027, Public visible, bell clean.
//
// v1.9.33: bell badge hidden with no notifications, CSS
// display flex important overrode inline none, red bubble
// with no number. Badge shows count only when count over 0.
//
// v1.9.32: visible drawer copy wins. Dump Jan 1 2027 shows
// two drawer copies, hidden left -280 and visible left 70,
// Public inserted into hidden copy, Blogs condensed from
// hidden label. Nav finder picks max left visible label.
// App Awards alert is private-use glyph in raw option text.
//
// v1.9.31: condensed metrics in structure dump, label rects,
// drawer widths, hamburger attributes. No guessing.
//
// v1.9.30: nav label finder picks visible label, duplicate
// hidden labels kept Blogs button condensed Jan 1 2027.
//
// v1.9.29: condensed by Reading List label position only,
// aria-expanded false even expanded. Original Public hidden
// every tick, it peeked behind Blogs button Jan 1 2027.
//
// v1.9.28: condensed detection by hamburger aria-expanded,
// drawer width flipped back large after a second on Joshua's
// screen Jan 1 2027. Blogs button icon only when condensed.
//
// v1.9.27: B+ lower, plus right of logo. Blog panel starts
// below header so hamburger and B+ stay in same spot while
// list open, no duplicate B+. Blogs button shrinks to icon
// in condensed drawer mode. App Awards doubled name and
// alert box glyph cleaned, red alert badge shown.
// Joshua screenshots Jan 1 2027.
//
// v1.9.26: B+ on main page next to hamburger confirmed,
// Joshua Jan 1 2027. Native header logos hidden so B+ is the
// one logo there, no duplicate printing.
//
// v1.9.25: B+ logo inside blog list header and at normal top
// left spot next to hamburger, not on main page Blogs button.
// Search placeholder carries blog count, Search 57 blogs.
// Close blog list is standard X box, Close tooltip on hover.
// Joshua Jan 1 2027 correction.
//
// v1.9.24: blog list alert badges, Copy button removed from
// list (Shift-click Blogs only), Blogs button is Blogger logo
// plus sign with current blog name once. Joshua Jan 1 2027:
// App Awards alert not showing in custom list, blog printed
// twice top left. Alert read from raw option text, label, and
// child badge elements, shown as red badge on the row.
//
// v1.9.23: All status menu replaced with our own opaque
// dropdown, Joshua Jan 1 2027 menu still transparent. Native
// picker styling does not take in his Chrome, same guaranteed
// replacement approach as Blogs button. Button shows current
// status, panel opaque both modes, click sets native control.
//
// v1.9.22: Public menuitem gets the same first child div as
// native rows, div.Cgh4Db.MbhUzd[jsname=ksKsZd], missing in
// earlier builds. Structure dump now reports rendered height,
// top, visibility, opacity, colour, and font size for Public
// and Reading List rows. No height forcing, that broke v1.9.19.
//
// v1.9.21: sun/moon toggle moved to top bar next to the bell,
// Joshua Jan 1 2027. Works again after revert.
//
// v1.9.20: revert v1.9.19 height forcing, it broke the page
// on Joshua's screen Jan 1 2027. Back to v1.9.18 behavior.
//
// v1.9.19: Public menuitem height forced open. Structure dump
// Jan 1 2027 proves Public is second menuitem in Reading List
// menu div.pXeIKc.JmGqHc[jsname=OlB1Fc], display block, yet not
// visible, so menu height clipping or row collapse. Menu and
// row heights, visibility, and label size forced.
//
// v1.9.18: Public row survives Blogger drawer re-renders.
// Public spans are cloned, original stays hidden in the page
// as source, and the menuitem rebuilds whenever Blogger
// removes it. Moving originals left nothing to rebuild from.
//
// v1.9.17: Public move against exact drawer coding from
// Joshua's structure dump Jan 1 2027. Nav labels are all
// div.kurlme.DQGx6d[jsname=lOU1P], distinguished by text.
// Each nav row is span[role=menuitem] in
// div.pXeIKc.lZa6Sd[jsname=p5xRZb][role=menu], containing
// div.clmEye > a.Un8wMb.zRRGMc > div.WsnWZd > icon + label.
// Public original is a.PZtmhf.w42vwd in div[jsname=Vt8gnc].
// Earlier code picked Posts, first label, and Public landed
// inside the Posts row. Now Public moves as a cloned menuitem
// row directly after the Reading List menuitem.
//
// v1.9.16: status menu picker opaque both modes, Public row
// visibility repair. Screenshot Jan 1 2027: bell present,
// Notices gone, Public missing entirely, status menu
// transparent. Public row now checks its rendered height and
// reinserts beside Reading List if hidden.
//
// v1.9.15: Notices moved to a proper notifications bell at
// top right, Joshua Jan 1 2027. Bell button with count badge,
// dropdown panel holding the notification content, original
// Notices section hidden. Structure dump also reports Notices
// ancestry for exact coding.
//
// v1.9.14: drawer structure diagnostic and generic element
// mover. Public move failed three times by guessing row
// structure, so the script now dumps the exact drawer coding
// from the page: tag, classes, jsname, role, text, ancestry.
// Copy drawer structure button in the blog list panel, or
// Shift-click the Blogs button. Generic mover registry below
// is where future element moves go, one entry each.
//
// v1.9.13: Public row visual order forced after Reading List.
// DOM order alone did not move it on Joshua's page, so the
// drawer uses flex ordering. The move also runs every watchdog
// tick, not only when the picker is built.
//
// v1.9.12: Public move rebuilt. v1.9.11 row move did not take
// on Joshua's page, so the three Public spans themselves move
// into a new native-styled row below Reading List, linked to
// reader access settings, and the original is hidden.
//
// v1.9.11: Public menu moved directly below Reading List in
// the drawer, Joshua Jan 1 2027. Elements identified from his
// page: span.L8lkGc Public, div.kurlme.DQGx6d Reading List.
// The whole clickable row moves, so the link still works.
//
// v1.9.10: also hide div.e2CuFe.fWxnwc.eU809d presentation
// element from the native switcher, Joshua's page Jan 1 2027.
//
// v1.9.9: hide Blogger's native current-blog name element,
// div.hMNMsd, identified from Joshua's page Jan 1 2027. Hidden
// only when its text is the current blog name.
//
// v1.9.8: native cleanup and real favicons. Screenshot Jan 1
// 2027 showed favicons 0 of 57 with IDs 57, so the redirect
// fetch does not expose the blog address. Favicon learning now
// uses each blog's public feed by ID,
// blogger.com/feeds/<id>/posts/default?alt=json-in-script,
// whose alternate link is the blog URL and whose icon is the
// blog favicon. Panel and Blogs button restyled to feel native
// to Blogger: surface colours, drawer width, smaller rows.
// Duplicate header logo hidden, native blog name in the drawer
// hidden with its wrapper, doubled names with stray glyphs
// cleaned.
//
// v1.9.7: screenshot fixes Jan 1 2027. Blogger option text in
// the DOM contains each blog name twice, so names are cleaned
// by halving exact duplicates. Search query survives panel
// rebuilds and filtering reapplies. Favicon status shows in the
// panel header, and if option values are not numeric blog IDs,
// hosts are learned by parsing the Blogger home page for blog
// names near blog URLs and IDs.
//
// v1.9.6: Blogs button back under the header, Joshua's call.
// Favicons for every blog: Blogger's redirect endpoint,
// ./blog/redirect.g?blogID=<id>&type=blog, works for any blog
// ID, so the script follows it for each blog in the list, learns
// the real host, caches it, and shows that blog's favicon.
// No need to visit each blog first. Learned hosts persist in
// localStorage, so this runs once per blog, ever.
//
// v1.9.5: Blogs button moved to the top, just right of the
// Blogger logo, showing the current blog name. Blogger's own
// blog switcher is hidden. Confirmed working Jan 1 2027: the
// big blog list opens from our button.
//
// v1.9.4: guaranteed visible Blogs button, fixed under the
// header, controlled by this script alone. It does not depend on
// Blogger's drawer, shadow tree, or labels. Clicking it builds
// and opens the big blog list, or shows the diagnostic in the
// panel if the blog switcher still cannot be found.
//
// v1.9.3: native popup first. The found blog switcher element
// itself is tagged with a class, and Chrome customizable select
// styles its picker full display height, 640px wide, opaque and
// readable in both modes, extending to the bottom of the page.
// The custom big list with search and icons builds on top of
// that when it can.
//
// v1.9.2: inspection-driven finder. Live inspection Jan 1 2027
// showed exactly three listbox/combobox controls: Blog Selection
// with 60 options, post status with 5, and Search. Accessible
// names may not come from aria-label, and option text in the DOM
// may not match the clean accessibility text, so the finder now
// also takes any select or listbox with at least 10 options, the
// one with the most options wins. Inspection also showed View
// blog href is a draft.blogger.com redirect, not the blog URL,
// so favicon learning now follows that redirect and never learns
// draft.blogger.com as a blog host.
//
// v1.9.1: proper picker fix. Blogger's blog switcher was not
// found by document selectors on the live page, so the native
// small popup stayed and dark mode made its background
// transparent. The finder now searches open shadow roots too,
// because a document selector cannot cross a shadow boundary.
// The custom button is placed in the document drawer so its
// styles apply even when the native control lives in a shadow
// tree. If the custom list still cannot build, Chrome's
// customizable select styles the native picker big and opaque
// in both modes, and a small diagnostic bar reports what was
// found. Native select and option backgrounds are explicit,
// never transparent.
//
// v1.9.0: blog list full reformat, bigger panel, rows, icons and
// text in light and dark mode both. Picker build is guaranteed:
// the old debounced rebuild could be starved by Blogger's constant
// page changes, leaving the native small list in place while the
// toggle worked. Rebuilds are throttled now, never reset, and a
// watchdog rebuilds the list if Blogger removes it.
//
// v1.8.1: public release as Blogger Plus. Auto-update address
// added, so script
// managers can update the script from the repository. Installs
// from Greasy Fork update from Greasy Fork, which replaces the
// update address in the copy it serves.
//
// Credits: original code, no third-party code copied. Favicons are
// loaded from each blog's own site, with Google's favicon service
// (google.com/s2/favicons) as a fallback when a blog has no
// /favicon.ico of its own.
//
// What it covers:
// - Posts list, left nav, header, dialogs, menus, Settings, Theme, Stats
// - Big blog list with favicons and search, in light and dark mode
// - Post editor title field and HTML view
// - Compose view body, which lives in its own iframe (injected separately)
// What it does not cover:
// - The Google apps panel, which lives in a Google-owned cross-origin
//   iframe. A userscript cannot style inside that iframe.
// - Post content colours inside the editor are left mostly alone, so a
//   red heading with white text in a draft still looks red with white
//   text while you edit it.
//
// Toggle: click the round moon/sun button at bottom right to switch
// between dark and light. Right-click it to go back to Auto, which
// follows your device setting. The choice is saved in localStorage
// under the key "blogger-dark-mode". Learned blog addresses are
// saved under "blogger-dark-blog-map".

(function () {
  'use strict';

  if (window.top !== window.self) return;
  var KEY = 'blogger-dark-mode';
  if (location.pathname.indexOf('/layout/') !== -1) document.documentElement.classList.add('blogger-plus-layout');
  var BLOG_MAP_KEY = 'blogger-dark-blog-map';
  var root = document.documentElement;

  var SUN_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7" y2="7"/><line x1="17" y1="17" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="7" y2="17"/><line x1="17" y1="7" x2="19.1" y2="4.9"/></svg>';
  var MOON_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  var MAIN_CSS = [
    ':root.blogger-dark { color-scheme: dark; }',
    'html.blogger-dark { background: #141414 !important; }',
    'html.blogger-dark body { background: #141414 !important; color: #e8e8e8 !important; }',
    'html.blogger-dark body, html.blogger-dark main, html.blogger-dark header,',
    'html.blogger-dark nav, html.blogger-dark aside, html.blogger-dark section,',
    'html.blogger-dark footer { background-color: #171717 !important; }',
    // Clear every element background, then re-apply dark surfaces below.
    // Those surface rules are more specific than this universal rule.
    'html.blogger-dark body *:not(img):not(video):not(svg):not(canvas):not(iframe) { background-color: transparent !important; background-image: none !important; }',
    'html.blogger-dark body *::before, html.blogger-dark body *::after { background-color: transparent !important; background-image: none !important; }',
    // Cards, rows, panels and dialogs: dark surface, light text.
    'html.blogger-dark [role="dialog"], html.blogger-dark [role="menu"],',
    'html.blogger-dark [role="listbox"] { background-color: #1f1f1f !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    // v1.7: Publish post and other dialogs must be opaque. The
    // universal transparent rule cleared the white background on the
    // dialog container, which is often a plain div, so give dialogs,
    // alertdialogs and their children a solid surface too.
    'html.blogger-dark [role="alertdialog"] { background-color: #1f1f1f !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    'html.blogger-dark [role="dialog"]:not([aria-label="navigational drawer"]) *:not(img):not(video):not(svg):not(canvas):not(iframe),',
    'html.blogger-dark [role="alertdialog"] *:not(img):not(video):not(svg):not(canvas):not(iframe) { background-color: #1f1f1f !important; }',
    'html.blogger-dark [role="menu"] *, html.blogger-dark [role="listbox"] *, html.blogger-dark [role="tooltip"] { background-color: #1f1f1f !important; color: #e8e8e8 !important; }',
    'html.blogger-dark body > div[style*="position: absolute"], html.blogger-dark body > div[style*="position:absolute"] { background-color: #1f1f1f !important; color: #e8e8e8 !important; }',
    'html.blogger-dark * { border-color: #333842 !important; }',
    'html.blogger-dark *, html.blogger-dark *::before, html.blogger-dark *::after { box-shadow: none !important; }',
    // Header: Main menu button must be a plain hamburger, not a logo.
    // The Blogger logo link next to it keeps its own image.
    'html.blogger-dark button[aria-label="Main menu"] { background-color: transparent !important; background-image: none !important; width: 40px !important; height: 40px !important; min-width: 40px !important; flex: none !important; margin-right: 8px !important; }',
    'html.blogger-dark button[aria-label="Main menu"] img { display: none !important; }',
    'html.blogger-dark button[aria-label="Main menu"] svg { width: 24px !important; height: 24px !important; fill: #e8e8e8 !important; }',
    'html.blogger-dark button[aria-label="Main menu"] svg * { fill: #e8e8e8 !important; stroke: #e8e8e8 !important; }',
    'html.blogger-dark a[href="/?hl=en&tab=jj&authuser=0"] { background-color: transparent !important; flex: none !important; }',
    'html.blogger-dark a[href="/?hl=en&tab=jj&authuser=0"] img { width: 32px !important; height: 32px !important; display: block !important; }',
    // Text first, then links, so links stay visibly blue. Div text is
    // deliberately NOT in this list: the JS pass in v1.2 handles divs
    // and only lightens dark text, so orange Draft and teal accents
    // survive. See fixDarkText below.
    'html.blogger-dark span, html.blogger-dark p, html.blogger-dark h1,',
    'html.blogger-dark h2, html.blogger-dark h3, html.blogger-dark h4,',
    'html.blogger-dark h5, html.blogger-dark h6, html.blogger-dark li,',
    'html.blogger-dark label, html.blogger-dark button, html.blogger-dark input,',
    'html.blogger-dark textarea, html.blogger-dark select,',
    'html.blogger-dark article, html.blogger-dark td, html.blogger-dark th,',
    'html.blogger-dark caption { color: #e8e8e8 !important; }',
    'html.blogger-dark a { color: #8ab4f8 !important; }',
    'html.blogger-dark a:hover { color: #aecbfa !important; }',
    // Form fields and buttons.
    'html.blogger-dark input, html.blogger-dark textarea, html.blogger-dark select,',
    'html.blogger-dark [role="combobox"], html.blogger-dark [role="textbox"] {',
    '  background-color: #242424 !important; color: #e8e8e8 !important;',
    '  caret-color: #e8e8e8 !important;',
    '}',
    'html.blogger-dark input::placeholder, html.blogger-dark textarea::placeholder { color: #9a9a9a !important; }',
    'html.blogger-dark button { background-color: #262626 !important; }',
    'html.blogger-dark button:hover { background-color: #333333 !important; }',
    'html.blogger-dark button[aria-label="Main menu"] { background-color: transparent !important; }',
    'html.blogger-dark button[aria-label="Main menu"]:hover { background-color: #333333 !important; }',
    'html.blogger-dark ::selection { background: #f57c00 !important; color: #ffffff !important; }',
    // Icons are font glyphs or SVG that follow currentColor in most of
    // the admin. Lighten them with the text, but leave photos alone.
    'html.blogger-dark svg { fill: #e8e8e8 !important; }',
    'html.blogger-dark svg text { fill: #cccccc !important; }',
    'html.blogger-dark img, html.blogger-dark video { filter: none !important; }',
    'html.blogger-dark img[alt="Post image thumbnail"] { border: 1px solid #333842 !important; }',
    // HTML view in the post editor: dark code surface. Token colours
    // inside it are left alone so syntax highlighting still works.
    'html.blogger-dark [aria-label="HTML view"] { background-color: #1e1e1e !important; color: #e8e8e8 !important; }',
    // Post title field.
    'html.blogger-dark [aria-label="Title"] { background-color: #242424 !important; color: #e8e8e8 !important; }',
    // Scrollbars.
    'html.blogger-dark { scrollbar-color: #444444 #1a1a1a !important; }',
    // The toggle button itself. It must stay visible and usable.
    '#blogger-dark-toggle {',
    '  position: fixed !important; right: 107px !important; top: 12px !important;',
    '  width: 40px !important; height: 40px !important; border-radius: 50% !important;',
    '  background: transparent !important; color: #5f6368 !important;',
    '  border: none !important; font-size: 20px !important;',
    '  line-height: 1 !important; cursor: pointer !important;',
    '  z-index: 2147483647 !important; padding: 0 !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '  box-shadow: none !important;',
    '}',
    '#blogger-dark-toggle:hover { background: rgba(128, 128, 128, 0.18) !important; }',
    'html.blogger-dark #blogger-dark-toggle { background: transparent !important; color: #e8e8e8 !important; }',
    'html.blogger-dark #blogger-dark-toggle:hover { background: rgba(128, 128, 128, 0.25) !important; }',
    '#blogger-dark-toggle svg { width: 22px !important; height: 22px !important; flex: none !important; }',
    '#blogger-dark-toggle svg circle, #blogger-dark-toggle svg path { fill: currentColor !important; }',
    '.blogger-plus-blog-alert {',
    '  margin-left: auto !important; flex: none !important;',
    '  background: #d93025 !important; color: #ffffff !important;',
    '  border-radius: 999px !important; min-width: 22px !important;',
    '  height: 22px !important; padding: 0 6px !important;',
    '  display: inline-flex !important; align-items: center !important;',
    '  justify-content: center !important; font-size: 12px !important;',
    '  font-weight: 700 !important;',
    '}',
    '.blogger-plus-logo { width: 24px !important; height: 24px !important; flex: none !important; }',
    '.blogger-plus-plus { color: #f57c00 !important; font-size: 20px !important; font-weight: 700 !important; flex: none !important; margin-left: 2px !important; }',
    '#blogger-plus-header-logo {',
    '  position: fixed !important; left: 56px !important; top: 20px !important;',
    '  z-index: 2147483647 !important; display: flex !important;',
    '  align-items: center !important; pointer-events: none !important;',
    '}',
    '.blogger-plus-panel-logo { display: inline-flex !important; align-items: center !important; }',
    '#blogger-plus-icon-rail {',
    '  position: fixed !important; left: 8px !important; top: 111px !important;',
    '  z-index: 2147483645 !important; display: none; flex-direction: column !important;',
    '  gap: 0 !important; width: 44px !important; align-items: center !important;',
    '}',
    '.blogger-plus-rail-btn {',
    '  width: 44px !important; height: 48px !important; border-radius: 50% !important;',
    '  border: none !important; background: transparent !important;',
    '  color: inherit !important; cursor: pointer !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '  font-size: 24px !important; text-decoration: none !important;',
    '}',
    '.blogger-plus-rail-btn:hover { background: rgba(128, 128, 128, 0.18) !important; }',
    '#blogger-plus-status-btn {',
    '  display: inline-flex !important; align-items: center !important; gap: 8px !important;',
    '  background: #ffffff !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 8px !important;',
    '  padding: 10px 14px !important; font-size: 15px !important;',
    '  cursor: pointer !important; margin: 8px !important;',
    '}',
    'html.blogger-dark #blogger-plus-status-btn {',
    '  background: #242424 !important; color: #e8e8e8 !important;',
    '  border-color: #3c4043 !important;',
    '}',
    '#blogger-plus-status-panel {',
    '  position: fixed !important; z-index: 2147483647 !important;',
    '  background: #ffffff !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 10px !important;',
    '  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35) !important;',
    '  padding: 6px !important; min-width: 240px !important;',
    '}',
    'html.blogger-dark #blogger-plus-status-panel {',
    '  background: #1f1f1f !important; color: #e8e8e8 !important;',
    '  border-color: #3c4043 !important;',
    '}',
    '.blogger-plus-status-option {',
    '  display: flex !important; width: 100% !important; text-align: left !important;',
    '  background: transparent !important; color: inherit !important;',
    '  border: none !important; border-radius: 8px !important;',
    '  padding: 12px 14px !important; font-size: 15px !important;',
    '  cursor: pointer !important;',
    '}',
    '.blogger-plus-status-option:hover { background: rgba(128, 128, 128, 0.18) !important; }',
    // v1.8: big blog list, light mode first, dark overrides after.
    // The button sits in the drawer where the native select was,
    // with the current blog favicon and name. The panel is hidden
    // when closed, and open it is fixed at the left edge, full
    // display height, 520px wide, with search at the top and its
    // own scroll. Labels say exactly what happens: Close blog list,
    // Search blogs.
    // Native select and its options must never be transparent.
    // The universal transparent rule above otherwise wins and the
    // native popup shows the sidebar through it, unreadable.
    'html.blogger-dark body select, html.blogger-dark body option { background-color: #242424 !important; color: #e8e8e8 !important; color-scheme: dark !important; }',
    'body select, body option { color-scheme: light; }',
    // Chrome customizable select, progressive enhancement: if the
    // custom list cannot build, the native picker is still big,
    // opaque and readable in both modes. Both the select and its
    // picker must opt in, per Chrome guidance.
    '@supports (appearance: base-select) {',
    '  select[aria-label="Blog Selection"], [aria-label="navigational drawer"] select,',
    '  select[aria-label="Blog Selection"]::picker(select), [aria-label="navigational drawer"] select::picker(select) { appearance: base-select; }',
    '  select[aria-label="Blog Selection"]::picker(select), [aria-label="navigational drawer"] select::picker(select) {',
    '    width: 560px; max-width: 94vw; max-height: 92dvh; padding: 8px;',
    '    background-color: #ffffff; color: #202124; border: 1px solid #dadce0; border-radius: 12px;',
    '    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.28);',
    '  }',
    '  html.blogger-dark select[aria-label="Blog Selection"]::picker(select), html.blogger-dark [aria-label="navigational drawer"] select::picker(select) {',
    '    background-color: #1f1f1f; color: #e8e8e8; border-color: #333842;',
    '  }',
    '  select[aria-label="Blog Selection"] option, [aria-label="navigational drawer"] select option {',
    '    padding: 14px 12px; font-size: 17px; line-height: 1.35; border-radius: 10px;',
    '  }',
    '  select, select::picker(select) { appearance: base-select; }',
    '  select.blogger-plus-blog-select::picker(select) {',
    '    position: fixed; inset: 8px auto 8px 8px; margin: 0;',
    '    width: 640px; max-width: 94vw;',
    '    height: calc(100dvh - 16px); max-height: calc(100dvh - 16px);',
    '    padding: 8px; overflow-y: auto;',
    '    background-color: #ffffff; color: #202124;',
    '    border: 1px solid #dadce0; border-radius: 12px;',
    '    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.28);',
    '  }',
    '  html.blogger-dark select.blogger-plus-blog-select::picker(select) {',
    '    background-color: #1f1f1f; color: #e8e8e8; border-color: #333842;',
    '  }',
    '  select.blogger-plus-blog-select option {',
    '    padding: 14px 12px; font-size: 17px; line-height: 1.35; border-radius: 10px;',
    '    background-color: #ffffff; color: #202124;',
    '  }',
    '  html.blogger-dark select.blogger-plus-blog-select option {',
    '    background-color: #1f1f1f; color: #e8e8e8;',
    '  }',
    '  select::picker(select) {',
    '    background-color: #ffffff; color: #202124;',
    '    border: 1px solid #dadce0; border-radius: 8px;',
    '    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.28); padding: 6px;',
    '  }',
    '  html.blogger-dark select::picker(select) {',
    '    background-color: #242424; color: #e8e8e8; border-color: #333842;',
    '  }',
    '  select option { background-color: #ffffff; color: #202124; padding: 10px 12px; }',
    '  html.blogger-dark select option { background-color: #242424; color: #e8e8e8; }',
    '  select.blogger-plus-blog-select option:checked {',
    '    background-color: #d3e3fd; font-weight: 600;',
    '  }',
    '  html.blogger-dark select.blogger-plus-blog-select option:checked {',
    '    background-color: #3a3a3a;',
    '  }',
    '}',
    // If the custom list cannot build for some reason, the native
    // select must still be readable in both modes, never dark text
    // on a dark background.
    '[aria-label="navigational drawer"] select { background-color: #ffffff !important; color: #202124 !important; }',
    'html.blogger-dark [aria-label="navigational drawer"] select { background-color: #242424 !important; color: #e8e8e8 !important; }',
    '#blogger-plus-blogs-btn {',
    '  position: fixed !important; left: 8px !important; bottom: 16px !important; top: auto !important;',
    '  z-index: 2147483646 !important; cursor: pointer !important;',
    '  width: 264px !important; max-width: calc(100vw - 16px) !important;',
    '  background-color: #ffffff !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 8px !important;',
    '  padding: 6px 12px 6px 6px !important; font-size: 14px !important; font-weight: 500 !important;',
    '  display: flex !important; align-items: center !important; gap: 10px !important;',
    '  height: 44px !important; box-sizing: border-box !important; text-align: left !important;',
    '  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18) !important;',
    '  font-family: Roboto, Arial, sans-serif !important;',
    '}',
    '#blogger-plus-blogs-btn:hover { background-color: #f1f3f4 !important; }',
    'html.blogger-dark #blogger-plus-blogs-btn { background-color: #242424 !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    'html.blogger-dark #blogger-plus-blogs-btn:hover { background-color: #2e2e2e !important; }',
    '#blogger-plus-blogs-btn .blogger-plus-blogs-name { flex: 1 1 auto !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }',
    '#blogger-plus-blogs-btn .blogger-plus-blogs-chevron { flex: none !important; opacity: 0.6 !important; font-size: 12px !important; }',
    '#blogger-plus-blogs-btn .blogger-dark-blog-picker-icon, #blogger-plus-blogs-btn .blogger-dark-blog-picker-letter { width: 24px !important; height: 24px !important; border-radius: 6px !important; font-size: 12px !important; }',
    '#blogger-plus-blogs-btn .blogger-dark-blog-picker-icon img { width: 24px !important; height: 24px !important; }',
    '#blogger-plus-blogs-btn .blogger-plus-blogs-name { margin-left: 16px !important; }',
    '#blogger-plus-blogs-btn { padding-left: 8px !important; left: 0 !important; bottom: 0 !important; width: 256px !important; border: none !important; border-top: 1px solid rgba(128,128,128,0.35) !important; border-radius: 0 !important; box-shadow: none !important; }',
    'header [role="combobox"], header form, header input { max-width: calc(100vw - 560px) !important; }',
    'html.blogger-dark header button, html.blogger-dark header [role="button"] { background-color: transparent !important; }',
    '@media (max-width: 900px) {',
    '  header [role="combobox"] input, header form input { display: none !important; }',
    '  #blogger-plus-toggle, #blogger-plus-bell { display: none !important; }',
    '}',
    '#blogger-plus-tools-btn { display: none; }',
    '@media (max-width: 900px) {',
    '  #blogger-plus-tools-btn { display: flex !important; position: fixed !important; right: 124px !important; top: 12px !important; z-index: 2147483646 !important; width: 40px !important; height: 40px !important; border-radius: 50% !important; border: none !important; background: transparent !important; color: inherit !important; align-items: center !important; justify-content: center !important; cursor: pointer !important; font-size: 20px !important; }',
    '}',
    'gm-raised-drawer, gm-raised-drawer > div { overflow: hidden !important; }',
    '#blogger-plus-blogs-btn.blogger-plus-condensed { width: 48px !important; left: 0 !important; padding: 6px 0 6px 8px !important; justify-content: flex-start !important; background: transparent !important; border: none !important; box-shadow: none !important; }',
    '#blogger-plus-blogs-btn.blogger-plus-condensed .blogger-plus-blogs-name, #blogger-plus-blogs-btn.blogger-plus-condensed .blogger-plus-blogs-chevron { display: none !important; }',
    '.blogger-plus-public-row {',
    '  display: flex !important; align-items: center !important; gap: 12px !important;',
    '  padding: 10px 16px 10px 30px !important; cursor: pointer !important;',
    '  color: inherit !important; text-decoration: none !important;',
    '  font-size: 14px !important; font-weight: 400 !important;',
    '  border-radius: 0 24px 24px 0 !important;',
    '}',
    'span[role="menuitem"] a.Un8wMb { padding-left: 8px !important; }',
    'a.NUK5Wd, .gb_v.gb_Ne, div.E9213c { display: none !important; }',
    'header div.gb_od[role="button"] { margin-left: -12px !important; } #blogger-plus-header-logo { position: fixed !important; left: 48px !important; top: 20px !important; z-index: 2147483000 !important; }',
    'form.gb_4d.gb_ef[role="search"] { position: fixed !important; left: 274px !important; top: 8px !important; width: 559px !important; transition: none !important; }',
    '#blogger-dark-blog-picker-list { order: 1 !important; } #blogger-dark-blog-picker-search { order: 2 !important; margin: 8px 56px 8px 8px !important; } #blogger-dark-blog-picker-header { order: 3 !important; position: absolute !important; right: 8px !important; bottom: 8px !important; padding: 0 !important; } #blogger-dark-blog-picker-title, #blogger-dark-blog-picker-count { display: none !important; } #blogger-dark-blog-picker-close { padding: 12px 14px !important; }',
    'div.gb_ed { display: none !important; visibility: hidden !important; }',
    'html.blogger-dark #blogger-plus-blogs-btn.blogger-plus-condensed, #blogger-plus-blogs-btn.blogger-plus-condensed:hover { background: transparent !important; background-color: transparent !important; border: none !important; }',
    'gm-raised-drawer *, gm-raised-drawer { transition: none !important; animation: none !important; } html.blogger-dark gm-raised-drawer a.Un8wMb, html.blogger-dark gm-raised-drawer span[role="menuitem"] { color: #e8e8e8 !important; }',
    'html.blogger-dark div.kurlme.DQGx6d, html.blogger-dark span.L8lkGc { color: #e8e8e8 !important; }',
    '.blogger-plus-public-menuitem { display: block !important; visibility: visible !important; opacity: 1 !important; }',
    'div[jsname="UOx8F"][role="button"] { margin-left: 0 !important; padding-left: 8px !important; transform: none !important; text-align: left !important; } div[jsname="UOx8F"][role="button"] span.MIJMVe::before { content: "\\00a0\\00a0\\00a0" !important; }',
    'gm-raised-drawer select, gm-raised-drawer [role="listbox"], gm-raised-drawer div.hMNMsd { display: none !important; visibility: hidden !important; }',
    'gm-raised-drawer a.PZtmhf.w42vwd { text-decoration: none !important; display: flex !important; visibility: visible !important; position: fixed !important; left: -16px !important; top: 489px !important; width: 256px !important; height: 47px !important; align-items: center !important; padding-left: 8px !important; box-sizing: border-box !important; z-index: 5 !important; background: transparent !important; } gm-raised-drawer a.PZtmhf.w42vwd span.L8lkGc { font-size: 15px !important; font-weight: 400 !important; margin-left: 14px !important; } gm-raised-drawer a.PZtmhf.w42vwd span.DPvwYc { font-size: 24px !important; } gm-raised-drawer a.PZtmhf.w42vwd:hover { background: rgba(128,128,128,0.15) !important; text-decoration: none !important; } gm-raised-drawer a.PZtmhf.w42vwd:hover * { text-decoration: none !important; } html.blogger-dark gm-raised-drawer a.PZtmhf.w42vwd, html.blogger-dark gm-raised-drawer a.PZtmhf.w42vwd span { color: #e8e8e8 !important; } html:not(.blogger-dark) gm-raised-drawer a.PZtmhf.w42vwd, html:not(.blogger-dark) gm-raised-drawer a.PZtmhf.w42vwd span { color: #202124 !important; } div.pXeIKc.JmGqHc[jsname="OlB1Fc"] { margin-bottom: 0 !important; display: none !important; } body:has(#blogger-plus-blogs-btn.blogger-plus-condensed) gm-raised-drawer a.PZtmhf.w42vwd { opacity: 0 !important; pointer-events: none !important; } gm-raised-drawer a.PZtmhf.w42vwd { transition: opacity 0.2s ease !important; } #blogger-plus-blogs-btn { transition: width 0.2s ease, background-color 0.2s ease !important; } html.blogger-dark #bp-reading-sidebar a { color: #ffffff !important; } html:not(.blogger-dark) #bp-reading-sidebar a { color: #202124 !important; } body:has(#bp-reading-sidebar) .KYXMTd { display: none !important; } body:has(#bp-reading-sidebar) div.MocG8c[jsname="wQNmvb"] { display: none !important; }',
    'button.bp-switch { position: relative !important; } button.bp-switch::before { content: "Anonymous"; position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: 50%; text-align: center; color: #ffffff; font-size: 12px; pointer-events: none; } button.bp-switch::after { content: "Public"; position: absolute; right: 0; top: 50%; transform: translateY(-50%); width: 50%; text-align: center; color: #ffffff; font-size: 12px; pointer-events: none; }',
    'html.blogger-dark header { background-color: #1f1f1f !important; } html:not(.blogger-dark) header { background-color: #ffffff !important; } button.pYTkkf-Bz112c-LgbsSe { transform: translateX(-16px) !important; } #blogger-plus-bell-btn { color: #9aa0a6 !important; opacity: 0.75 !important; } html.blogger-dark #blogger-dark-toggle { color: #e8e8e8 !important; } #blogger-dark-toggle svg, #blogger-plus-bell-btn svg { display: block !important; visibility: visible !important; opacity: 1 !important; }',
    'html.blogger-dark div.ekgwGc.SFCWId { background-color: #242424 !important; border: 1px solid #4a4a4a !important; box-sizing: border-box !important; } html.blogger-dark div[jsname="Zvm6Sb"], html.blogger-dark div[jsname="Lu0Fq"] { background-color: #e65100 !important; color: #ffffff !important; }',
    'html.blogger-dark div.bbkuDf[jsname="zHnWub"] { background-color: #242424 !important; border: 1px solid #4a4a4a !important; box-sizing: border-box !important; }',
    'img[src*="logo_blogger"] { display: none !important; visibility: hidden !important; opacity: 0 !important; }',
    'header a.gb_ye, header .gb_hd, header .gb_id { display: none !important; visibility: hidden !important; }',
    'html.blogger-plus-layout iframe.Y5Fgvd { position: fixed !important; left: 280px !important; top: 64px !important; width: calc(100vw - 280px) !important; height: calc(100dvh - 64px) !important; z-index: 1 !important; } html.blogger-plus-layout div[jsname="E8Lflb"] { position: fixed !important; left: 288px !important; top: 8px !important; z-index: 2147483000 !important; } html.blogger-plus-layout div[jsname="gNLype"] { position: fixed !important; left: 336px !important; top: 8px !important; z-index: 2147483000 !important; } html.blogger-plus-layout div[jsname="Ob2vef"] { position: fixed !important; left: 384px !important; top: 8px !important; z-index: 2147483000 !important; }',
    'html.blogger-dark iframe.Y5Fgvd { background: #1e1e1e !important; border: 1px solid #4a4a4a !important; box-sizing: border-box !important; }',
    'html.blogger-dark.blogger-plus-layout .MCcOAc > *:not(gm-raised-drawer):not(header) div { border-color: #4a4a4a !important; } html.blogger-dark.blogger-plus-layout .MCcOAc > *:not(gm-raised-drawer):not(header) a { color: #8ab4f8 !important; }',
    'gm-raised-drawer span[role="menuitem"], gm-raised-drawer a.Un8wMb, gm-raised-drawer a.FKF6mc { border-top: none !important; border-bottom: none !important; } gm-raised-drawer div[jsname="UOx8F"][role="button"]:hover { background: rgba(128,128,128,0.15) !important; }',
    'gm-raised-drawer div[jsname="UOx8F"][role="button"] { background: transparent !important; border: none !important; border-radius: 0 !important; box-shadow: none !important; width: 256px !important; height: 48px !important; } gm-raised-drawer hr, gm-raised-drawer [role="separator"] { display: none !important; } gm-raised-drawer div.NPMd1c.kPIrwc { display: none !important; } gm-raised-drawer div.pXeIKc.lZa6Sd[jsname="p5xRZb"] { margin-top: -8px !important; }',
    'html.blogger-dark gm-raised-drawer, html.blogger-dark gm-raised-drawer > div, html.blogger-dark gm-raised-drawer [role="dialog"], html.blogger-dark gm-raised-drawer .SpTCHb { background: linear-gradient(to right, #1e1e1e 256px, transparent 256px) !important; }',
    'html.blogger-dark span[role="menuitem"] a.Un8wMb:hover, html.blogger-dark gm-raised-drawer a.FKF6mc:hover { background: rgba(255,255,255,0.08) !important; border-radius: 0 !important; } .blogger-plus-public-row { border-radius: 0 !important; }',
    'html.blogger-dark .DPvwYc { color: #e8e8e8 !important; } html:not(.blogger-dark) .DPvwYc { color: #444746 !important; }',
    '.DPvwYc { overflow: visible !important; font-size: 24px !important; width: auto !important; height: auto !important; }',
    '[role="tooltip"] { background: #2e2e2e !important; color: #e8e8e8 !important; border: 1px solid rgba(255,255,255,0.25) !important; border-radius: 6px !important; padding: 6px 10px !important; opacity: 1 !important; }',
    '#blogger-plus-logo { position: fixed !important; left: 56px !important; top: 20px !important; z-index: 2147483000 !important; }',
    '.blogger-plus-blog-alert { background: #d93025 !important; color: #fff !important; clip-path: polygon(50% 0, 100% 100%, 0 100%); border-radius: 0 !important; width: 26px !important; height: 24px !important; line-height: 30px !important; font-size: 14px !important; font-weight: 700 !important; text-align: center !important; }',
    'html.blogger-dark { background: #1f1f1f !important; } header a.gb_ye, header .gb_hd { display: none !important; }',
    'div[jsname="UOx8F"][role="button"] { margin-left: 0 !important; margin-top: 0 !important; margin-bottom: 0 !important; gap: 12px !important; } gm-raised-drawer a.FKF6mc { margin-left: -24px !important; } a.FKF6mc[aria-label="View"] { margin-left: 0 !important; } a.FKF6mc[aria-label="View"] .Ce1Y1c { top: -10px !important; overflow: visible !important; } gm-raised-drawer a.FKF6mc { margin-top: 48px !important; }',
    '.blogger-plus-public-menuitem span.L8lkGc { font-size: 15px !important; font-weight: 400 !important; margin-left: 14px !important; }',
    '.blogger-plus-public-menuitem span.DPvwYc { font-size: 24px !important; }',
    '.blogger-plus-public-row:hover { background-color: rgba(128, 128, 128, 0.15) !important; }',
    '#blogger-plus-bell-btn {',
    '  position: fixed !important; right: 154px !important; top: 12px !important;',
    '  z-index: 2147483646 !important; cursor: pointer !important;',
    '  width: 40px !important; height: 40px !important; border-radius: 50% !important;',
    '  border: none !important; background-color: transparent !important;',
    '  color: inherit !important; display: flex !important;',
    '  align-items: center !important; justify-content: center !important;',
    '}',
    '#blogger-plus-bell-btn:hover { background-color: rgba(128, 128, 128, 0.18) !important; }',
    '#blogger-plus-bell-badge {',
    '  position: absolute !important; top: 2px !important; right: 2px !important;',
    '  min-width: 18px !important; height: 18px !important; border-radius: 999px !important;',
    '  background-color: #c5221f !important; color: #ffffff !important;',
    '  font-size: 11px !important; font-weight: 700 !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '  padding: 0 5px !important; box-sizing: border-box !important;',
    '}',
    '#blogger-plus-notices-panel {',
    '  position: fixed !important; right: 16px !important; top: 64px !important;',
    '  width: 256px !important; max-width: calc(100vw - 32px) !important;',
    '  max-height: calc(100dvh - 96px) !important; overflow-y: auto !important;',
    '  z-index: 2147483646 !important; display: none;',
    '  background-color: #ffffff !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 12px !important;',
    '  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.32) !important;',
    '  font-family: Roboto, Arial, sans-serif !important;',
    '}',
    'html.blogger-dark #blogger-plus-notices-panel { background-color: #242424 !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    '#blogger-plus-notices-header {',
    '  display: flex !important; align-items: center !important; gap: 12px !important;',
    '  padding: 14px 16px !important; border-bottom: 1px solid rgba(128,128,128,0.3) !important;',
    '  font-size: 16px !important; font-weight: 600 !important;',
    '}',
    '#blogger-plus-notices-close {',
    '  margin-left: auto !important; cursor: pointer !important; font-size: 13px !important;',
    '  background-color: transparent !important; color: inherit !important;',
    '  border: 1px solid rgba(128,128,128,0.45) !important; border-radius: 8px !important;',
    '  padding: 6px 12px !important;',
    '}',
    '#blogger-plus-notices-body { padding: 12px 16px 16px !important; font-size: 14px !important; line-height: 1.5 !important; }',
    '#blogger-plus-notices-body a { color: #1a73e8 !important; }',
    'html.blogger-dark #blogger-plus-notices-body a { color: #8ab4f8 !important; }',
    '#blogger-dark-blog-picker-btn {',
    '  width: 100% !important; box-sizing: border-box !important; text-align: left !important;',
    '  display: flex !important; align-items: center !important; gap: 10px !important;',
    '  background-color: #ffffff !important; color: #202124 !important;',
    '  padding: 12px 14px !important; border: 1px solid #dadce0 !important; border-radius: 10px !important;',
    '  cursor: pointer !important; font-size: 16px !important; font-weight: 500 !important;',
    '}',
    '#blogger-dark-blog-picker-btn:hover { background-color: #f1f3f4 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-btn { background-color: #242424 !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-btn:hover { background-color: #2e2e2e !important; }',
    '#blogger-dark-blog-picker-btn .blogger-dark-blog-picker-name { flex: 1 1 auto !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }',
    '#blogger-dark-blog-picker-btn .blogger-dark-blog-picker-chevron { flex: none !important; opacity: 0.7 !important; }',
    '#blogger-dark-blog-picker-panel {',
    '  position: fixed !important; top: 64px !important; left: 0 !important; bottom: 0 !important;',
    '  height: calc(100dvh - 64px) !important; max-height: calc(100dvh - 64px) !important;',
    '  width: 256px !important; max-width: 94vw !important;',
    '  display: none; flex-direction: column !important;',
    '  background-color: #ffffff !important; color: #202124 !important;',
    '  border-right: 1px solid #dadce0 !important; padding: 0 !important;',
    '  overflow: hidden !important;',
    '  z-index: 2147483646 !important;',
    '  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.28) !important;',
    '  font-family: Roboto, Arial, sans-serif !important;',
    '}',
    'html.blogger-dark #blogger-dark-blog-picker-panel { background-color: #1f1f1f !important; color: #e8e8e8 !important; border-right-color: #333842 !important; box-shadow: 4px 0 24px rgba(0, 0, 0, 0.6) !important; }',
    '#blogger-dark-blog-picker-header {',
    '  display: flex !important; align-items: center !important; gap: 12px !important;',
    '  padding: 16px 16px 8px !important; flex: none !important;',
    '}',
    '#blogger-dark-blog-picker-title { flex: 1 1 auto !important; font-size: 20px !important; font-weight: 500 !important; }',
    '#blogger-dark-blog-picker-count { font-size: 13px !important; color: #5f6368 !important; font-weight: 400 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-count { color: #9a9a9a !important; }',
    '#blogger-dark-blog-picker-close {',
    '  flex: none !important; cursor: pointer !important; font-size: 14px !important;',
    '  background-color: #f1f3f4 !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 8px !important; padding: 8px 14px !important;',
    '}',
    '#blogger-dark-blog-picker-close:hover { background-color: #e8eaed !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-close { background-color: #2a2a2a !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-close:hover { background-color: #333333 !important; }',
    '#blogger-dark-blog-picker-search {',
    '  flex: none !important; margin: 8px 16px 12px !important; box-sizing: border-box !important;',
    '  font-size: 15px !important; padding: 12px 14px !important;',
    '  background-color: #ffffff !important; color: #202124 !important;',
    '  border: 1px solid #dadce0 !important; border-radius: 8px !important; outline: none !important;',
    '}',
    '#blogger-dark-blog-picker-search:focus { border-color: #1a73e8 !important; box-shadow: 0 0 0 2px rgba(26, 115, 232, 0.25) !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-search { background-color: #242424 !important; color: #e8e8e8 !important; border-color: #333842 !important; }',
    '#blogger-dark-blog-picker-list { flex: 1 1 auto !important; overflow-y: auto !important; overflow-x: hidden !important; padding: 0 8px 16px !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-heading {',
    '  color: #5f6368 !important; padding: 20px 12px 8px !important;',
    '  font-size: 13px !important; font-weight: 600 !important; letter-spacing: 0.08em !important; text-transform: uppercase !important;',
    '}',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-heading { color: #9a9a9a !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option {',
    '  display: flex !important; align-items: center !important; gap: 12px !important;',
    '  padding: 10px 12px !important; cursor: pointer !important; border-radius: 8px !important; min-height: 56px !important; box-sizing: border-box !important;',
    '  color: #202124 !important;',
    '}',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option:hover { background-color: #f1f3f4 !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option.blogger-dark-blog-picker-active { background-color: #e8f0fe !important; outline: 2px solid #1a73e8 !important; outline-offset: -2px !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option.blogger-dark-blog-picker-selected { background-color: #d3e3fd !important; outline: 2px solid #1a73e8 !important; outline-offset: -2px !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option { color: #e8e8e8 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option:hover { background-color: #2a2a2a !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option.blogger-dark-blog-picker-active { background-color: #2e2e2e !important; outline-color: #8ab4f8 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-option.blogger-dark-blog-picker-selected { background-color: #3a3a3a !important; outline: 2px solid #8ab4f8 !important; outline-offset: -2px !important; }',
    '.blogger-dark-blog-picker-icon {',
    '  position: relative !important; flex: none !important;',
    '  width: 34px !important; height: 34px !important; border-radius: 8px !important; overflow: hidden !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '}',
    '.blogger-dark-blog-picker-icon img { position: absolute !important; left: 0 !important; top: 0 !important; width: 34px !important; height: 34px !important; display: block !important; object-fit: contain !important; background-color: #ffffff !important; }',
    '#blogger-dark-blog-picker-btn .blogger-dark-blog-picker-icon, #blogger-dark-blog-picker-btn .blogger-dark-blog-picker-letter { width: 36px !important; height: 36px !important; }',
    '#blogger-dark-blog-picker-btn .blogger-dark-blog-picker-icon img { width: 36px !important; height: 36px !important; }',
    '.blogger-dark-blog-picker-letter {',
    '  width: 34px !important; height: 34px !important; border-radius: 8px !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '  color: #ffffff !important; font-size: 16px !important; font-weight: 600 !important;',
    '}',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-text { flex: 1 1 auto !important; min-width: 0 !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-blog-name { font-size: 15px !important; font-weight: 500 !important; line-height: 1.35 !important; overflow-wrap: anywhere !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-host { font-size: 12.5px !important; line-height: 1.35 !important; color: #5f6368 !important; overflow-wrap: anywhere !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-host { color: #9a9a9a !important; }',
    '#blogger-dark-blog-picker-panel .blogger-dark-blog-picker-check { flex: none !important; font-size: 20px !important; color: #1a73e8 !important; }',
    'html.blogger-dark #blogger-dark-blog-picker-panel .blogger-dark-blog-picker-check { color: #8ab4f8 !important; }',
    '#blogger-dark-blog-picker-empty { padding: 24px 16px !important; font-size: 15px !important; color: #5f6368 !important; display: none; }',
    'html.blogger-dark #blogger-dark-blog-picker-empty { color: #9a9a9a !important; }'
  ].join('\n');

  var IFRAME_CSS = [
    'body { background-color: #1e1e1e !important; color: #e8e8e8 !important; }',
    'a { color: #8ab4f8 !important; }',
    '::selection { background: #f57c00 !important; color: #ffffff !important; }',
    'img, video { filter: none !important; }', '[role="dialog"], [role="menu"], [role="listbox"] { background-color: #1f1f1f !important; color: #e8e8e8 !important; }'
  ].join('\n');

  var IFRAME_AGGRESSIVE_CSS = [
    'html, body { background-color: #1e1e1e !important; color: #e8e8e8 !important; }',
    'body *:not(img):not(video):not(svg):not(canvas):not(iframe) { background-color: transparent !important; background-image: none !important; }',
    'span, p, h1, h2, h3, h4, h5, h6, li, label, button, input, textarea, select, div, td, th { color: #e8e8e8 !important; }',
    'a { color: #8ab4f8 !important; }',
    'input, textarea, select, button { background-color: #242424 !important; }',
    '::selection { background: #f57c00 !important; color: #ffffff !important; }',
    'img, video { filter: none !important; }',
    'svg text { fill: #cccccc !important; }'
  ].join('\n');

  var styleEl = null;
  var toggleBtn = null;
  var fixTimer = null;
  var blogPickerBtn = null;
  var blogPickerPanel = null;
  var blogPickerSearch = null;
  var blogPickerList = null;
  var blogPickerListenersAdded = false;

  function getMode() {
    try {
      return window.localStorage.getItem(KEY) || 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function setMode(mode) {
    try {
      window.localStorage.setItem(KEY, mode);
    } catch (e) {
      // Private mode or blocked storage: keep the in-memory choice only.
    }
    apply();
  }

  function isDark() {
    var mode = getMode();
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function ensureStyle() {
    if (styleEl) return;
    styleEl = document.createElement('style');
    styleEl.id = 'blogger-dark-mode-style';
    styleEl.textContent = MAIN_CSS;
    (document.head || root).appendChild(styleEl);
  }

  function updateButton() {
    if (!toggleBtn) return;
    var dark = isDark();
    var mode = getMode();
    toggleBtn.innerHTML = dark ? SUN_SVG : MOON_SVG;
    toggleBtn.title = 'Blogger dark mode: ' + mode +
      ' (click to switch, right-click for Auto, follows device)';
    toggleBtn.setAttribute('aria-label', 'Toggle Blogger dark mode, currently ' + mode);
  }

  function ensureToggle() {
    if (!document.body) return;
    if (toggleBtn && toggleBtn.isConnected) { toggleBtn.style.setProperty('position', 'fixed', 'important'); toggleBtn.style.setProperty('right', '107px', 'important'); toggleBtn.style.setProperty('top', '12px', 'important'); toggleBtn.style.setProperty('width', '40px', 'important'); toggleBtn.style.setProperty('height', '40px', 'important'); toggleBtn.style.setProperty('z-index', '10001', 'important'); toggleBtn.style.setProperty('visibility', 'visible', 'important'); toggleBtn.style.setProperty('opacity', '1', 'important'); toggleBtn.style.setProperty('color', document.documentElement.classList.contains('blogger-dark') ? '#e8e8e8' : '#444444', 'important'); return; }
    toggleBtn = document.createElement('button');
    toggleBtn.id = 'blogger-dark-toggle';
    toggleBtn.type = 'button';
    toggleBtn.addEventListener('click', function () {
      setMode(isDark() ? 'light' : 'dark');
    });
    toggleBtn.addEventListener('contextmenu', function (event) {
      event.preventDefault();
      setMode('auto');
    });
    document.body.appendChild(toggleBtn);
    updateButton();
  }

  // v1.2: is this computed colour a dark grey or black, with almost no
  // hue? Orange, blue, teal and red have a big gap between their
  // highest and lowest channel, so they are left alone. Grey and black
  // have almost no gap, and a low brightness, so they are fixed.
  function isDarkGrey(colorStr) {
    if (!colorStr) return false;
    var m = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return false;
    var r = parseInt(m[1], 10);
    var g = parseInt(m[2], 10);
    var b = parseInt(m[3], 10);
    var a = m[4] === undefined ? 1 : parseFloat(m[4]);
    if (a === 0) return false;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return (max - min) < 50 && lum < 120;
  }

  // v1.2: walk a document and lighten only the text that is actually
  // dark. This catches divs, custom elements and inline-coloured text
  // that no CSS selector in the list above reaches, without touching
  // the orange Draft label, blue links, teal accents or red headings.
  function fixDarkText(doc) {
    if (!doc || !doc.body || !doc.defaultView) return;
    if (!isDark()) return;
    var els;
    try {
      els = doc.body.querySelectorAll('*');
    } catch (e) {
      return;
    }
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id === 'blogger-dark-toggle') continue;
      if (el.dataset && el.dataset.bloggerDarkFixed === '1') continue;
      var tag = (el.tagName || '').toLowerCase();
      if (tag === 'img' || tag === 'video' || tag === 'canvas' || tag === 'iframe' ||
          tag === 'svg' || tag === 'input' || tag === 'textarea' || tag === 'select' ||
          tag === 'script' || tag === 'style') continue;
      var hasText = false;
      for (var n = 0; n < el.childNodes.length; n++) {
        var node = el.childNodes[n];
        if (node.nodeType === 3 && node.textContent.trim()) { hasText = true; break; }
      }
      if (!hasText && tag !== 'text' && tag !== 'tspan') continue;
      try {
        var cs = doc.defaultView.getComputedStyle(el);
        if (tag === 'text' || tag === 'tspan') {
          if (cs.fill && isDarkGrey(cs.fill)) {
            el.style.fill = '#cccccc';
            if (el.dataset) el.dataset.bloggerDarkFixed = '1';
          }
          continue;
        }
        if (cs.color && isDarkGrey(cs.color)) {
          el.style.color = '#e8e8e8';
          if (el.dataset) el.dataset.bloggerDarkFixed = '1';
        }
      } catch (e) {
        // Ignore elements whose style cannot be read.
      }
    }
  }

  // Undo the v1.2 text pass when the user switches back to light mode,
  // or the light text we set inline would stay light on a white page.
  function clearFixedText(doc) {
    if (!doc || !doc.body) return;
    var els;
    try {
      els = doc.body.querySelectorAll('[data-blogger-dark-fixed="1"]');
    } catch (e) {
      return;
    }
    for (var i = 0; i < els.length; i++) {
      els[i].style.color = '';
      els[i].style.fill = '';
      delete els[i].dataset.bloggerDarkFixed;
    }
  }

  // v1.7: dialogs, including the Publish post popover, must be
  // opaque. Set a solid background on any visible dialog or
  // alertdialog and on its children, and on the Publish post dialog
  // found by its text, in case its container has no role.
  function fixDialogBackgrounds() {
    if (!isDark()) return;
    var dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"]');
    for (var i = 0; i < dialogs.length; i++) {
      var d = dialogs[i];
      if (d.id === 'blogger-dark-blog-picker-panel') continue;
      // The navigational drawer is a dialog too. Painting it here
      // left the whole sidebar black in light mode, with dark text
      // on it, because the inline background was never cleared.
      if ((d.getAttribute('aria-label') || '') === 'navigational drawer') continue;
      try {
        d.style.setProperty('background-color', '#1f1f1f', 'important');
        var kids = d.querySelectorAll('*');
        for (var j = 0; j < kids.length; j++) {
          if (kids[j].id && kids[j].id.indexOf('blogger-dark-') === 0) continue;
          var tag = (kids[j].tagName || '').toLowerCase();
          if (tag === 'img' || tag === 'video' || tag === 'svg' || tag === 'canvas' || tag === 'iframe') continue;
          kids[j].style.setProperty('background-color', '#1f1f1f', 'important');
        }
      } catch (e) {
        // Ignore elements whose style cannot be set.
      }
    }
    if (!document.body || document.body.textContent.indexOf('Publish post?') === -1) return;
    var all = document.body.querySelectorAll('div');
    for (var k = 0; k < all.length; k++) {
      var el = all[k];
      var txt = el.textContent || '';
      if (txt.indexOf('Publish post?') === -1) continue;
      if (txt.length > 400) continue;
      try {
        el.style.setProperty('background-color', '#1f1f1f', 'important');
        if (el.parentElement) el.parentElement.style.setProperty('background-color', '#1f1f1f', 'important');
      } catch (e2) {
        // Ignore.
      }
      break;
    }
  }

  // Undo the dialog background pass in light mode. Older versions
  // painted the navigational drawer too, so clear that inline
  // background wherever it was set, or the sidebar stays black
  // with dark text on it after switching to light.
  function clearDialogBackgrounds() {
    var els = document.querySelectorAll(
      '[role="dialog"], [role="dialog"] *, [role="alertdialog"], [role="alertdialog"] *');
    for (var i = 0; i < els.length; i++) {
      try {
        var bg = els[i].style.getPropertyValue('background-color');
        if (bg === 'rgb(31, 31, 31)' || bg === '#1f1f1f') {
          els[i].style.removeProperty('background-color');
        }
      } catch (e) {
        // Ignore elements whose style cannot be changed.
      }
    }
    if (blogPickerBtn) {
      try { blogPickerBtn.style.removeProperty('background-color'); } catch (e2) {}
    }
  }

  // v1.8: learned blog addresses. Blogger only exposes the current
  // blog's public address, through the View blog link, so record it
  // against the current option value and name every page load. Over
  // time every visited blog gets its real favicon in the list.
  function loadBlogMap() {
    try {
      var raw = window.localStorage.getItem(BLOG_MAP_KEY);
      var map = raw ? JSON.parse(raw) : {};
      return (map && typeof map === 'object') ? map : {};
    } catch (e) {
      return {};
    }
  }

  function saveBlogMap(map) {
    try {
      window.localStorage.setItem(BLOG_MAP_KEY, JSON.stringify(map));
    } catch (e) {
      // Blocked storage: favicons just stay as letter tiles.
    }
  }

  function hostnameFromUrl(url) {
    try {
      return new URL(url).hostname;
    } catch (e) {
      return '';
    }
  }

  // A document selector cannot cross a shadow boundary. Blogger
  // is a component app, and on the live page the blog switcher
  // was not found from the document at all, which left the native
  // small popup in place. Search open shadow roots too.
  function collectRoots() {
    var roots = [document];
    var seen = [];
    function walk(root) {
      var els;
      try { els = root.querySelectorAll('*'); } catch (e) { return; }
      for (var i = 0; i < els.length; i++) {
        var sr = null;
        try { sr = els[i].shadowRoot; } catch (e2) { sr = null; }
        if (sr && seen.indexOf(sr) === -1) {
          seen.push(sr);
          roots.push(sr);
          walk(sr);
        }
      }
    }
    walk(document);
    return roots;
  }

  function deepQueryAll(selector) {
    var roots = collectRoots();
    var out = [];
    for (var i = 0; i < roots.length; i++) {
      try {
        var found = roots[i].querySelectorAll(selector);
        for (var j = 0; j < found.length; j++) {
          if (out.indexOf(found[j]) === -1) out.push(found[j]);
        }
      } catch (e) {
        // Skip a root that rejects the selector.
      }
    }
    return out;
  }

  function deepQuery(selector) {
    var all = deepQueryAll(selector);
    return all.length ? all[0] : null;
  }

  var lastPickerDiagnostic = '';

  // Find the Blog Selection control without relying on one hook.
  // Try, in order, across document and open shadow roots: the
  // aria-label, a select in the navigational drawer, any select
  // whose options include New Blog..., and a drawer listbox.
  function tagBlogControl(control) {
    if (control && control.classList) {
      try { control.classList.add('blogger-plus-blog-select'); } catch (e) {}
    }
    return control;
  }

  function findBlogControl() {
    var byLabel = deepQuery('[aria-label="Blog Selection"]');
    if (byLabel && getBlogOptions(byLabel).length) return tagBlogControl(byLabel);
    var drawer = deepQuery('[aria-label="navigational drawer"]');
    if (drawer) {
      var drawerSelects = drawer.querySelectorAll('select');
      for (var d = 0; d < drawerSelects.length; d++) {
        if (getBlogOptions(drawerSelects[d]).length) return tagBlogControl(drawerSelects[d]);
      }
    }
    var selects = deepQueryAll('select');
    var bestSelect = null;
    var bestSelectCount = 0;
    for (var i = 0; i < selects.length; i++) {
      var opts = getBlogOptions(selects[i]);
      for (var j = 0; j < opts.length; j++) {
        if (opts[j].text.indexOf('New Blog') === 0) return tagBlogControl(selects[i]);
      }
      if (opts.length > bestSelectCount) {
        bestSelect = selects[i];
        bestSelectCount = opts.length;
      }
    }
    // Inspection: Blog Selection has 60 options, post status has
    // 5, Search has none. Any select with at least 10 options is
    // the blog switcher, whatever its labels or option text are.
    if (bestSelect && bestSelectCount >= 10) return tagBlogControl(bestSelect);
    var listboxes = deepQueryAll('[role="listbox"]');
    var bestListbox = null;
    var bestListboxCount = 0;
    for (var k = 0; k < listboxes.length; k++) {
      var lopts = getBlogOptions(listboxes[k]);
      if (lopts.length > bestListboxCount) {
        bestListbox = listboxes[k];
        bestListboxCount = lopts.length;
      }
    }
    if (bestListbox && bestListboxCount >= 10) return tagBlogControl(bestListbox);
    lastPickerDiagnostic = 'label:' + (byLabel ? byLabel.tagName : 'none') +
      ' drawer:' + (drawer ? 'yes' : 'no') +
      ' selects:' + selects.length + '/' + bestSelectCount +
      ' listboxes:' + listboxes.length + '/' + bestListboxCount +
      ' roots:' + collectRoots().length;
    return byLabel || null;
  }

  // Normalize a native select, or a listbox with option children,
  // into plain option objects the picker can use either way.
  function cleanBlogName(text) {
    var name = (text || '').replace(/\s+/g, ' ').trim();
    name = name.replace(/[\uFFFD\u25A1]/g, '').replace(/\s+/g, ' ').trim();
    // Blogger DOM option text contains the name twice, for
    // example Syko NewsSyko News. Halve exact duplicates.
    var repeat = name.match(/^(.+?)\s*\1$/);
    if (repeat) name = repeat[1].trim();
    while (name.length > 1 && name.length % 2 === 0) {
      var half = name.length / 2;
      if (name.slice(0, half) === name.slice(half)) {
        name = name.slice(0, half).trim();
      } else {
        break;
      }
    }
    return name;
  }

  function alertForOption(rawText, element) {
    var raw = rawText || '';
    var label = element && element.getAttribute
      ? (element.getAttribute('label') || '') : '';
    var hay = raw + ' ' + label;
    var count = hay.match(/\((\d+)\)\s*$/) || hay.match(/\b(\d+)\s*(?:alert|notice|notification)/i);
    if (count) return count[1];
    if (/alert|notice|notification/i.test(hay)) return '!';
    if (/[\uFFFD\u25A1\uE000-\uF8FF]/.test(raw)) return '!';
    if (element && element.querySelector) {
      var badge = element.querySelector('[class*="badge" i], [class*="alert" i], [class*="notice" i]');
      if (badge) {
        var badgeText = (badge.textContent || '').trim();
        return /^\d+$/.test(badgeText) ? badgeText : '!';
      }
    }
    return '';
  }

  function getBlogOptions(control) {
    var result = [];
    if (!control) return result;
    if (control.options && control.options.length) {
      for (var i = 0; i < control.options.length; i++) {
        var opt = control.options[i];
        result.push({
          text: cleanBlogName(opt.text || ''),
          value: opt.value || '',
          disabled: !!opt.disabled,
          selected: !!opt.selected,
          alert: alertForOption(opt.text || '', opt),
          element: opt
        });
      }
      return result;
    }
    var children = control.querySelectorAll('[role="option"], option');
    for (var j = 0; j < children.length; j++) {
      var child = children[j];
      result.push({
        text: cleanBlogName(child.textContent || ''),
        value: child.getAttribute('data-value') || child.getAttribute('value') ||
          child.id || '',
        disabled: child.getAttribute('aria-disabled') === 'true' || !!child.disabled,
        selected: child.getAttribute('aria-selected') === 'true' || !!child.selected,
        alert: alertForOption(child.textContent || '', child),
        element: child
      });
    }
    return result;
  }

  function learnCurrentBlog(selected) {
    var map = loadBlogMap();
    if (!selected || selected.disabled) return map;
    var viewUrl = '';
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var linkText = (links[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (linkText === 'View blog' || linkText.indexOf('View blog ') === 0) {
        viewUrl = links[i].href || '';
        break;
      }
    }
    var host = hostnameFromUrl(viewUrl);
    // Inspection: View blog href is a draft.blogger.com redirect
    // (./blog/redirect.g?blogID=...), not the blog URL. Never
    // learn draft.blogger.com as a blog host. Follow the redirect
    // once, learn the real host, then rebuild so the icon appears.
    if (!host || host === 'draft.blogger.com') {
      if (viewUrl && !learnCurrentBlog.redirectTried) {
        learnCurrentBlog.redirectTried = true;
        try {
          fetch(viewUrl, { credentials: 'include', redirect: 'follow' })
            .then(function (response) {
              var finalHost = hostnameFromUrl(response.url || '');
              if (finalHost && finalHost !== 'draft.blogger.com') {
                var m = loadBlogMap();
                var entry2 = { name: selected.text, host: finalHost, url: response.url };
                if (selected.value) m[selected.value] = entry2;
                m['name:' + selected.text] = entry2;
                var idm = window.location.pathname.match(/\/blog\/[^/]+\/(\d+)/);
                if (idm) m[idm[1]] = entry2;
                saveBlogMap(m);
                if (blogPickerBtn) blogPickerBtn.dataset.signature = '';
                buildBlogPicker();
              }
            })
            .catch(function () {
              // Redirect could not be followed. Letter tile stays.
            });
        } catch (e) {
          // Fetch unavailable. Letter tile stays.
        }
      }
      return map;
    }
    var entry = { name: selected.text, host: host, url: viewUrl };
    var changed = false;
    if (selected.value && JSON.stringify(map[selected.value]) !== JSON.stringify(entry)) {
      map[selected.value] = entry;
      changed = true;
    }
    var nameKey = 'name:' + selected.text;
    if (JSON.stringify(map[nameKey]) !== JSON.stringify(entry)) {
      map[nameKey] = entry;
      changed = true;
    }
    var idMatch = window.location.pathname.match(/\/blog\/[^/]+\/(\d+)/);
    if (idMatch && JSON.stringify(map[idMatch[1]]) !== JSON.stringify(entry)) {
      map[idMatch[1]] = entry;
      changed = true;
    }
    if (changed) saveBlogMap(map);
    return map;
  }

  var faviconLearningStarted = false;

  // Learn every blog's host from Blogger's redirect endpoint.
  // View blog uses ./blog/redirect.g?blogID=<id>&type=blog for
  // the current blog. The same endpoint works for any blog ID in
  // the switcher, so follow it for each unknown blog, cache the
  // final host, and rebuild the list icons as hosts arrive.
  // Sequential with a short pause, once per blog ever, because
  // learned hosts persist in localStorage.
  // Learn one blog's address and favicon from its public feed.
  // blogger.com/feeds/<blogID>/posts/default?alt=json-in-script
  // returns the feed as a script callback. Its alternate link is
  // the blog URL, its icon is the blog favicon. Script injection
  // avoids cross-origin fetch limits between blogger.com and
  // draft.blogger.com.
  var feedCallbackSeq = 0;
  function learnBlogFromFeed(opt, done) {
    var callbackName = '__bloggerPlusFeed' + (++feedCallbackSeq);
    var finished = false;
    var script = document.createElement('script');
    function finish(learned) {
      if (finished) return;
      finished = true;
      try { delete window[callbackName]; } catch (e) { window[callbackName] = undefined; }
      if (script.parentNode) script.remove();
      done(learned);
    }
    window[callbackName] = function (data) {
      try {
        var feed = data && data.feed;
        var links = (feed && feed.link) || [];
        var blogUrl = '';
        var iconUrl = '';
        for (var i = 0; i < links.length; i++) {
          if (links[i].rel === 'alternate' && links[i].type === 'text/html') {
            blogUrl = links[i].href || '';
          }
          if (links[i].rel === 'icon') iconUrl = links[i].href || '';
        }
        if (!iconUrl && feed && feed.icon && feed.icon.$t) iconUrl = feed.icon.$t;
        var host = hostnameFromUrl(blogUrl);
        if (host && host !== 'draft.blogger.com') {
          var m = loadBlogMap();
          var entry = { name: opt.text, host: host, url: blogUrl, iconUrl: iconUrl };
          m[opt.value] = entry;
          m['name:' + opt.text] = entry;
          saveBlogMap(m);
          finish(true);
          return;
        }
      } catch (e) {
        // Feed shape unexpected. Letter tile stays for this blog.
      }
      finish(false);
    };
    script.onerror = function () { finish(false); };
    window.setTimeout(function () { finish(false); }, 8000);
    script.src = 'https://www.blogger.com/feeds/' +
      encodeURIComponent(opt.value) +
      '/posts/default?alt=json-in-script&max-results=0&callback=' + callbackName;
    (document.head || document.documentElement).appendChild(script);
  }

  function learnAllBlogHosts(options) {
    if (faviconLearningStarted) return;
    var map = loadBlogMap();
    var queue = [];
    for (var i = 0; i < options.length; i++) {
      var opt = options[i];
      if (opt.disabled || opt.text.indexOf('New Blog') === 0) continue;
      if (!/^\d+$/.test(opt.value || '')) continue;
      if (hostForOption(opt, map)) continue;
      queue.push(opt);
    }
    if (!queue.length) {
      learnHostsFromHomePage(options);
      return;
    }
    faviconLearningStarted = true;
    var index = 0;
    var learnedAny = false;
    function next() {
      if (index >= queue.length) {
        faviconLearningStarted = false;
        if (learnedAny) {
          if (blogPickerBtn) blogPickerBtn.dataset.signature = '';
          if (blogsBtn) blogsBtn.dataset.signature = '';
          buildBlogPicker();
          renderBlogsButton();
        }
        return;
      }
      var opt = queue[index++];
      learnBlogFromFeed(opt, function (learned) {
        if (learned) learnedAny = true;
        window.setTimeout(next, 120);
      });
    }
    next();
  }

  var homeLearningStarted = false;

  // Fallback favicon learning when option values are not numeric
  // blog IDs: fetch the Blogger home page same-origin and look
  // for each blog name near a blog URL or blog ID in the markup.
  function learnHostsFromHomePage(options) {
    if (homeLearningStarted) return;
    homeLearningStarted = true;
    fetch('https://draft.blogger.com/', { credentials: 'include' })
      .then(function (response) { return response.text(); })
      .then(function (html) {
        var map = loadBlogMap();
        var learnedAny = false;
        for (var i = 0; i < options.length; i++) {
          var opt = options[i];
          if (opt.disabled || opt.text.indexOf('New Blog') === 0) continue;
          if (hostForOption(opt, map)) continue;
          var at = html.indexOf(opt.text);
          if (at === -1) continue;
          var near = html.slice(Math.max(0, at - 2000), at + 2000);
          var urlMatch = near.match(/https?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)\//i);
          if (urlMatch && urlMatch[1] !== 'draft.blogger.com' &&
              urlMatch[1].indexOf('google.') === -1 &&
              urlMatch[1].indexOf('gstatic.') === -1) {
            var entry = { name: opt.text, host: urlMatch[1], url: 'https://' + urlMatch[1] + '/' };
            if (opt.value) map[opt.value] = entry;
            map['name:' + opt.text] = entry;
            learnedAny = true;
          }
        }
        if (learnedAny) {
          saveBlogMap(map);
          if (blogPickerBtn) blogPickerBtn.dataset.signature = '';
          if (blogsBtn) blogsBtn.dataset.signature = '';
          buildBlogPicker();
          renderBlogsButton();
        }
      })
      .catch(function () {
        // Home page could not be read. Letter tiles stay.
      });
  }

  function hostForOption(opt, map) {
    var entry = map[opt.value] || map['name:' + opt.text];
    if (entry && entry.host) return entry.host;
    if (/^https?:\/\//i.test(opt.value || '')) return hostnameFromUrl(opt.value);
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(opt.value || '')) return opt.value;
    return '';
  }

  var LETTER_COLOURS = ['#b06000', '#137333', '#1a73e8', '#9334e6', '#c5221f', '#007b83', '#e8710a', '#5f6368'];

  function makeBlogIcon(name, host, iconUrl) { if (name === 'Reading List') { host = 'draft.blogger.com'; iconUrl = 'https://draft.blogger.com/favicon.ico'; }
    var wrap = document.createElement('span');
    wrap.className = 'blogger-dark-blog-picker-icon';
    var letter = document.createElement('span');
    letter.className = 'blogger-dark-blog-picker-letter';
    var clean = (name || '?').replace(/^[^A-Za-z0-9]+/, '');
    letter.textContent = clean ? clean.charAt(0).toUpperCase() : '?';
    var hash = 0;
    for (var i = 0; i < (name || '').length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
    // Important, so the dark mode universal transparent background
    // rule cannot clear the letter tile.
    letter.style.setProperty('background-color', LETTER_COLOURS[hash % LETTER_COLOURS.length], 'important');
    letter.style.setProperty('color', '#ffffff', 'important');
    wrap.appendChild(letter);
    if (host || iconUrl) {
      var img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      var stage = 0;
      img.addEventListener('error', function () {
        stage++;
        if (stage === 1 && host && img.src.indexOf('/favicon.ico') === -1) {
          img.src = iconUrl || ('https://' + host + '/favicon.ico');
        } else if (stage === 2 && host) {
          img.src = 'https://icons.duckduckgo.com/ip3/' +
            encodeURIComponent(host) + '.ico';
        } else if (stage <= 3 && host) {
          img.src = 'https://www.google.com/s2/favicons?domain=' +
            encodeURIComponent(host) + '&sz=64';
        } else {
          img.remove();
        }
      });
      img.addEventListener('load', function () {
        // Favicon loaded, it covers the letter tile.
        letter.style.display = 'none';
      });
      img.src = host ? 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=64' : iconUrl;
      wrap.appendChild(img);
    }
    return wrap;
  }

  function blogPickerOutsideClick(event) {
    if (!blogPickerPanel || blogPickerPanel.style.display === 'none') return;
    if (blogPickerPanel.contains(event.target)) return;
    if (blogPickerBtn && blogPickerBtn.contains(event.target)) return;
    closeBlogPicker();
  }

  function blogPickerKeyDown(event) {
    if (event.key === 'Escape') closeBlogPicker();
  }

  function closeBlogPicker() {
    if (blogPickerPanel) blogPickerPanel.style.display = 'none';
    if (blogPickerBtn) blogPickerBtn.setAttribute('aria-expanded', 'false');
  }

  function openBlogPicker() {
    if (!blogPickerPanel) return;
    var control = findBlogControl();
    if (control) learnAllBlogHosts(getBlogOptions(control));
    blogPickerPanel.style.display = 'flex';
    if (blogPickerBtn) blogPickerBtn.setAttribute('aria-expanded', 'true');
    if (blogPickerSearch) {
      blogPickerSearch.value = blogPickerQuery;
      filterBlogPicker(blogPickerQuery);
      blogPickerSearch.focus();
    }
    var selectedRow = blogPickerPanel.querySelector('.blogger-dark-blog-picker-selected');
    if (selectedRow && selectedRow.scrollIntoView) {
      selectedRow.scrollIntoView({ block: 'center' });
    }
  }

  function visibleBlogRows() {
    if (!blogPickerList) return [];
    var rows = blogPickerList.querySelectorAll('.blogger-dark-blog-picker-option');
    var visible = [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].style.display !== 'none') visible.push(rows[i]);
    }
    return visible;
  }

  function setActiveBlogRow(row) {
    var rows = visibleBlogRows();
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('blogger-dark-blog-picker-active', rows[i] === row);
    }
    if (row && row.scrollIntoView) row.scrollIntoView({ block: 'nearest' });
  }

  function filterBlogPicker(query) {
    if (!blogPickerList) return;
    var q = (query || '').trim().toLowerCase();
    var children = blogPickerList.children;
    var sectionHeading = null;
    var sectionHasVisible = false;
    var anyVisible = false;
    function finishSection() {
      if (sectionHeading) {
        sectionHeading.style.display = sectionHasVisible ? '' : 'none';
      }
    }
    for (var i = 0; i < children.length; i++) {
      var el = children[i];
      if (el.classList.contains('blogger-dark-blog-picker-heading')) {
        finishSection();
        sectionHeading = el;
        sectionHasVisible = false;
        continue;
      }
      if (el.id === 'blogger-dark-blog-picker-empty') continue;
      var haystack = (el.dataset.searchText || '').toLowerCase();
      var show = !q || haystack.indexOf(q) !== -1;
      el.style.display = show ? '' : 'none';
      el.classList.remove('blogger-dark-blog-picker-active');
      if (show) {
        sectionHasVisible = true;
        anyVisible = true;
      }
    }
    finishSection();
    var empty = document.getElementById('blogger-dark-blog-picker-empty');
    if (empty) empty.style.display = anyVisible ? 'none' : 'block';
    var rows = visibleBlogRows();
    if (rows.length) setActiveBlogRow(rows[0]);
  }

  function removeBlogPicker() {
    if (blogPickerBtn) {
      try { blogPickerBtn.remove(); } catch (e) {}
      blogPickerBtn = null;
    }
    if (blogPickerPanel) {
      try { blogPickerPanel.remove(); } catch (e) {}
      blogPickerPanel = null;
    }
    blogPickerSearch = null;
    blogPickerList = null;
    if (blogPickerListenersAdded) {
      document.removeEventListener('click', blogPickerOutsideClick, true);
      document.removeEventListener('keydown', blogPickerKeyDown);
      blogPickerListenersAdded = false;
    }
    var sel = findBlogControl();
    if (sel) {
      sel.style.position = '';
      sel.style.width = '';
      sel.style.height = '';
      sel.style.opacity = '';
      sel.style.pointerEvents = '';
    }
  }

  function renderBlogPickerButton(selected, map) {
    if (!blogPickerBtn) return;
    var name = selected ? selected.text : 'Select blog';
    var host = selected ? hostForOption(selected, map) : '';
    var signature = name + '|' + host;
    if (blogPickerBtn.dataset.signature === signature) return;
    blogPickerBtn.dataset.signature = signature;
    blogPickerBtn.textContent = '';
    blogPickerBtn.appendChild(makeBlogIcon(name, host));
    var nameSpan = document.createElement('span');
    nameSpan.className = 'blogger-dark-blog-picker-name';
    nameSpan.textContent = name;
    blogPickerBtn.appendChild(nameSpan);
    var chevron = document.createElement('span');
    chevron.className = 'blogger-dark-blog-picker-chevron';
    chevron.textContent = '\u25bc';
    blogPickerBtn.appendChild(chevron);
  }

  function pickBlog(control, opt) {
    var previousPath = window.location.pathname;
    if (control && (control.tagName || '').toLowerCase() === 'select') {
      try { control.value = opt.value; } catch (e) {}
      try { control.dispatchEvent(new Event('change', { bubbles: true })); } catch (e2) {}
      try { control.dispatchEvent(new Event('input', { bubbles: true })); } catch (e3) {}
    } else if (opt.element && opt.element.click) {
      try { opt.element.click(); } catch (e4) {}
    }
    closeBlogPicker();
    // Fallback: if Blogger ignored the synthetic change event and we
    // are still on the same page, open that blog's posts page
    // directly. Only for a plain numeric blog ID, and never for the
    // blog we are already on. New Blog... is left to Blogger.
    if (/^\d+$/.test(opt.value || '')) {
      var currentId = (previousPath.match(/\/blog\/[^/]+\/(\d+)/) || [])[1];
      if (opt.value !== currentId) {
        window.setTimeout(function () {
          if (window.location.pathname === previousPath) {
            window.location.href = 'https://draft.blogger.com/blog/posts/' + opt.value;
          }
        }, 700);
      }
    }
  }

  // v1.8: big blog list in light and dark mode. The native select
  // stays in the DOM, hidden, and picking a blog sets its value and
  // dispatches a change event, so Blogger switches blog the same
  // way it does for the native select, with a direct navigation
  // fallback in pickBlog above. The panel is display none when
  // closed, so it cannot cover the sidebar, and open it is fixed at
  // the left edge, full display height, 520px wide.
  function buildStoredBlogPicker() {
    if (!document.body || (blogPickerPanel && blogPickerPanel.isConnected)) return;
    var stored = [];
    try { stored = JSON.parse(window.localStorage.getItem('blogger-plus-blog-options') || '[]'); } catch (e) {}
    if (!stored.length) return;
    blogPickerPanel = document.createElement('div');
    blogPickerPanel.id = 'blogger-dark-blog-picker-panel';
    blogPickerPanel.style.display = 'none';
    var list = document.createElement('div');
    list.id = 'blogger-dark-blog-picker-list';
    stored.forEach(function (o) {
      var a = document.createElement('a');
      a.className = 'blogger-dark-blog-picker-option';
      a.href = '/blog/posts/' + o.value;
      a.textContent = o.text;
      a.dataset.searchText = o.text;
      list.appendChild(a);
    });
    blogPickerPanel.appendChild(list);
    document.body.appendChild(blogPickerPanel);
  }

  function buildBlogPicker() {
    if (!document.body) return;
    var sel = findBlogControl();
    var options = getBlogOptions(sel);
    if (!sel || options.length === 0) { buildStoredBlogPicker(); return; }
    try { window.localStorage.setItem('blogger-plus-blog-options', JSON.stringify(options.filter(function(o){return !o.disabled && /^\d+$/.test(o.value||'');}).map(function(o){return {text:o.text,value:o.value};}))); } catch (e) {}
    var selected = null;
    for (var s = 0; s < options.length; s++) {
      if (options[s].selected && !options[s].disabled) { selected = options[s]; break; }
    }
    if (!selected) {
      for (var f = 0; f < options.length; f++) {
        if (!options[f].disabled) { selected = options[f]; break; }
      }
    }
    if (selected) {
      currentBlogName = selected.text;
    }
    var map;
    try {
      map = learnCurrentBlog(selected);
    } catch (e) {
      map = {};
    }
    if (selected) currentBlogHost = hostForOption(selected, map);
    hideNativeBlogSwitcher(sel);
    hideNativeBlogName();
    renderBlogsButton();
    var signature = options.length + '|' + (selected ? selected.value : '') +
      '|' + (selected ? selected.text : '');
    if (blogPickerBtn && blogPickerBtn.isConnected &&
        blogPickerPanel && blogPickerPanel.isConnected &&
        blogPickerPanel.dataset.signature === signature) {
      renderBlogPickerButton(selected, map);
      return;
    }
    var wasOpen = !!(blogPickerPanel && blogPickerPanel.style.display !== 'none' &&
      blogPickerPanel.style.display !== '');
    removeBlogPicker();
    sel.style.setProperty('position', 'absolute', 'important');
    sel.style.setProperty('width', '1px', 'important');
    sel.style.setProperty('height', '1px', 'important');
    sel.style.setProperty('opacity', '0', 'important');
    sel.style.setProperty('pointer-events', 'none', 'important');

    blogPickerBtn = document.createElement('button');
    blogPickerBtn.id = 'blogger-dark-blog-picker-btn';
    blogPickerBtn.type = 'button';
    blogPickerBtn.setAttribute('aria-label', 'Open blog list, current blog ' +
      (selected ? selected.text : 'none'));
    blogPickerBtn.setAttribute('aria-expanded', 'false');
    blogPickerBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (!blogPickerPanel) return;
      if (blogPickerPanel.style.display !== 'none' && blogPickerPanel.style.display !== '') {
        closeBlogPicker();
      } else {
        openBlogPicker();
      }
    });
    // Place the button where document styles apply. If the native
    // control lives in a shadow tree, a button beside it would be
    // unstyled, so put the button in the document drawer instead.
    var selRoot = null;
    try { selRoot = sel.getRootNode(); } catch (e) { selRoot = document; }
    if (selRoot === document && sel.parentNode) {
      sel.parentNode.insertBefore(blogPickerBtn, sel.nextSibling);
    } else {
      var docDrawer = document.querySelector('[aria-label="navigational drawer"]');
      if (docDrawer) {
        var newPostBtn = docDrawer.querySelector('button[aria-label="Create New Post"]');
        if (newPostBtn && newPostBtn.parentNode) {
          newPostBtn.parentNode.insertBefore(blogPickerBtn, newPostBtn);
        } else {
          docDrawer.insertBefore(blogPickerBtn, docDrawer.firstChild);
        }
      } else if (document.body) {
        blogPickerBtn.style.setProperty('position', 'fixed', 'important');
        blogPickerBtn.style.setProperty('left', '16px', 'important');
        blogPickerBtn.style.setProperty('top', '72px', 'important');
        blogPickerBtn.style.setProperty('width', '300px', 'important');
        blogPickerBtn.style.setProperty('z-index', '2147483646', 'important');
        document.body.appendChild(blogPickerBtn);
      }
    }
    renderBlogPickerButton(selected, map);
    // The top Blogs button is the visible control now. Keep the
    // drawer button in the DOM for panel logic, but hidden.
    try { blogPickerBtn.style.setProperty('display', 'none', 'important'); } catch (e) {}

    blogPickerPanel = document.createElement('div');
    blogPickerPanel.id = 'blogger-dark-blog-picker-panel';
    blogPickerPanel.setAttribute('role', 'listbox');
    blogPickerPanel.setAttribute('aria-label', 'Blog list');
    blogPickerPanel.dataset.signature = signature;
    blogPickerPanel.style.display = 'none';

    var blogCount = 0;
    for (var c = 0; c < options.length; c++) {
      if (!options[c].disabled && options[c].text !== 'New Blog...') blogCount++;
    }

    var header = document.createElement('div');
    header.id = 'blogger-dark-blog-picker-header';
    var title = document.createElement('div');
    title.id = 'blogger-dark-blog-picker-title';
    title.textContent = '';
    var count = document.createElement('span');
    count.id = 'blogger-dark-blog-picker-count';
    var learnedCount = 0;
    var numericCount = 0;
    for (var lc = 0; lc < options.length; lc++) {
      if (options[lc].disabled || options[lc].text.indexOf('New Blog') === 0) continue;
      if (hostForOption(options[lc], map)) learnedCount++;
      if (/^\d+$/.test(options[lc].value || '')) numericCount++;
    }
    count.textContent = '';
    count.title = 'Favicons learned ' + learnedCount + ' of ' + blogCount +
      ', blog IDs ' + numericCount;
    title.appendChild(count);
    header.appendChild(title);
    var closeBtn = document.createElement('button');
    closeBtn.id = 'blogger-dark-blog-picker-close';
    closeBtn.type = 'button';
    closeBtn.textContent = '\u00d7';
    closeBtn.title = 'Close';
    closeBtn.setAttribute('aria-label', 'Close blog list');
    closeBtn.addEventListener('click', closeBlogPicker);
    header.appendChild(closeBtn);
    blogPickerPanel.appendChild(header);

    blogPickerSearch = document.createElement('input');
    blogPickerSearch.id = 'blogger-dark-blog-picker-search';
    blogPickerSearch.type = 'search';
    blogPickerSearch.placeholder = 'Search ' + blogCount + ' blogs';
    blogPickerSearch.setAttribute('aria-label', 'Search blogs');
    blogPickerSearch.value = blogPickerQuery;
    blogPickerSearch.addEventListener('input', function () {
      blogPickerQuery = blogPickerSearch.value;
      filterBlogPicker(blogPickerSearch.value);
    });
    blogPickerSearch.addEventListener('keydown', function (event) {
      var rows = visibleBlogRows();
      if (!rows.length) return;
      var active = blogPickerPanel.querySelector('.blogger-dark-blog-picker-active');
      var index = rows.indexOf(active);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveBlogRow(rows[Math.min(index + 1, rows.length - 1)]);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveBlogRow(rows[Math.max(index - 1, 0)]);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (active) active.click();
      }
    });
    blogPickerPanel.appendChild(blogPickerSearch);

    blogPickerList = document.createElement('div');
    blogPickerList.id = 'blogger-dark-blog-picker-list';

    for (var i = 0; i < options.length; i++) {
      (function (opt) {
        if (opt.disabled) {
          var heading = document.createElement('div');
          heading.className = 'blogger-dark-blog-picker-heading';
          heading.textContent = opt.text;
          blogPickerList.appendChild(heading);
          return;
        }
        var host = hostForOption(opt, map);
        var item = document.createElement('div');
        item.className = 'blogger-dark-blog-picker-option' +
          (opt.selected ? ' blogger-dark-blog-picker-selected' : '');
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', opt.selected ? 'true' : 'false');
        item.dataset.searchText = opt.text + ' ' + host;
        var entryForIcon = map[opt.value] || map['name:' + opt.text] || {};
        item.appendChild(makeBlogIcon(opt.text, host, entryForIcon.iconUrl || ''));
        var textWrap = document.createElement('div');
        textWrap.className = 'blogger-dark-blog-picker-text';
        var nameEl = document.createElement('div');
        nameEl.className = 'blogger-dark-blog-picker-blog-name';
        nameEl.textContent = opt.text;
        textWrap.appendChild(nameEl);
        if (host) {
          var hostEl = document.createElement('div');
          hostEl.className = 'blogger-dark-blog-picker-host';
          hostEl.textContent = host;
          textWrap.appendChild(hostEl);
        }
        item.appendChild(textWrap);
        if (opt.alert) {
          var alertBadge = document.createElement('span');
          alertBadge.className = 'blogger-plus-blog-alert';
          alertBadge.textContent = opt.alert;
          alertBadge.setAttribute('aria-label', 'Alert on this blog');
          alertBadge.title = 'Alert on this blog';
          item.appendChild(alertBadge);
        }
        if (opt.selected) {
          var check = document.createElement('span');
          check.className = 'blogger-dark-blog-picker-check';
          check.textContent = '\u2713';
          check.setAttribute('aria-label', 'Current blog');
          item.appendChild(check);
        }
        item.addEventListener('click', function () {
          pickBlog(sel, opt);
        });
        blogPickerList.appendChild(item);
      })(options[i]);
    }

    var empty = document.createElement('div');
    empty.id = 'blogger-dark-blog-picker-empty';
    empty.textContent = 'No blogs match that search.';
    blogPickerList.appendChild(empty);
    blogPickerPanel.appendChild(blogPickerList);
    document.body.appendChild(blogPickerPanel);

    if (!blogPickerListenersAdded) {
      document.addEventListener('click', blogPickerOutsideClick, true);
      document.addEventListener('keydown', blogPickerKeyDown);
      blogPickerListenersAdded = true;
    }
    if (blogPickerQuery) filterBlogPicker(blogPickerQuery);
    if (wasOpen) openBlogPicker();
  }

  function scheduleFix() {
    // Throttle, do not debounce. The old version reset this timer
    // on every Blogger page change, and Blogger changes the page
    // constantly, so the blog list build could be starved forever
    // while the toggle, which runs immediately, worked fine.
    if (fixTimer) return;
    fixTimer = setTimeout(function () {
      fixTimer = null;
      fixDarkText(document);
      fixHeader();
      fixDialogBackgrounds();
      buildBlogPicker();
      injectIframes();
    }, 400);
  }

  function fixHeader() {
    // Duplicate Blogger logo glitch at top left: keep the first
    // logo image in the header area, hide later duplicates that
    // overlap it. Drawer logo link duplicates the header logo.
    var logoImgs = document.querySelectorAll('a img');
    for (var li = 0; li < logoImgs.length; li++) {
      if (logoImgs[li].className === 'blogger-plus-logo') continue;
      var rect = logoImgs[li].getBoundingClientRect();
      if (rect.top > 80 || rect.left > 200) continue;
      var link = logoImgs[li].closest ? logoImgs[li].closest('a') : null;
      if (link) link.style.setProperty('display', 'none', 'important');
      else logoImgs[li].style.setProperty('display', 'none', 'important');
    }
    if (!isDark()) return;
    var menuBtn = document.querySelector('button[aria-label="Main menu"]');
    if (!menuBtn) return;
    var imgs = menuBtn.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].remove();
    }
    menuBtn.style.backgroundImage = 'none';
  }

  function injectIframes() {
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      try {
        var doc = frames[i].contentDocument;
        if (!doc || !doc.documentElement) continue;
        var old = doc.getElementById('blogger-dark-mode-iframe-style');
        if (!isDark()) {
          clearFixedText(doc);
          if (old) old.remove();
          doc.documentElement.classList.remove('blogger-dark');
          continue;
        }
        var isCompose = !!doc.querySelector('[aria-label="Post body"]');
        if (!old) {
          var head = doc.head || doc.documentElement;
          var s = doc.createElement('style');
          s.id = 'blogger-dark-mode-iframe-style';
          s.textContent = isCompose ? IFRAME_CSS : IFRAME_AGGRESSIVE_CSS;
          head.appendChild(s);
          doc.documentElement.classList.add('blogger-dark');
        }
        // Non-compose iframes get the same dark-text pass as the
        // main page. Compose is skipped: its post colours are the
        // post itself, not the admin.
        if (!isCompose) fixDarkText(doc);
      } catch (e) {
        // Cross-origin iframe, such as the Google apps panel. Skip it.
      }
    }
  }

  var blogsBtn = null;
  var blogPickerQuery = '';
  var currentBlogName = '';
  var currentBlogHost = '';

  function renderBlogsButton() {
    if (!blogsBtn) return;
    var label = currentBlogName || 'Blogs';
    var signature = label + '|' + currentBlogHost;
    if (blogsBtn.dataset.signature === signature) return;
    blogsBtn.dataset.signature = signature;
    blogsBtn.textContent = '';
    if (currentBlogName) {
      blogsBtn.appendChild(makeBlogIcon(currentBlogName, currentBlogHost));
    }
    var nameSpan = document.createElement('span');
    nameSpan.className = 'blogger-plus-blogs-name';
    nameSpan.textContent = location.pathname === '/dashboard/reading' ? 'Reading List' : label;
    blogsBtn.appendChild(nameSpan);
    var chevron = document.createElement('span');
    chevron.className = 'blogger-plus-blogs-chevron';
    chevron.textContent = '\u25BC';
    blogsBtn.appendChild(chevron);
    blogsBtn.setAttribute('aria-label',
      'Open blog list, current blog ' + (currentBlogName || 'unknown'));
  }

  // Generic element mover registry. Each entry moves a source
  // element relative to a target element. Future moves add one
  // entry here instead of new guessing code.
  var ELEMENT_MOVES = [
    {
      name: 'Public below Reading List',
      sourceText: 'Public',
      sourceSelector: 'span.L8lkGc',
      targetSelector: 'div.kurlme.DQGx6d[jsname="lOU1P"]',
      targetText: 'Reading List',
      position: 'after'
    }
  ];

  function describeElement(el) {
    if (!el) return 'none';
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    return el.tagName.toLowerCase() +
      (el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/).join('.') : '') +
      (el.getAttribute && el.getAttribute('jsname') ? '[jsname=' + el.getAttribute('jsname') + ']' : '') +
      (el.getAttribute && el.getAttribute('role') ? '[role=' + el.getAttribute('role') + ']' : '') +
      (text ? ' "' + text + '"' : '');
  }

  function ancestryOf(el) {
    var chain = [];
    var node = el;
    while (node && node !== document.body && chain.length < 10) {
      chain.push(describeElement(node));
      node = node.parentElement;
    }
    return chain;
  }

  function treeLines(el, depth, maxDepth) {
    var out = [];
    if (!el || depth > maxDepth) return out;
    var indent = '';
    for (var i = 0; i < depth; i++) indent += '  ';
    var r = el.getBoundingClientRect ? el.getBoundingClientRect() : {left:0,top:0,width:0,height:0};
    out.push(indent + describeElement(el) + ' rect left=' + Math.round(r.left) + ' top=' + Math.round(r.top) + ' w=' + Math.round(r.width) + ' h=' + Math.round(r.height));
    var kids = el.children || [];
    for (var k = 0; k < kids.length && k < 30; k++) {
      out = out.concat(treeLines(kids[k], depth + 1, maxDepth));
    }
    return out;
  }

  function dumpDrawerStructure() {
    var lines = [];
    lines.push('Blogger Plus drawer structure ' + window.location.pathname);
    var publicLabel = null;
    var labels = document.querySelectorAll('span.L8lkGc');
    for (var i = 0; i < labels.length; i++) {
      if ((labels[i].textContent || '').trim() === 'Public') publicLabel = labels[i];
    }
    var readingLabel = findNavLabel('Posts');
    lines.push('Public ancestry:');
    ancestryOf(publicLabel).forEach(function (line, index) {
      lines.push('  ' + index + ' ' + line);
    });
    var notices = findNoticesSection();
    var blogControl = findBlogControl();
    if (blogControl) {
      var allOpts = getBlogOptions(blogControl);
      for (var ao = 0; ao < allOpts.length; ao++) {
        if (allOpts[ao].alert || /App Awards/i.test(allOpts[ao].text)) {
          var el = allOpts[ao].element;
          lines.push('Alert option: ' + allOpts[ao].text +
            ' alert=' + (allOpts[ao].alert || 'none') +
            ' raw=' + JSON.stringify(el ? (el.textContent || '') : '') +
            ' label=' + JSON.stringify(el && el.getAttribute ? (el.getAttribute('label') || '') : '') +
            ' html=' + JSON.stringify(el ? (el.innerHTML || '').slice(0, 300) : ''));
        }
      }
    }
    var menuBtnDump = document.querySelector('button[aria-label="Main menu"]');
    lines.push('Hamburger: ' + (menuBtnDump
      ? 'expanded=' + menuBtnDump.getAttribute('aria-expanded') +
        ' pressed=' + menuBtnDump.getAttribute('aria-pressed') +
        ' class=' + menuBtnDump.className
      : 'none'));
    var allLabels = document.querySelectorAll('div.kurlme.DQGx6d[jsname="lOU1P"]');
    for (var dl = 0; dl < allLabels.length; dl++) {
      var lr = allLabels[dl].getBoundingClientRect();
      lines.push('Nav label: ' + (allLabels[dl].textContent || '').trim() +
        ' left=' + Math.round(lr.left) + ' width=' + Math.round(lr.width) +
        ' top=' + Math.round(lr.top));
    }
    var drawers = document.querySelectorAll('gm-raised-drawer, [aria-label="navigational drawer"]');
    for (var dd = 0; dd < drawers.length; dd++) {
      var dr = drawers[dd].getBoundingClientRect();
      lines.push('Drawer: ' + drawers[dd].tagName.toLowerCase() +
        ' left=' + Math.round(dr.left) + ' width=' + Math.round(dr.width) +
        ' class=' + drawers[dd].className);
    }
    lines.push('Blogs button condensed class: ' +
      (blogsBtn ? blogsBtn.classList.contains('blogger-plus-condensed') : 'no button'));
    var scanButtons = document.querySelectorAll('button, a, div, span');
    for (var sb = 0; sb < scanButtons.length; sb++) {
      var sbText = (scanButtons[sb].textContent || '').replace(/\s+/g, ' ').trim();
      if ((sbText.indexOf('NEW POST') !== -1 && sbText.length < 30) ||
          /new post/i.test(scanButtons[sb].getAttribute && scanButtons[sb].getAttribute('aria-label') || '')) {
        var sbRect = scanButtons[sb].getBoundingClientRect();
        lines.push('New Post scan: ' + describeElement(scanButtons[sb]) +
          ' top=' + Math.round(sbRect.top) + ' left=' + Math.round(sbRect.left) +
          ' height=' + Math.round(sbRect.height));
        ancestryOf(scanButtons[sb]).forEach(function (line, index) {
          lines.push('  NP ' + index + ' ' + line);
        });
      }
    }
    var footerScan = document.querySelectorAll('a');
    for (var fs = 0; fs < footerScan.length; fs++) {
      var fsText = (footerScan[fs].textContent || '').replace(/\s+/g, ' ').trim();
      if (fsText === 'Terms of Service' && footerScan[fs].getBoundingClientRect().left >= 0) {
        var fsParent = footerScan[fs].parentElement;
        lines.push('Footer scan parent: ' + describeElement(fsParent) +
          ' html=' + JSON.stringify(fsParent ? fsParent.innerHTML.slice(0, 500) : ''));
      }
    }
    lines.push('Notices ancestry:');
    ancestryOf(notices ? notices.section : null).forEach(function (line, index) {
      lines.push('  ' + index + ' ' + line);
    });
    lines.push('Reading List ancestry:');
    ancestryOf(readingLabel).forEach(function (line, index) {
      lines.push('  ' + index + ' ' + line);
    });
    var moved = document.querySelector('.blogger-plus-public-menuitem');
    function metrics(label, el) {
      if (!el) { lines.push(label + ': none'); return; }
      var rect = el.getBoundingClientRect();
      var cs = window.getComputedStyle(el);
      lines.push(label + ': height=' + Math.round(rect.height) +
        ' top=' + Math.round(rect.top) + ' left=' + Math.round(rect.left) +
        ' display=' + cs.display + ' visibility=' + cs.visibility +
        ' opacity=' + cs.opacity + ' color=' + cs.color +
        ' font-size=' + cs.fontSize + ' overflow=' + cs.overflow);
    }
    metrics('Reading List row metrics',
      readingLabel ? readingLabel.closest('span[role="menuitem"]') : null);
    metrics('Public row metrics',
      document.querySelector('.blogger-plus-public-menuitem'));
    metrics('Public label metrics',
      document.querySelector('.blogger-plus-public-menuitem span.L8lkGc'));
    lines.push('Moved Public row ancestry:');
    ancestryOf(moved).forEach(function (line, index) {
      lines.push('  ' + index + ' ' + line);
    });
    if (readingLabel) {
      var root = readingLabel;
      for (var up = 0; up < 5 && root.parentElement; up++) root = root.parentElement;
      lines.push('Drawer tree from ' + describeElement(root) + ':');
      (function walk(node, depth) {
        if (depth > 6 || lines.length > 220) return;
        lines.push(new Array(depth + 1).join('  ') + describeElement(node) +
          ' children=' + node.children.length +
          ' display=' + window.getComputedStyle(node).display +
          ' order=' + window.getComputedStyle(node).order);
        for (var c = 0; c < node.children.length; c++) walk(node.children[c], depth + 1);
      })(root, 0);
    }
    lines.push('Page design:');
    lines.push('Viewport: ' + window.innerWidth + 'x' + window.innerHeight + ' scrollY=' + window.scrollY);
    lines.push('Body: ' + describeElement(document.body));
    var header = document.querySelector('header');
    if (header) {
      lines.push('Header tree:');
      lines.push(treeLines(header, 0, 5).join('\n'));
    }
    lines.push('Visible controls:');
    var controls = deepQueryAll('button, a, input, select, [role="button"], [role="combobox"], [role="menuitem"]');
    var shown = 0;
    for (var ci = 0; ci < controls.length && shown < 120; ci++) {
      var cr = controls[ci].getBoundingClientRect();
      if (cr.width === 0 || cr.height === 0) continue;
      if (cr.bottom < 0 || cr.top > window.innerHeight) continue;
      var cs = window.getComputedStyle(controls[ci]);
      lines.push('  ' + describeElement(controls[ci]) + ' rect left=' + Math.round(cr.left) + ' top=' + Math.round(cr.top) + ' w=' + Math.round(cr.width) + ' h=' + Math.round(cr.height) + ' display=' + cs.display + ' position=' + cs.position + ' font=' + cs.fontSize + ' color=' + cs.color + ' bg=' + cs.backgroundColor);
      shown++;
    }
    lines.push('Drawer rows:');
    var rows = deepQueryAll('span[role="menuitem"]');
    for (var ri = 0; ri < rows.length; ri++) {
      var rr = rows[ri].getBoundingClientRect();
      if (rr.width === 0) continue;
      lines.push('  ' + describeElement(rows[ri]) + ' rect left=' + Math.round(rr.left) + ' top=' + Math.round(rr.top) + ' w=' + Math.round(rr.width) + ' h=' + Math.round(rr.height));
    }
    if (location.pathname.indexOf('/layout/') !== -1) {
      lines.push('Layout editor examination:');
      lines.push('Path: ' + location.pathname);
      var mains = deepQueryAll('.MCcOAc > *');
      for (var mi = 0; mi < mains.length; mi++) {
        var mr = mains[mi].getBoundingClientRect();
        var ms = window.getComputedStyle(mains[mi]);
        lines.push('  Main child: ' + describeElement(mains[mi]) + ' rect left=' + Math.round(mr.left) + ' top=' + Math.round(mr.top) + ' w=' + Math.round(mr.width) + ' h=' + Math.round(mr.height) + ' bg=' + ms.backgroundColor + ' color=' + ms.color + ' border=' + ms.borderTopWidth + '/' + ms.borderBottomWidth);
        lines.push(treeLines(mains[mi], 1, 4).join('\n'));
      }
      var gadgets = deepQueryAll('[class*="gadget"], [class*="layout"], [class*="widget"], iframe');
      lines.push('Layout candidates: ' + gadgets.length);
      for (var gi = 0; gi < gadgets.length && gi < 80; gi++) {
        var gr = gadgets[gi].getBoundingClientRect();
        if (gr.width === 0 && gr.height === 0) continue;
        var gs = window.getComputedStyle(gadgets[gi]);
        lines.push('  ' + describeElement(gadgets[gi]) + ' rect left=' + Math.round(gr.left) + ' top=' + Math.round(gr.top) + ' w=' + Math.round(gr.width) + ' h=' + Math.round(gr.height) + ' bg=' + gs.backgroundColor + ' color=' + gs.color);
      }
    }
    if (location.pathname.indexOf('/layout/') !== -1) {
      var allEls = document.querySelectorAll('div, span, p');
      for (var ai = 0; ai < allEls.length; ai++) {
        var atx = (allEls[ai].textContent || '').trim();
        if (atx.indexOf('Add, remove and edit gadgets') === 0 && allEls[ai].getBoundingClientRect().height < 100 && allEls[ai].getBoundingClientRect().height > 0) {
          allEls[ai].style.setProperty('display', 'none', 'important');
        }
      }
      var btnNames = ['E8Lflb', 'gNLype', 'Ob2vef'];
      for (var bi = 0; bi < btnNames.length; bi++) {
        var btn = document.querySelector('div[jsname="' + btnNames[bi] + '"]');
        if (btn) {
          btn.style.setProperty('position', 'fixed', 'important');
          btn.style.setProperty('top', '8px', 'important');
          btn.style.setProperty('left', (288 + bi * 48) + 'px', 'important'); btn.style.setProperty('right', 'auto', 'important');
          btn.style.setProperty('z-index', '2147483000', 'important');
          btn.style.setProperty('color', document.documentElement.classList.contains('blogger-dark') ? '#e8e8e8' : '#444444', 'important');
        }
      }
      var lf0 = document.querySelector('iframe.Y5Fgvd');
      if (lf0) {
        lf0.style.setProperty('position', 'fixed', 'important');
        lf0.style.setProperty('left', '280px', 'important');
        lf0.style.setProperty('top', '64px', 'important');
        lf0.style.setProperty('width', 'calc(100vw - 280px)', 'important');
        lf0.style.setProperty('height', 'calc(100dvh - 64px)', 'important');
        lf0.style.setProperty('z-index', '1', 'important');
      }
    }
    var lf = document.querySelector('iframe.Y5Fgvd');
    if (lf) {
      lines.push('Layout iframe src: ' + (lf.getAttribute('src') || 'none'));
      try {
        var ld = lf.contentDocument;
        lines.push('Layout iframe access: ' + (ld ? 'same-origin' : 'blocked'));
        if (ld && ld.body) {
          lines.push('Layout iframe body: ' + ld.body.className + ' text=' + (ld.body.textContent || '').replace(/\s+/g, ' ').slice(0, 200));
          var inners = ld.querySelectorAll('div, a, span');
          var ishown = 0;
          for (var ii = 0; ii < inners.length && ishown < 60; ii++) {
            var ir = inners[ii].getBoundingClientRect();
            if (ir.width === 0 || ir.height === 0) continue;
            var istyle = lf.contentWindow.getComputedStyle(inners[ii]);
            lines.push('  Inner: ' + inners[ii].tagName.toLowerCase() + '.' + String(inners[ii].className || '').split(' ').join('.') + ' rect left=' + Math.round(ir.left) + ' top=' + Math.round(ir.top) + ' w=' + Math.round(ir.width) + ' h=' + Math.round(ir.height) + ' bg=' + istyle.backgroundColor + ' color=' + istyle.color + ' text="' + (inners[ii].textContent || '').replace(/\s+/g, ' ').slice(0, 60) + '"');
            ishown++;
          }
        }
      } catch (e) { lines.push('Layout iframe access: error ' + e.message); }
    }
    if (location.pathname.indexOf('/themes/') !== -1) {
      lines.push('Theme examination:');
      var themeEls = document.querySelectorAll('div, span, button, a');
      var themeShown = 0;
      for (var ti = 0; ti < themeEls.length && themeShown < 80; ti++) {
        var ttx = (themeEls[ti].textContent || '').replace(/\s+/g, ' ').trim();
        if (ttx !== 'Custom' && ttx !== 'My Theme' && ttx.indexOf('CUSTOMIZE') !== 0 && ttx.indexOf('custom (Modified)') !== 0) continue;
        var tr = themeEls[ti].getBoundingClientRect();
        var ts = window.getComputedStyle(themeEls[ti]);
        lines.push('  ' + describeElement(themeEls[ti]) + ' rect left=' + Math.round(tr.left) + ' top=' + Math.round(tr.top) + ' w=' + Math.round(tr.width) + ' h=' + Math.round(tr.height) + ' bg=' + ts.backgroundColor + ' color=' + ts.color + ' border=' + ts.borderTopWidth + ' text="' + ttx.slice(0, 60) + '"');
        ancestryOf(themeEls[ti]).forEach(function (line) { lines.push('    ' + line); });
        themeShown++;
      }
    }
    lines.push('Topbar and sidebar structure:');
    var structEls = document.querySelectorAll('header *, gm-raised-drawer *, #blogger-plus-manage-sidebar *, #blogger-dark-toggle, #blogger-plus-header-logo');
    var structShown = 0;
    for (var sti = 0; sti < structEls.length && structShown < 260; sti++) {
      var str = structEls[sti].getBoundingClientRect();
      if (str.width === 0 || str.height === 0) continue;
      if (!(str.top < 80 || (str.left >= 0 && str.left < 300 && str.top < 760))) continue;
      var sts = window.getComputedStyle(structEls[sti]);
      lines.push('  ' + describeElement(structEls[sti]) + ' rect left=' + Math.round(str.left) + ' top=' + Math.round(str.top) + ' w=' + Math.round(str.width) + ' h=' + Math.round(str.height) + ' display=' + sts.display + ' position=' + sts.position + ' font=' + sts.fontFamily + ' ' + sts.fontSize + ' weight=' + sts.fontWeight + ' color=' + sts.color + ' bg=' + sts.backgroundColor + ' padding=' + sts.padding + ' margin=' + sts.margin + ' text="' + (structEls[sti].children.length === 0 ? (structEls[sti].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50) : '') + '"');
      structShown++;
    }
    lines.push('Sidebar icons:');
    var sideEls = document.querySelectorAll('div, span, i, svg, path, a');
    var sideShown = 0;
    for (var sii = 0; sii < sideEls.length && sideShown < 120; sii++) {
      var sir = sideEls[sii].getBoundingClientRect();
      if (sir.left < 0 || sir.left > 60 || sir.top < 60 || sir.top > 720 || sir.width === 0 || sir.width > 48 || sir.height === 0 || sir.height > 48) continue;
      var sis = window.getComputedStyle(sideEls[sii]);
      lines.push('  ' + describeElement(sideEls[sii]) + ' rect left=' + Math.round(sir.left) + ' top=' + Math.round(sir.top) + ' w=' + Math.round(sir.width) + ' h=' + Math.round(sir.height) + ' font=' + sis.fontFamily + ' ' + sis.fontSize + ' color=' + sis.color + ' text="' + (sideEls[sii].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) + '"' + (sideEls[sii].getAttribute && sideEls[sii].getAttribute('d') ? ' d="' + sideEls[sii].getAttribute('d').slice(0, 120) + '"' : ''));
      sideShown++;
    }
    lines.push('Popup audit:');
    document.querySelectorAll('body > div, [role="dialog"], [role="menu"], [role="listbox"]').forEach(function (el) { var r = el.getBoundingClientRect(); if (!r.width || !r.height) return; var s = window.getComputedStyle(el); lines.push('  ' + describeElement(el) + ' rect ' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' bg=' + s.backgroundColor + ' pos=' + s.position + ' z=' + s.zIndex + ' text="' + (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) + '"'); });
    lines.push('Header examination:');
    var headerEls = document.querySelectorAll('header *, [role="banner"] *');
    var headerShown = 0;
    for (var hi = 0; hi < headerEls.length && headerShown < 60; hi++) {
      var hr2 = headerEls[hi].getBoundingClientRect();
      if (hr2.width === 0 || hr2.height === 0 || hr2.top >= 80) continue;
      var hs2 = window.getComputedStyle(headerEls[hi]);
      lines.push('  ' + describeElement(headerEls[hi]) + ' rect left=' + Math.round(hr2.left) + ' top=' + Math.round(hr2.top) + ' w=' + Math.round(hr2.width) + ' h=' + Math.round(hr2.height) + ' display=' + hs2.display + ' visibility=' + hs2.visibility + ' opacity=' + hs2.opacity + ' color=' + hs2.color);
      headerShown++;
    }
    lines.push('Flash analysis:');
    var np = document.querySelectorAll('div[jsname="UOx8F"][role="button"]');
    for (var npi = 0; npi < np.length; npi++) {
      var nr = np[npi].getBoundingClientRect();
      var ns = window.getComputedStyle(np[npi]);
      lines.push('  NewPost rect left=' + Math.round(nr.left) + ' top=' + Math.round(nr.top) + ' w=' + Math.round(nr.width) + ' paddingLeft=' + ns.paddingLeft + ' marginLeft=' + ns.marginLeft + ' color=' + ns.color + ' transition=' + ns.transition);
      var kids = np[npi].querySelectorAll('*');
      for (var ki = 0; ki < kids.length && ki < 10; ki++) {
        var kr = kids[ki].getBoundingClientRect();
        lines.push('    kid ' + describeElement(kids[ki]) + ' rect left=' + Math.round(kr.left) + ' w=' + Math.round(kr.width));
      }
    }
    var navs = document.querySelectorAll('div.kurlme.DQGx6d');
    for (var nvi = 0; nvi < navs.length && nvi < 20; nvi++) {
      var vr = navs[nvi].getBoundingClientRect();
      if (vr.width === 0) continue;
      var vs = window.getComputedStyle(navs[nvi]);
      lines.push('  Nav ' + navs[nvi].textContent.trim() + ' left=' + Math.round(vr.left) + ' color=' + vs.color + ' transition=' + vs.transition);
    }
    return lines.join('\n');
  }

  function copyDrawerStructure() {
    var text = dumpDrawerStructure();
    function show() {
      var bar = document.getElementById('blogger-plus-diagnostic');
      if (!bar) {
        bar = document.createElement('textarea');
        bar.id = 'blogger-plus-diagnostic';
        bar.style.cssText = 'position:fixed;left:16px;bottom:72px;z-index:2147483647;' +
          'width:min(640px,92vw);height:320px;background:#202124;color:#ffffff;' +
          'padding:10px;border-radius:8px;font:12px monospace;';
        document.body.appendChild(bar);
      }
      bar.value = text;
      bar.focus();
      bar.select();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(show, show);
    } else {
      show();
    }
  }

  var bellBtn = null;
  var noticesPanel = null;
  var noticesSignature = '';

  function findNoticesSection() {
    var all = document.querySelectorAll('div, section, span, h1, h2, h3');
    var label = null;
    var count = 0;
    for (var i = 0; i < all.length; i++) {
      var text = (all[i].textContent || '').replace(/\s+/g, ' ').trim();
      var match = text.match(/^Notices \((\d+)\)$/);
      if (match && all[i].children.length <= 3) {
        label = all[i];
        count = parseInt(match[1], 10);
        break;
      }
    }
    if (!label) return null;
    // Walk up to the section container that also holds the
    // notification banner text, without swallowing the posts list.
    var section = label;
    var node = label.parentElement;
    for (var depth = 0; node && depth < 6; depth++) {
      var nodeText = (node.textContent || '');
      if (nodeText.length > 120 && nodeText.indexOf('Notices') !== -1 &&
          node.querySelectorAll('a').length <= 6) {
        section = node;
      }
      if (nodeText.length > 2500) break;
      node = node.parentElement;
    }
    return { label: label, section: section, count: count };
  }

  function ensureNotificationsBell() {
    if (!document.body) return;
    var found = findNoticesSection();
    if (!bellBtn || !bellBtn.isConnected) {
      bellBtn = document.createElement('button');
      bellBtn.id = 'blogger-plus-bell-btn';
      bellBtn.type = 'button';
      bellBtn.setAttribute('aria-label', 'Open notifications');
      bellBtn.title = 'Notifications';
      bellBtn.innerHTML =
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>' +
        '<span id="blogger-plus-bell-badge" style="display:none"></span>';
      bellBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        ensureNotificationsBell();
        if (!noticesPanel) return;
        noticesPanel.style.display =
          noticesPanel.style.display === 'block' ? 'none' : 'block';
      });
      document.body.appendChild(bellBtn);
    }
    var badge = bellBtn.querySelector('#blogger-plus-bell-badge');
    if (!found) {
      if (badge) badge.style.setProperty('display', 'none', 'important');
      bellBtn.setAttribute('aria-label', 'Open notifications, no notices');
      return;
    }
    if (badge) {
      badge.textContent = found.count > 0 ? String(found.count) : '';
      badge.style.setProperty('display', found.count > 0 ? 'flex' : 'none', 'important');
    }
    bellBtn.setAttribute('aria-label',
      'Open notifications, ' + found.count + ' notices');
    var signature = found.count + '|' +
      (found.section.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (signature !== noticesSignature || !noticesPanel || !noticesPanel.isConnected) {
      noticesSignature = signature;
      if (noticesPanel) noticesPanel.remove();
      noticesPanel = document.createElement('div');
      noticesPanel.id = 'blogger-plus-notices-panel';
      noticesPanel.setAttribute('role', 'dialog');
      noticesPanel.setAttribute('aria-label', 'Notifications');
      var header = document.createElement('div');
      header.id = 'blogger-plus-notices-header';
      var title = document.createElement('span');
      title.textContent = 'Notifications';
      header.appendChild(title);
      var closeBtn = document.createElement('button');
      closeBtn.id = 'blogger-plus-notices-close';
      closeBtn.type = 'button';
      closeBtn.textContent = 'Close notifications';
      closeBtn.addEventListener('click', function () {
        noticesPanel.style.display = 'none';
      });
      header.appendChild(closeBtn);
      noticesPanel.appendChild(header);
      var body = document.createElement('div');
      body.id = 'blogger-plus-notices-body';
      var clone = found.section.cloneNode(true);
      clone.removeAttribute('id');
      body.appendChild(clone);
      noticesPanel.appendChild(body);
      document.body.appendChild(noticesPanel);
    }
    // Hide the original Notices section in the page.
    if (found.section && !found.section.closest('#blogger-plus-notices-panel')) {
      found.section.style.setProperty('display', 'none', 'important');
    }
  }

  function findNavLabel(text) {
    var labels = document.querySelectorAll('div.kurlme.DQGx6d[jsname="lOU1P"]');
    var best = null;
    var bestLeft = -Infinity;
    for (var i = 0; i < labels.length; i++) {
      if ((labels[i].textContent || '').trim() !== text) continue;
      var rect = labels[i].getBoundingClientRect();
      if (rect.width > 0 && rect.left > bestLeft) {
        bestLeft = rect.left;
        best = labels[i];
      }
    }
    return best;
  }

  function movePublicMenuBelowReadingList() {
    var readingLabel = findNavLabel('Posts');
    if (!readingLabel) return;
    var readingRow = readingLabel.closest
      ? readingLabel.closest('span[role="menuitem"]') : null;
    if (!readingRow || !readingRow.parentElement) return;
    var menu = readingRow.parentElement;

    var existing = document.querySelector('.blogger-plus-public-menuitem');
    if (existing && existing.getBoundingClientRect().left < 0) {
      existing.remove();
      existing = null;
    }
    if (existing) {
      var origLabels = document.querySelectorAll('span.L8lkGc');
      for (var ol = 0; ol < origLabels.length; ol++) {
        if (origLabels[ol].closest('.blogger-plus-public-menuitem')) continue;
        var origAnchor = origLabels[ol].closest('a.PZtmhf.w42vwd, a');
        if (origAnchor) {
          origAnchor.style.setProperty('display', 'none', 'important');
          if (origAnchor.parentElement) {
            origAnchor.parentElement.style.setProperty('display', 'none', 'important');
          }
        }
      }
      if (existing.parentElement === menu &&
          existing.previousElementSibling === readingRow) return;
      menu.insertBefore(existing, readingRow.nextSibling);
      return;
    }

    // Collect Public spans from the original anchor, or reuse
    // spans already moved into our earlier row.
    var publicLabel = null;
    var labels = document.querySelectorAll('span.L8lkGc');
    for (var i = 0; i < labels.length; i++) {
      if ((labels[i].textContent || '').trim() === 'Public') {
        publicLabel = labels[i];
        break;
      }
    }
    var spans = [];
    if (publicLabel) {
      var parent = publicLabel.parentElement;
      if (parent && !parent.closest('.blogger-plus-public-menuitem')) {
        var siblings = parent.querySelectorAll('span.DPvwYc, span.L8lkGc');
        for (var s = 0; s < siblings.length; s++) {
          spans.push(siblings[s].cloneNode(true));
        }
        if (spans.length) {
          window.__bloggerPlusPublicSpans = spans.map(function (span) {
            return span.cloneNode(true);
          });
        }
      }
    }
    if (!spans.length && window.__bloggerPlusPublicSpans) {
      spans = window.__bloggerPlusPublicSpans.map(function (span) {
        return span.cloneNode(true);
      });
    }
    if (!spans.length) {
      // Last resort, rebuild the three spans from known classes.
      var globe = document.createElement('span');
      globe.className = 'DPvwYc f2Fyed';
      globe.setAttribute('aria-hidden', 'true');
      globe.textContent = '\ue894';
      var label = document.createElement('span');
      label.className = 'L8lkGc';
      label.textContent = 'Public';
      var chevron = document.createElement('span');
      chevron.className = 'DPvwYc sm8sCf D0Z7Pe';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.textContent = '\ue5cc';
      spans = [globe, label, chevron];
    }
    var originalAnchor = publicLabel && publicLabel.closest
      ? publicLabel.closest('a.PZtmhf.w42vwd, a') : null;
    var originalWrap = originalAnchor && originalAnchor.parentElement
      ? originalAnchor.parentElement : null;

    // Clone the Reading List menuitem structure so Public looks
    // and behaves like a native nav row.
    var item = document.createElement('span');
    item.className = readingRow.className + ' blogger-plus-public-menuitem';
    item.setAttribute('role', 'menuitem');
    var ripple = document.createElement('div');
    ripple.className = 'Cgh4Db MbhUzd';
    ripple.setAttribute('jsname', 'ksKsZd');
    item.appendChild(ripple);
    var inner = document.createElement('div');
    inner.className = 'clmEye';
    inner.setAttribute('jsname', 'zhTGFf');
    var blogIdMatch = window.location.pathname.match(/\/(\d{5,})(?:\/|$)/);
    var link = document.createElement('a');
    link.className = 'Un8wMb zRRGMc blogger-plus-public-row';
    link.setAttribute('jsname', 'rz2fud');
    link.href = blogIdMatch
      ? './blog/settings/' + blogIdMatch[1] + '?openSetting=readerAccess'
      : '#';
    link.setAttribute('aria-label', 'Public, reader access settings');
    var rowInner = document.createElement('div');
    rowInner.className = 'WsnWZd';
    for (var m = 0; m < spans.length; m++) rowInner.appendChild(spans[m]);
    link.appendChild(rowInner);
    inner.appendChild(link);
    item.appendChild(inner);
    menu.insertBefore(item, readingRow.nextSibling);

    // Remove the earlier misplaced row and hide the original
    // Public container at the top of the drawer.
    var oldRow = document.querySelector('a.blogger-plus-public-row:not(.Un8wMb)');
    if (oldRow && oldRow !== link) oldRow.remove();
    if (originalWrap && !originalWrap.contains(item)) {
      originalWrap.style.setProperty('display', 'none', 'important');
    }
    if (originalAnchor && !originalAnchor.contains(item)) {
      originalAnchor.style.setProperty('display', 'none', 'important');
    }
  }

  function hideNativeBlogName() {
    var presentation = document.querySelectorAll('div.e2CuFe.fWxnwc.eU809d[role="presentation"]');
    for (var p = 0; p < presentation.length; p++) {
      presentation[p].style.setProperty('display', 'none', 'important');
    }
    if (!currentBlogName) return;
    var els = document.querySelectorAll('div.hMNMsd');
    for (var i = 0; i < els.length; i++) {
      if (cleanBlogName(els[i].textContent || '') === currentBlogName) {
        els[i].style.setProperty('display', 'none', 'important');
      }
    }
  }

  function hideNativeBlogSwitcher(control) {
    var sel = control || findBlogControl();
    if (!sel) return;
    try {
      sel.style.setProperty('display', 'none', 'important');
      sel.style.setProperty('visibility', 'hidden', 'important');
      sel.style.setProperty('position', 'absolute', 'important');
      sel.style.setProperty('width', '1px', 'important');
      sel.style.setProperty('height', '1px', 'important');
      sel.style.setProperty('opacity', '0', 'important');
      sel.style.setProperty('pointer-events', 'none', 'important');
    } catch (e) {
      // Inline hiding failed. Native switcher stays visible.
    }
    // Hide the wrapper that still shows the current blog name as
    // plain text in the drawer. Only hide an ancestor whose whole
    // text is the blog name, so nav items are never touched.
    try {
      var node = sel.parentElement;
      for (var depth = 0; node && depth < 4; depth++) {
        var text = cleanBlogName(node.textContent || '');
        if (currentBlogName && text === currentBlogName &&
            !node.querySelector('button')) {
          node.style.setProperty('display', 'none', 'important');
          break;
        }
        node = node.parentElement;
      }
    } catch (e) {
      // Wrapper hiding failed. Native name stays visible.
    }
  }


  function findStatusControl() {
    var controls = deepQueryAll('select, [role="listbox"]');
    for (var i = 0; i < controls.length; i++) {
      var opts = getBlogOptions(controls[i]);
      var texts = opts.map(function (o) { return o.text; }).join(' ');
      if (texts.indexOf('Published') !== -1 && texts.indexOf('Draft') !== -1 &&
          texts.indexOf('New Blog') === -1) {
        return controls[i];
      }
    }
    return null;
  }

  function ensureStatusPicker() {
    if (!document.body) return;
    var control = findStatusControl();
    if (!control) return;
    var opts = getBlogOptions(control);
    var selected = null;
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].selected) selected = opts[i];
    }
    if (!selected && opts.length) selected = opts[0];
    var btn = document.getElementById('blogger-plus-status-btn');
    if (!btn || !btn.isConnected) {
      btn = document.createElement('button');
      btn.id = 'blogger-plus-status-btn';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Open status menu');
      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        var existing = document.getElementById('blogger-plus-status-panel');
        if (existing) { existing.remove(); return; }
        var ctrl = findStatusControl();
        if (!ctrl) return;
        var options = getBlogOptions(ctrl);
        var panel = document.createElement('div');
        panel.id = 'blogger-plus-status-panel';
        panel.setAttribute('role', 'menu');
        panel.setAttribute('aria-label', 'Choose a status for your posts and pages');
        var rect = btn.getBoundingClientRect();
        panel.style.left = rect.left + 'px';
        panel.style.top = (rect.bottom + 6) + 'px';
        options.forEach(function (opt) {
          var row = document.createElement('button');
          row.type = 'button';
          row.className = 'blogger-plus-status-option';
          row.textContent = (opt.selected ? '\u2713 ' : '') + opt.text;
          row.addEventListener('click', function () {
            pickBlog(ctrl, opt);
            panel.remove();
            window.setTimeout(ensureStatusPicker, 600);
          });
          panel.appendChild(row);
        });
        document.body.appendChild(panel);
      });
      if (control.parentElement) {
        control.parentElement.insertBefore(btn, control);
      } else {
        document.body.appendChild(btn);
      }
    }
    if (selected) btn.textContent = selected.text + ' \u25be';
    control.style.setProperty('display', 'none', 'important');
  }




  function ensureIconRail(condensed) {
    if (!document.body) return;
    var rail = document.getElementById('blogger-plus-icon-rail');
    if (!condensed) {
      if (rail) rail.style.setProperty('display', 'none', 'important');
      return;
    }
    if (!rail) {
      rail = document.createElement('nav');
      rail.id = 'blogger-plus-icon-rail';
      rail.setAttribute('aria-label', 'Blog sections');
      document.body.appendChild(rail);
    }
    var sections = ['Posts', 'Stats', 'Comments', 'Earnings', 'Pages',
      'Layout', 'Theme', 'Settings'];
    var signature = sections.join('|') + '|' + window.location.pathname;
    if (rail.dataset.signature !== signature) {
      rail.dataset.signature = signature;
      rail.textContent = '';
      var newPostBtn = document.createElement('a');
      newPostBtn.className = 'blogger-plus-rail-btn';
      var npId = window.location.pathname.match(/\/(\d{5,})(?:\/|$)/);
      newPostBtn.href = npId ? './blog/post/edit/' + npId[1] : '#';
      newPostBtn.setAttribute('aria-label', 'New Post');
      newPostBtn.textContent = '+';
      newPostBtn.style.setProperty('font-size', '28px', 'important');
      rail.appendChild(newPostBtn);
      sections.forEach(function (name) {
        var label = findNavLabel(name);
        var row = label && label.closest ? label.closest('span[role="menuitem"]') : null;
        var link = row ? row.querySelector('a[href]') : null;
        var icon = row ? row.querySelector('span.DPvwYc') : null;
        var btn = document.createElement('a');
        btn.className = 'blogger-plus-rail-btn';
        btn.href = link ? link.href : '#';
        btn.title = name;
        btn.setAttribute('aria-label', name);
        if (icon) btn.appendChild(icon.cloneNode(true));
        else btn.textContent = name.charAt(0);
        rail.appendChild(btn);
      });
      var publicBtn = document.createElement('a');
      publicBtn.className = 'blogger-plus-rail-btn';
      var blogIdMatch = window.location.pathname.match(/\/(\d{5,})(?:\/|$)/);
      publicBtn.href = blogIdMatch
        ? './blog/settings/' + blogIdMatch[1] + '?openSetting=readerAccess' : '#';
      publicBtn.title = 'Public';
      publicBtn.setAttribute('aria-label', 'Public');
      var publicIcon = document.querySelector(
        '.blogger-plus-public-menuitem span.DPvwYc');
      if (publicIcon) publicBtn.appendChild(publicIcon.cloneNode(true));
      else publicBtn.textContent = 'P';
      rail.appendChild(publicBtn);
    }
    rail.style.setProperty('display', 'flex', 'important');
  }


  document.addEventListener('click', function (event) {
    var r = event.target && event.target.getBoundingClientRect ? event.target.getBoundingClientRect() : null;
    var helpZone = r && r.top < 64 && r.left > window.innerWidth - 200 && r.left < window.innerWidth - 100;
    if (helpZone && !document.getElementById('blogger-plus-help-menu')) {
      setTimeout(ensureHelpMenuLinks, 0);
    }
  }, true);

  document.addEventListener('click', function (event) {
    if (!event.shiftKey) return;
    var btn = document.getElementById('blogger-plus-blogs-btn') || document.getElementById('blogger-plus-header-logo');
    if (btn && (event.target === btn || btn.contains(event.target))) {
      event.preventDefault();
      event.stopPropagation();
      copyDrawerStructure();
    }
  }, true);

  function ensureHelpMenuLinks() {
    var footerLinks = document.querySelectorAll('a.NUK5Wd');
    for (var i = 0; i < footerLinks.length; i++) {
      footerLinks[i].style.setProperty('display', 'none', 'important');
    }
    var panel = document.getElementById('blogger-plus-help-menu');
    if (panel) panel.remove();
    var candidates = document.querySelectorAll('div[role="button"]');
    for (var h = 0; h < candidates.length; h++) {
      var r = candidates[h].getBoundingClientRect();
      if (r.top < 64 && r.left > window.innerWidth - 200 && r.left < window.innerWidth - 100 && r.width >= 40) {
        candidates[h].style.setProperty('display', 'none', 'important');
      }
    }
  }

  function clearAlignmentNudges() {
    var els = document.querySelectorAll('div[jsname="UOx8F"], a.FKF6mc, header div.gb_od svg, span[role="menuitem"] a');
    for (var i = 0; i < els.length; i++) {
      els[i].style.removeProperty('transform');
      els[i].style.removeProperty('margin-left');
      els[i].style.removeProperty('padding-left');
      els[i].style.removeProperty('gap');
    }
  }

  function alignNormalMode() {
    var label = findNavLabel('Reading List');
    if (!label) return;
    var labelLeft = label.getBoundingClientRect().left;
    if (labelLeft < 0) return;
    var iconLeft = labelLeft - 26;
    function shift(el, targetLeft) {
      if (!el) return;
      el.style.removeProperty('transform');
      var r = el.getBoundingClientRect();
      if (r.width === 0) return;
      var dx = Math.round(targetLeft - r.left);
      if (dx !== 0) el.style.setProperty('transform', 'translateX(' + dx + 'px)', 'important');
    }
    var np = document.querySelectorAll('div[jsname="UOx8F"][role="button"]');
    for (var i = 0; i < np.length; i++) {
      var nr = np[i].getBoundingClientRect();
      if (nr.left < 0 || nr.width === 0) continue;
      var kids = np[i].children;
      if (kids.length >= 2) { shift(kids[0], iconLeft); shift(kids[1], labelLeft); }
      else if (kids.length === 1) { shift(kids[0], iconLeft); }
    }
    var links = document.querySelectorAll('a');
    for (var v = 0; v < links.length; v++) {
      if ((links[v].textContent || '').indexOf('View blog') === -1) continue;
      var vr = links[v].getBoundingClientRect();
      if (vr.left < -50 || vr.width === 0) continue;
      if (links[v].firstElementChild) shift(links[v].firstElementChild, iconLeft);
    }
    var burger = document.querySelector('header div.gb_od[role="button"] svg');
    if (burger) shift(burger, iconLeft);
  }

  function ensureToolsButton() {
    if (!document.body || document.getElementById('blogger-plus-tools-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'blogger-plus-tools-btn';
    btn.type = 'button';
    btn.textContent = '\u22ee';
    btn.title = 'Tools';
    btn.setAttribute('aria-label', 'Open tools menu');
    btn.addEventListener('click', function () {
      var toggle = document.getElementById('blogger-plus-toggle');
      if (toggle) toggle.click();
    });
    document.body.appendChild(btn);
  }

  function polishDrawer() {
    var headerButtons = document.querySelectorAll('header button, header [role="button"]');
    if (headerButtons.length) {
      headerButtons[0].style.setProperty('margin-left', '-24px', 'important');
    }
    var allLinks = document.querySelectorAll('a');
    for (var vl = 0; vl < allLinks.length; vl++) {
      var vlText = (allLinks[vl].textContent || '').replace(/\s+/g, ' ').trim();
      if (vlText.indexOf('View blog') !== -1 && vlText.length < 20 &&
          allLinks[vl].getBoundingClientRect().left >= 0) {
        allLinks[vl].style.setProperty('font-size', '15px', 'important');
      }
    }
    // New Post spacing: a little air below Blogs button, less
    // dead space below New Post.
    var buttons = document.querySelectorAll(
      'button, a, [aria-label="Create New Post"], [aria-label="New Post"], ' +
      'div[jsname="UOx8F"][role="button"]');
    for (var i = 0; i < buttons.length; i++) {
      var text = (buttons[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (((text.indexOf('NEW POST') !== -1 || text.indexOf('New Post') !== -1) && text.length < 20) ||
          /new post/i.test(buttons[i].getAttribute('aria-label') || '')) {
        var rect = buttons[i].getBoundingClientRect();
        if (rect.left < 0 || rect.width === 0) continue;
      }
    }
    // Terms, Privacy, Content Policy: three separate lines,
    // aligned with nav rows.
    var footerTexts = ['Terms of Service', 'Privacy', 'Content Policy'];
    var footerLinks = [];
    var links = document.querySelectorAll('a');
    for (var j = 0; j < links.length; j++) {
      var linkText = (links[j].textContent || '').replace(/\s+/g, ' ').trim();
      if (footerTexts.indexOf(linkText) !== -1) {
        var linkRect = links[j].getBoundingClientRect();
        if (linkRect.left >= 0 && linkRect.width > 0) footerLinks.push(links[j]);
      }
    }
    if (footerLinks.length) {
      var parent = footerLinks[0].parentElement;
      if (parent) {
        parent.style.setProperty('display', 'flex', 'important');
        parent.style.setProperty('flex-direction', 'column', 'important');
        parent.style.setProperty('align-items', 'flex-start', 'important');
        parent.style.setProperty('gap', '6px', 'important');
        parent.style.setProperty('font-size', '0', 'important');
        parent.style.setProperty('line-height', '1.4', 'important');
        for (var cn = parent.childNodes.length - 1; cn >= 0; cn--) {
          var childNode = parent.childNodes[cn];
          if (childNode.nodeType === 3 &&
              /^[\s\u00b7\u2022|\-]+$/.test(childNode.textContent || '')) {
            childNode.remove();
          }
        }
        parent.style.setProperty('padding-left', '34px', 'important');
        parent.style.setProperty('padding-bottom', '76px', 'important');
        parent.style.setProperty('margin-top', '24px', 'important');
      }
      footerLinks.forEach(function (link) {
        link.style.setProperty('display', 'block', 'important');
        link.style.setProperty('margin', '0', 'important');
        link.style.setProperty('font-size', '13px', 'important');
        link.style.setProperty('padding-left', '0', 'important');
        link.style.setProperty('padding-right', '0', 'important');
        link.style.setProperty('text-indent', '0', 'important');
      });
    }
  }

  function ensureHeaderLogo() {
    if (!document.body) return;
    if (document.getElementById('blogger-plus-header-logo')) return;
    var wrap = document.createElement('div');
    wrap.id = 'blogger-plus-header-logo';
    wrap.title = 'Reading List'; wrap.setAttribute('aria-label', 'Reading List'); wrap.style.cursor = 'pointer';
    wrap.addEventListener('click', function (event) { if (event.shiftKey) { copyDrawerStructure(); return; } var bid = ''; try { bid = localStorage.getItem('blogger-plus-last-blog-id') || ''; } catch (e) {} location.href = '/dashboard/reading'; });
    var img = document.createElement('img');
    img.className = 'blogger-plus-logo';
    img.src = 'https://draft.blogger.com/favicon.ico';
    img.alt = '';
    wrap.appendChild(img);
    var plus = document.createElement('span');
    plus.className = 'blogger-plus-plus';
    plus.textContent = '+';
    wrap.appendChild(plus);
    document.body.appendChild(wrap);
  }

  function ensureBlogsButton() {
    if (!document.body) return;
    if (blogsBtn && blogsBtn.isConnected) return;
    blogsBtn = document.createElement('button');
    blogsBtn.id = 'blogger-plus-blogs-btn';
    blogsBtn.type = 'button';
    blogsBtn.textContent = 'Blogs';
    blogsBtn.setAttribute('aria-label', 'Open blog list');
    blogsBtn.title = 'Open blog list, Blogger Plus 1.9.261';
    blogsBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (event.shiftKey) {
        copyDrawerStructure();
        return;
      }
      buildBlogPicker();
      if (blogPickerPanel && blogPickerPanel.isConnected) {
        if (blogPickerPanel.style.display !== 'none' &&
            blogPickerPanel.style.display !== '') {
          closeBlogPicker();
        } else {
          openBlogPicker();
        }
      } else {
        var bar = document.getElementById('blogger-plus-diagnostic');
        if (!bar) {
          bar = document.createElement('div');
          bar.id = 'blogger-plus-diagnostic';
          bar.style.cssText = 'position:fixed;left:16px;bottom:72px;z-index:2147483647;' +
            'background:#202124;color:#ffffff;padding:10px 14px;border-radius:8px;' +
            'font:14px Roboto,Arial,sans-serif;max-width:460px;cursor:pointer;';
          bar.title = 'Click to close';
          bar.addEventListener('click', function () { bar.remove(); });
          document.body.appendChild(bar);
        }
        bar.textContent = 'Blogger Plus 1.9.261: blog list not built. ' +
          (lastPickerDiagnostic || 'no diagnostic') +
          '. Screenshot this bar.';
      }
    });
    document.body.appendChild(blogsBtn);
    renderBlogsButton();
  }

  function apply() {
    ensureStyle();
    var dark = isDark();
    root.classList.toggle('blogger-dark', dark);
    try {
      root.style.colorScheme = dark ? 'dark' : 'light';
    } catch (e) {
      // Ignore: colour scheme is cosmetic only.
    }
    ensureToggle();
    var lf = document.querySelector('iframe.Y5Fgvd');
    if (lf) {
      try {
        var ld = lf.contentDocument;
        if (ld && ld.head) {
          var ls = ld.getElementById('blogger-plus-layout-dark');
          var dark = document.documentElement.classList.contains('blogger-dark');
          if (dark && !ls) {
            ls = ld.createElement('style');
            ls.id = 'blogger-plus-layout-dark';
            ls.textContent = 'body{background:#1e1e1e!important;color:#e8e8e8!important}' +
              '.section{border-color:#4a4a4a!important}' +
              '.draggable-widget{background:#2a2a2a!important;border:1px solid #4a4a4a!important}' +
              '.widget-wrap1{background:linear-gradient(to right,#5a5a5a 12px,transparent 12px)!important}' +
              '.add_widget{border:1px dashed #6a6a6a!important}' +
              '.add-icon{filter:invert(1)!important}' +
              'a{color:#8ab4f8!important}';
            ld.head.appendChild(ls);
          } else if (!dark && ls) { ls.remove(); }
        }
      } catch (e) {}
    }
    ensureBlogsButton();
    ensureHeaderLogo();
    ensureStatusPicker();
    updateButton();
    // The big blog list works in light and dark both, v1.8. The
    // dark-only fixes guard themselves with isDark().
    fixHeader();
    fixDialogBackgrounds();
    buildBlogPicker();
    if (!dark) { clearFixedText(document); clearDialogBackgrounds(); }
    injectIframes();
    scheduleFix();
  }

  apply();

  // Blogger is a single-page app: pages change without a reload, and
  // the editor iframe is added after navigation. Re-apply on DOM
  // changes, and re-add the toggle if Blogger removes it. This runs
  // in light mode too now, so the blog list stays built.
  var observer = new MutationObserver(function () {
    ensureToggle();
    injectIframes();
    scheduleFix();
  });
  observer.observe(root, { childList: true, subtree: true });

  // Follow the device setting while the mode is Auto.
  try {
    window.matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', function () {
        if (getMode() === 'auto') apply();
      });
  } catch (e) {
    // Older browsers without addEventListener on MediaQueryList.
    try {
      window.matchMedia('(prefers-color-scheme: dark)')
        .addListener(function () {
          if (getMode() === 'auto') apply();
        });
    } catch (e2) {
      // Ignore: the toggle still works.
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  }
  window.addEventListener('load', apply);

  // Watchdog: Blogger renders the blog switcher after page load
  // and can remove our button when it re-renders the drawer. If
  // the big list button or panel is missing, build it. This is
  // what guarantees the list in both colour modes.
  var pickerWatchdogTicks = 0;
  window.setInterval(function () {
    if (!document.body) return;
    try {
    try { ensureBlogsButton(); } catch (e) {}
    try { ensureToggle(); } catch (e) {}
    document.querySelectorAll('div[jsname="UOx8F"][role="button"]').forEach(function (np) { np.removeAttribute('title'); });
    document.querySelectorAll('a[href*="/blog/reading/"]').forEach(function (a) { if ((a.textContent || '').indexOf('Reading List') !== -1) a.href = '/dashboard/reading'; });
    document.querySelectorAll('div, span').forEach(function (el) { if ((el.textContent || '').trim() === 'Select a blog' && el.children.length === 0) el.textContent = 'Reading List'; });
    if (location.pathname === '/dashboard/reading' && !document.getElementById('bp-reading-sidebar')) { var names = []; document.querySelectorAll('.KYXMTd').forEach(function (el) { var tx = (el.textContent || '').trim(); if (tx && names.indexOf(tx) === -1) names.push(tx); }); if (names.length <= 1) { try { JSON.parse(localStorage.getItem('blogger-plus-followed') || '[]').forEach(function (f) { if (names.indexOf(f.text) === -1) names.push(f.text); }); } catch (e) {} } var rs = document.createElement('nav'); rs.id = 'bp-reading-sidebar'; rs.setAttribute('aria-label', 'Reading List'); var darkRs = document.documentElement.classList.contains('blogger-dark'); rs.style.cssText = 'position:fixed;left:0;top:64px;width:256px;height:calc(100dvh - 108px);overflow-y:auto;z-index:1001;background:' + (darkRs ? '#1e1e1e' : '#ffffff') + ';color:' + (darkRs ? '#e8e8e8' : '#202124') + ';font:14px Roboto,Arial,sans-serif;padding:8px 0'; var hd = document.createElement('div'); hd.textContent = 'Reading List'; hd.style.cssText = 'padding:12px 16px;font:500 20px Roboto,Arial,sans-serif'; rs.appendChild(hd); (names.length ? names : ['All Blogs']).forEach(function (n) { var a = document.createElement('a'); a.textContent = n; a.href = '/dashboard/reading'; a.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 12px;font-size:13px;color:' + (darkRs ? '#ffffff' : '#202124') + ';text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'; var fi = document.createElement('img'); fi.width = 16; fi.height = 16; fi.alt = ''; var fh = ''; try { JSON.parse(localStorage.getItem('blogger-plus-followed') || '[]').forEach(function (f) { if (f.text === n) fh = f.href; }); } catch (e) {} fi.src = fh ? 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(new URL(fh).hostname) + '&sz=32' : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(n.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.blogspot.com') + '&sz=32'; fi.onerror = function () { fi.remove(); }; if (/change your thoughts/i.test(n)) fh = 'http://feeds.feedburner.com/changeyourthoughts'; if (/happier planet/i.test(n)) fh = 'none:http://www.happierplanet.org/login'; if (fh) a.href = '/dashboard/reading?feed=' + encodeURIComponent(/feedburner|\/feeds\//.test(fh) ? fh : fh.replace(/\/blog\/?$/, '').replace(/\/$/, '') + '/feeds/posts/default'); a.insertBefore(fi, a.firstChild); rs.appendChild(a); }); var mg = document.createElement('a'); mg.textContent = 'MANAGE'; mg.href = '/dashboard/reading/manage'; mg.style.cssText = 'display:block;padding:10px 16px;font-size:12px;letter-spacing:1px;color:inherit;text-decoration:none;opacity:0.8'; rs.appendChild(mg); document.body.appendChild(rs); document.body.style.setProperty('padding-left', '280px', 'important'); }
    if (location.pathname.indexOf('/dashboard/reading/manage') !== -1) { var fol2 = []; document.querySelectorAll('a[href]').forEach(function (a) { var r = a.getBoundingClientRect(); var tx = (a.textContent || '').trim(); if (r.left > 300 && tx && tx !== 'Learn more' && a.href.indexOf('draft.blogger.com') === -1) fol2.push({ text: tx, href: a.href }); }); if (fol2.length > 3) { try { localStorage.setItem('blogger-plus-followed', JSON.stringify(fol2)); } catch (e) {} } }
    if (location.pathname === '/dashboard/reading') { document.querySelectorAll('gm-raised-drawer').forEach(function (d) { d.style.setProperty('visibility', 'hidden', 'important'); }); var ham = document.querySelector('header div.gb_od[role="button"]'); if (ham) { ham.style.setProperty('position', 'fixed', 'important'); ham.style.setProperty('left', '-4px', 'important'); ham.style.setProperty('top', '8px', 'important'); ham.style.setProperty('margin-left', '0', 'important'); ham.style.setProperty('z-index', '10002', 'important'); } if (!document.getElementById('bp-settings-btn')) { var sb = document.createElement('button'); sb.id = 'bp-settings-btn'; sb.type = 'button'; sb.textContent = '\ue8b8'; sb.title = 'Settings'; sb.setAttribute('aria-label', 'Settings'); sb.style.cssText = 'position:fixed;right:201px;top:12px;width:40px;height:40px;border:none;background:transparent;color:inherit;font-family:"Material Icons Extended";font-size:24px;cursor:pointer;z-index:10002'; sb.addEventListener('click', function () { var nativeSettings = document.querySelector('gm-raised-drawer a.Un8wMb[href*="/blog/settings/"]'); if (nativeSettings) { location.href = nativeSettings.href; return; } var bid3 = ''; try { bid3 = localStorage.getItem('blogger-plus-last-blog-id') || ''; } catch (e) {} if (!bid3) { var opt = document.querySelector('option[value]'); document.querySelectorAll('option').forEach(function (o) { if (!bid3 && /^\d+$/.test(o.value)) bid3 = o.value; }); } location.href = bid3 ? '/blog/settings/' + bid3 : '/dashboard/reading/manage'; }); document.body.appendChild(sb); } }
    var logoEl = document.getElementById('blogger-plus-header-logo'); if (logoEl && !logoEl.dataset.bpLinked) { logoEl.dataset.bpLinked = '1'; logoEl.style.cursor = 'pointer'; logoEl.title = 'Reading List'; logoEl.addEventListener('click', function (event) { if (event.shiftKey) { copyDrawerStructure(); return; } location.href = '/dashboard/reading'; }); }
    document.querySelectorAll('gm-raised-drawer div.kurlme.DQGx6d').forEach(function (lab) { if ((lab.textContent || '').trim() === 'Reading List') { var row = lab.closest('span[role="menuitem"], div[role="menu"]'); if (row) row.style.setProperty('display', 'none', 'important'); } });
    if (location.pathname === '/dashboard/reading') { var ham2 = document.querySelector('header div.gb_od[role="button"]'); if (ham2 && !ham2.dataset.bpCollapse) { ham2.dataset.bpCollapse = '1'; ham2.addEventListener('click', function () { var rs2 = document.getElementById('bp-reading-sidebar'); if (rs2) rs2.style.display = rs2.style.display === 'none' ? '' : 'none'; }); } }
    document.querySelectorAll('gm-raised-drawer div.kurlme.DQGx6d').forEach(function (lab) { if ((lab.textContent || '').trim() === 'View blog') { var row = lab.closest('span[role="menuitem"], a'); if (row) row.style.setProperty('margin-top', '48px', 'important'); } });
    if (location.pathname === '/dashboard/reading') document.querySelectorAll('a.FKF6mc.TpQm9d').forEach(function (a) { if ((a.textContent || '').trim() === 'Manage') a.style.setProperty('display', 'none', 'important'); });
    if (/\/blog\/post\/edit\//.test(location.pathname)) { var bb = document.getElementById('blogger-plus-blogs-btn'); if (bb) { bb.style.setProperty('display', 'flex', 'important'); bb.style.setProperty('width', '48px', 'important'); } var db = document.getElementById('blogger-plus-diagnostic'); if (db) db.style.setProperty('display', 'none', 'important'); }
    document.querySelectorAll('div, span, label').forEach(function (el) { if ((el.textContent || '').trim() === 'Text to display') { var p = el; for (var i = 0; i < 8 && p; i++) { p.style.setProperty('background-color', '#1f1f1f', 'important'); p.style.setProperty('color', '#e8e8e8', 'important'); p = p.parentElement; } } });
    var rlHeads = document.querySelectorAll('h1, h2');
    for (var rli = 0; rli < rlHeads.length; rli++) { if ((rlHeads[rli].textContent || '').trim() === 'Reading List') rlHeads[rli].style.setProperty('display', 'none', 'important'); }
    if (location.pathname.indexOf('/dashboard/reading/manage') !== -1) {
      var backBtn = document.querySelector('div.gb_od[role="button"]');
      if (backBtn) {
        backBtn.style.setProperty('display', 'block', 'important');
        backBtn.style.setProperty('width', '48px', 'important'); backBtn.style.setProperty('box-sizing', 'border-box', 'important'); backBtn.style.setProperty('padding', '12px', 'important');
        backBtn.style.setProperty('height', '48px', 'important');
        backBtn.style.setProperty('visibility', 'visible', 'important');
        backBtn.style.setProperty('opacity', '1', 'important');
        backBtn.style.setProperty('color', document.documentElement.classList.contains('blogger-dark') ? '#e8e8e8' : '#444444', 'important');
        var backSvg = backBtn.querySelector('svg');
        if (backSvg) {
          backSvg.style.setProperty('display', 'block', 'important');
          backSvg.style.setProperty('width', '24px', 'important');
          backSvg.style.setProperty('height', '24px', 'important');
        }
      }
    }
    var blogIdMatch = location.pathname.match(/\/blog\/[^/]+\/(\d+)/) || location.pathname.match(/\/reading\/(\d+)/);
    if (blogIdMatch) { try { localStorage.setItem('blogger-plus-last-blog-id', blogIdMatch[1]); } catch (e) {} }
    if (location.pathname.indexOf('/dashboard/reading/manage') !== -1) {
      var switchBtns = document.querySelectorAll('button');
      for (var swi = 0; swi < switchBtns.length; swi++) { try {
        var swText = (switchBtns[swi].textContent || '').trim();
        if (swText.indexOf('Change to public') !== 0 && swText.indexOf('Change to anonymous') !== 0) continue;
        var isAnon = swText.indexOf('Change to public') === 0;
        switchBtns[swi].classList.add('bp-switch'); switchBtns[swi].style.setProperty('width', '160px', 'important');
        switchBtns[swi].style.setProperty('border-radius', '999px', 'important');
        switchBtns[swi].style.setProperty('border', '1px solid #4a4a4a', 'important');
        switchBtns[swi].style.setProperty('background', isAnon ? 'linear-gradient(to right, #e65100 50%, #2a2a2a 50%)' : 'linear-gradient(to right, #2a2a2a 50%, #e65100 50%)', 'important');
        switchBtns[swi].style.setProperty('color', 'transparent', 'important');
        switchBtns[swi].setAttribute('aria-label', isAnon ? 'Anonymous, change to public' : 'Public, change to anonymous');
        for (var swc = 0; swc < switchBtns[swi].children.length; swc++) {
          if (switchBtns[swi].children[swc].className !== 'bp-switch-label') switchBtns[swi].children[swc].style.setProperty('display', 'none', 'important');
        }
        if (!switchBtns[swi].querySelector('.bp-switch-label')) {
          var swLabel = document.createElement('span');
          swLabel.className = 'bp-switch-label';
          swLabel.innerHTML = '<span style="flex:1;text-align:center;color:#ffffff !important">Anonymous</span><span style="flex:1;text-align:center;color:#ffffff !important">Public</span>';
          swLabel.style.cssText = 'display:flex;width:100%;color:#ffffff;font-size:13px;pointer-events:none;';
          switchBtns[swi].appendChild(swLabel);
        }
        } catch (e) { document.title = 'Blogger Plus switch error: ' + e.message; }
      }
      var headEls = document.querySelectorAll('h1, h2, div, span, p');
      for (var hei = 0; hei < headEls.length; hei++) {
        var hetx = (headEls[hei].textContent || '').trim();
        if (hetx === "Manage Blogs I'm Following" || hetx.indexOf('These are the blogs and sites you are following.') === 0) headEls[hei].style.setProperty('display', 'none', 'important');
        if ((hetx === 'Add' || hetx === '+ Add blog') && headEls[hei].getBoundingClientRect().left > 600) { var addBtn = headEls[hei].closest('button, [role="button"], a') || headEls[hei]; addBtn.style.setProperty('visibility', 'hidden', 'important'); if (!document.getElementById('bp-add-plus-btn')) { var ownPlus = document.createElement('button'); ownPlus.id = 'bp-add-plus-btn'; ownPlus.type = 'button'; ownPlus.textContent = '+'; ownPlus.title = 'Add blog'; ownPlus.setAttribute('aria-label', 'Add blog'); ownPlus.style.cssText = 'position:fixed;left:288px;top:8px;width:48px;height:48px;font-size:28px;line-height:48px;text-align:center;z-index:9999;cursor:pointer;background:transparent;border:none;color:inherit;padding:0'; ownPlus.addEventListener('click', function () { addBtn.click(); }); document.body.appendChild(ownPlus); } }
        if (hetx.indexOf('\u00a92027 Blogger') === 0 && headEls[hei].children.length <= 2) headEls[hei].style.setProperty('display', 'none', 'important');
      }
      var statusEls = document.querySelectorAll('div, span');
      for (var sei = 0; sei < statusEls.length; sei++) {
        var setx = (statusEls[sei].textContent || '').trim();
        if ((setx === 'Anonymous' || setx === 'Public') && statusEls[sei].getBoundingClientRect().left > 600) statusEls[sei].style.setProperty('display', 'none', 'important');
      }
      var manageMain = document.querySelector('button.bp-switch');
      if (manageMain) {
        var anc = manageMain;
        for (var aci = 0; aci < 8 && anc.parentElement; aci++) { anc = anc.parentElement; anc.style.setProperty('max-width', 'calc(100vw - 317px)', 'important'); anc.style.setProperty('overflow-x', 'hidden', 'important'); anc.style.setProperty('box-sizing', 'border-box', 'important'); }
      }
      if (!document.getElementById('blogger-plus-manage-sidebar')) {
        var lastBlogId = '';
        try { lastBlogId = localStorage.getItem('blogger-plus-last-blog-id') || ''; } catch (e) {}
        var side = document.createElement('nav');
        side.id = 'blogger-plus-manage-sidebar';
        side.setAttribute('aria-label', 'Blogger');
        var darkSide = document.documentElement.classList.contains('blogger-dark');
        side.style.cssText = 'position:fixed;left:0;top:64px;width:256px;height:calc(100dvh - 108px);z-index:1000;padding-top:0;font:14px Roboto,Arial,sans-serif;background:' + (darkSide ? '#1e1e1e' : '#ffffff') + ';color:' + (darkSide ? '#e8e8e8' : '#202124') + ';';
        var rows = [
          ['New Post', '/blog/posts/' + lastBlogId, '#f57c00'],
          ['Posts', '/blog/posts/' + lastBlogId, ''],
          ['Stats', '/blog/stats/' + lastBlogId, ''],
          ['Comments', '/blog/comments/' + lastBlogId, ''],
          ['Earnings', '/blog/earnings/' + lastBlogId, ''],
          ['Pages', '/blog/pages/' + lastBlogId, ''],
          ['Layout', '/blog/layout/' + lastBlogId, ''],
          ['Theme', '/blog/themes/' + lastBlogId, ''],
          ['Settings', '/blog/settings/' + lastBlogId, ''],
          ['Public', '/dashboard/reading/manage', ''],
          ['View blog', '/blog/reading/' + lastBlogId, '#00838f']
        ];
        rows.forEach(function (row) {
          var a = document.createElement('a');
          a.href = row[1];
          var icons = {'New Post':'\ue145','Posts':'article','Stats':'\ue9e6','Comments':'\ue253','Earnings':'\ue227','Pages':'\ue3e0','Layout':'wysiwyg','Theme':'\ue243','Settings':'\ue8b8','Reading List':'\ue866','Public':'\ue894','View blog':'\ue895'};
          if (icons[row[0]]) { var ic = document.createElement('span'); ic.textContent = icons[row[0]]; ic.className = 'DPvwYc AgDh2e Ce1Y1c JuSvhf h2VXG'; ic.style.cssText = 'width:40px;padding-right:16px;box-sizing:border-box;font-size:24px;flex:none;font-family:"Material Icons Extended";'; a.appendChild(ic); var tx = document.createElement('span'); tx.textContent = row[0]; a.appendChild(tx); } else a.textContent = row[0];
          a.style.cssText = 'display:flex;align-items:center;height:48px;padding:12px 0 12px 8px;box-sizing:border-box;text-decoration:none;font:400 16px Roboto,RobotoDraft,Helvetica,Arial,sans-serif;'; a.style.setProperty('color', row[2] || (darkSide ? '#e8e8e8' : '#202124'), 'important');
          side.appendChild(a);
        });
        document.body.appendChild(side);
        document.body.style.setProperty('padding-left', '280px', 'important'); document.body.style.setProperty('box-sizing', 'border-box', 'important'); document.body.style.setProperty('overflow-x', 'hidden', 'important');
      }
    }
    ensureHeaderLogo();
    ensureStatusPicker();
    ensureNotificationsBell();
    polishDrawer();
    ensureToolsButton();
    ensureHelpMenuLinks();
    clearAlignmentNudges();
    document.body.classList.remove('blogger-plus-condensed');
    var tips = document.querySelectorAll('div, span');
    for (var ti = 0; ti < tips.length; ti++) {
      var tx = (tips[ti].textContent || '').trim();
      if (tips[ti].children.length === 0 && tx.length > 2 && tx.length < 60 && /^(Apply labels|Share|Revert to draft|View|Labels)/.test(tx)) {
        var pr = tips[ti].parentElement;
        if (pr) { pr.style.setProperty('background', '#2e2e2e', 'important'); pr.style.setProperty('border', '1px solid rgba(255,255,255,0.25)', 'important'); pr.style.setProperty('border-radius', '6px', 'important'); pr.style.setProperty('padding', '6px 10px', 'important'); }
      }
    }
    if (blogsBtn) {
      var readingLabel = findNavLabel('Posts');
      var labelRect = readingLabel ? readingLabel.getBoundingClientRect() : null;
      var condensed = location.pathname !== '/dashboard/reading' && (!labelRect || labelRect.width === 0 || labelRect.left < 40);
      blogsBtn.classList.toggle('blogger-plus-condensed', !!condensed);
      var hamBtn = document.querySelector('header div.gb_od[role="button"]');
      if (hamBtn) {
        var hamLabel = condensed ? 'Expand menu' : 'Collapse menu';
        if (hamBtn.getAttribute('aria-label') !== hamLabel) hamBtn.setAttribute('aria-label', hamLabel);
        if (hamBtn.title !== hamLabel) hamBtn.title = hamLabel;
      }
      var railEl = document.getElementById('blogger-plus-icon-rail'); if (railEl) railEl.remove();
    }
    if (blogPickerBtn && blogPickerBtn.isConnected &&
        blogPickerPanel && blogPickerPanel.isConnected) {
      hideNativeBlogSwitcher();
      hideNativeBlogName();
      }
    if (!blogPickerBtn || !blogPickerBtn.isConnected ||
        !blogPickerPanel || !blogPickerPanel.isConnected) {
      buildBlogPicker();
      pickerWatchdogTicks++;
      // After about 5 seconds with no big list, say what was
      // found, in the page, instead of failing silently.
      if (pickerWatchdogTicks === 5 &&
          (!blogPickerBtn || !blogPickerBtn.isConnected)) {
        var bar = document.createElement('div');
        bar.id = 'blogger-plus-diagnostic';
        bar.textContent = 'Blogger Plus: blog list not built. ' +
          (lastPickerDiagnostic || 'no diagnostic') +
          '. Screenshot this bar.';
        bar.style.cssText = 'position:fixed;left:16px;bottom:72px;z-index:2147483647;' +
          'background:#202124;color:#ffffff;padding:10px 14px;border-radius:8px;' +
          'font:14px Roboto,Arial,sans-serif;max-width:420px;cursor:pointer;';
        bar.title = 'Click to close';
        bar.addEventListener('click', function () { bar.remove(); });
        document.body.appendChild(bar);
      }
    }
    } catch (e) { document.title = 'Blogger Plus error: ' + e.message; }
  }, 250);
})();
