// ooda-theme Web Engine — 41 OKLCH presets x Dark/Light + 82 16-bit wallpapers
(function () {
  const THEMES = [{"id":"1982-dark","slug":"1982","mode":"dark","scene":"Terminal Workshop","wp":"1982-dark.webp","bg":"#050e05","card":"#0e180e","card2":"#162016","border":"#2a372a","text":"#e5eee5","muted":"#98ab97","cyan":"#32d3ee","green":"#59facc","accent":"#70d081","purple":"#d294ee"},{"id":"1982-light","slug":"1982","mode":"light","scene":"Terminal Workshop","wp":"1982-light.webp","bg":"#e8f7e8","card":"#d9e8d9","card2":"#cddccd","border":"#afc0af","text":"#0d130e","muted":"#475847","cyan":"#005d6b","green":"#007e62","accent":"#006425","purple":"#6c3183"},{"id":"amber-dark","slug":"amber","mode":"dark","scene":"Honey Wheat","wp":"amber-dark.webp","bg":"#160e04","card":"#20180c","card2":"#292014","border":"#413627","text":"#f1eae0","muted":"#b2a28d","cyan":"#32d3ee","green":"#59facc","accent":"#eaaa36","purple":"#d294ee"},{"id":"amber-light","slug":"amber","mode":"light","scene":"Honey Wheat","wp":"amber-light.webp","bg":"#fcf0e0","card":"#ede1d1","card2":"#e1d5c5","border":"#c6b8a6","text":"#16110a","muted":"#5e503d","cyan":"#005d6b","green":"#007d61","accent":"#6e4b00","purple":"#6c3183"},{"id":"amethyst-dark","slug":"amethyst","mode":"dark","scene":"Quartz Chamber","wp":"amethyst-dark.webp","bg":"#0f0d1b","card":"#191726","card2":"#21202f","border":"#383549","text":"#ebe9f6","muted":"#a4a1bc","cyan":"#32d3ee","green":"#59facc","accent":"#bda7ff","purple":"#d294ee"},{"id":"amethyst-light","slug":"amethyst","mode":"light","scene":"Quartz Chamber","wp":"amethyst-light.webp","bg":"#f1f0ff","card":"#e2e0f5","card2":"#d6d4e9","border":"#b9b7cf","text":"#111019","muted":"#524f67","cyan":"#005d6b","green":"#007d61","accent":"#5a3c98","purple":"#6c3183"},{"id":"bloom-dark","slug":"bloom","mode":"dark","scene":"Orchard Glasshouse","wp":"bloom-dark.webp","bg":"#180e15","card":"#23181f","card2":"#2c2028","border":"#45363f","text":"#f2e8ee","muted":"#b39eab","cyan":"#32d3ee","green":"#59facc","accent":"#f690d1","purple":"#d294ee"},{"id":"bloom-light","slug":"bloom","mode":"light","scene":"Orchard Glasshouse","wp":"bloom-light.webp","bg":"#fdecf6","card":"#eedee8","card2":"#e2d2dc","border":"#c7b4c0","text":"#160f13","muted":"#5f4c58","cyan":"#005d6b","green":"#007d61","accent":"#842868","purple":"#6c3183"},{"id":"catppuccin-latte-dark","slug":"catppuccin-latte","mode":"dark","scene":"Mauve Patisserie","wp":"catppuccin-latte-dark.webp","bg":"#080e14","card":"#12181e","card2":"#1a2026","border":"#2f373f","text":"#e7ecf1","muted":"#9ba6b2","cyan":"#32d3ee","green":"#59facc","accent":"#aa93ff","purple":"#d294ee"},{"id":"catppuccin-latte-light","slug":"catppuccin-latte","mode":"light","scene":"Mauve Patisserie","wp":"catppuccin-latte-light.webp","bg":"#ebf3fc","card":"#dce4ed","card2":"#d0d8e1","border":"#b2bbc6","text":"#0f1215","muted":"#4a545e","cyan":"#005d6b","green":"#007e62","accent":"#5933ab","purple":"#6c3183"},{"id":"catppuccin-mocha-dark","slug":"catppuccin-mocha","mode":"dark","scene":"Midnight Bookshop","wp":"catppuccin-mocha-dark.webp","bg":"#1c1e2b","card":"#262937","card2":"#2f3240","border":"#464a5b","text":"#e8ebf6","muted":"#a0a5bd","cyan":"#32d3ee","green":"#59facc","accent":"#bda7ff","purple":"#d294ee"},{"id":"catppuccin-mocha-light","slug":"catppuccin-mocha","mode":"light","scene":"Midnight Bookshop","wp":"catppuccin-mocha-light.webp","bg":"#eef1ff","card":"#dee2f4","card2":"#d2d6e8","border":"#b4b9ce","text":"#101118","muted":"#4d5166","cyan":"#005d6b","green":"#007d61","accent":"#5a3c98","purple":"#6c3183"},{"id":"cyberpunk-dark","slug":"cyberpunk","mode":"dark","scene":"Elevated Transit","wp":"cyberpunk-dark.webp","bg":"#0a0918","card":"#131323","card2":"#1b1b2c","border":"#313046","text":"#e9eaf8","muted":"#a1a1c0","cyan":"#32d3ee","green":"#59facc","accent":"#00d1d3","purple":"#d294ee"},{"id":"cyberpunk-light","slug":"cyberpunk","mode":"light","scene":"Elevated Transit","wp":"cyberpunk-light.webp","bg":"#f0f0ff","card":"#e0e0f8","card2":"#d4d5ec","border":"#b7b7d3","text":"#11101a","muted":"#504f6b","cyan":"#005d6b","green":"#007d61","accent":"#005f60","purple":"#6c3183"},{"id":"dracula-dark","slug":"dracula","mode":"dark","scene":"Gothic Conservatory","wp":"dracula-dark.webp","bg":"#1b1e2d","card":"#262938","card2":"#2f3242","border":"#45495d","text":"#e8eaf7","muted":"#9fa5bf","cyan":"#32d3ee","green":"#59facc","accent":"#cc9fff","purple":"#d294ee"},{"id":"dracula-light","slug":"dracula","mode":"light","scene":"Gothic Conservatory","wp":"dracula-light.webp","bg":"#eef1ff","card":"#dde2f6","card2":"#d2d6ea","border":"#b4b9d0","text":"#0f1119","muted":"#4c5168","cyan":"#005d6b","green":"#007d61","accent":"#663791","purple":"#6c3183"},{"id":"ember-dark","slug":"ember","mode":"dark","scene":"Fire Ring","wp":"ember-dark.webp","bg":"#160907","card":"#211310","card2":"#2a1b18","border":"#43302c","text":"#f5e8e5","muted":"#b99d98","cyan":"#32d3ee","green":"#59facc","accent":"#ff9878","purple":"#d294ee"},{"id":"ember-light","slug":"ember","mode":"light","scene":"Fire Ring","wp":"ember-light.webp","bg":"#ffedea","card":"#f3ded9","card2":"#e7d2cd","border":"#ccb4af","text":"#170f0e","muted":"#644c47","cyan":"#005d6b","green":"#007d61","accent":"#902a00","purple":"#6c3183"},{"id":"equinox-dark","slug":"equinox","mode":"dark","scene":"Twin Arches","wp":"equinox-dark.webp","bg":"#0a0f1b","card":"#141926","card2":"#1c222f","border":"#303849","text":"#e6ebf6","muted":"#99a5bc","cyan":"#32d3ee","green":"#59facc","accent":"#f4a441","purple":"#d294ee"},{"id":"equinox-light","slug":"equinox","mode":"light","scene":"Twin Arches","wp":"equinox-light.webp","bg":"#ecf2ff","card":"#dae3f5","card2":"#cfd7e9","border":"#b0bacf","text":"#0e1219","muted":"#495267","cyan":"#005d6b","green":"#007e61","accent":"#754600","purple":"#6c3183"},{"id":"everforest-dark","slug":"everforest","mode":"dark","scene":"Moss Railway","wp":"everforest-dark.webp","bg":"#273333","card":"#323e3f","card2":"#3c4849","border":"#526162","text":"#e4edee","muted":"#9cb0b1","cyan":"#32d3ee","green":"#59facc","accent":"#9cc95d","purple":"#d294ee"},{"id":"everforest-light","slug":"everforest","mode":"light","scene":"Moss Railway","wp":"everforest-light.webp","bg":"#e6f5f6","card":"#d7e6e7","card2":"#ccdbdb","border":"#adbebf","text":"#0d1313","muted":"#445657","cyan":"#005d6b","green":"#007e62","accent":"#405e00","purple":"#6c3183"},{"id":"frost-dark","slug":"frost","mode":"dark","scene":"Glacier Cut","wp":"frost-dark.webp","bg":"#011014","card":"#081a1e","card2":"#112327","border":"#233a3f","text":"#e1eef1","muted":"#8cabb2","cyan":"#32d3ee","green":"#59facc","accent":"#00d0d9","purple":"#d294ee"},{"id":"frost-light","slug":"frost","mode":"light","scene":"Glacier Cut","wp":"frost-light.webp","bg":"#e0f7fc","card":"#d1e8ed","card2":"#c6dce1","border":"#a5c0c6","text":"#0a1316","muted":"#3c585f","cyan":"#005d6b","green":"#007e62","accent":"#005f63","purple":"#6c3183"},{"id":"gruvbox-dark-dark","slug":"gruvbox-dark","mode":"dark","scene":"Copper Repair Bench","wp":"gruvbox-dark-dark.webp","bg":"#2a2620","card":"#35312b","card2":"#3e3a34","border":"#57524a","text":"#eeebe6","muted":"#aea89d","cyan":"#32d3ee","green":"#59facc","accent":"#e5ad34","purple":"#d294ee"},{"id":"gruvbox-dark-light","slug":"gruvbox-dark","mode":"light","scene":"Copper Repair Bench","wp":"gruvbox-dark-light.webp","bg":"#f6f1e9","card":"#e7e2da","card2":"#dbd6cf","border":"#bfb9b0","text":"#13110e","muted":"#575248","cyan":"#005d6b","green":"#007d61","accent":"#6b4d00","purple":"#6c3183"},{"id":"harvest-dark","slug":"harvest","mode":"dark","scene":"Cider Press","wp":"harvest-dark.webp","bg":"#150a04","card":"#20140c","card2":"#291d14","border":"#423227","text":"#f3e9e2","muted":"#b6a091","cyan":"#32d3ee","green":"#59facc","accent":"#f6a245","purple":"#d294ee"},{"id":"harvest-light","slug":"harvest","mode":"light","scene":"Cider Press","wp":"harvest-light.webp","bg":"#ffeee3","card":"#f0dfd4","card2":"#e4d3c9","border":"#cab6a9","text":"#17100c","muted":"#624e41","cyan":"#005d6b","green":"#007d61","accent":"#774500","purple":"#6c3183"},{"id":"hearth-dark","slug":"hearth","mode":"dark","scene":"Stone Cottage Interior","wp":"hearth-dark.webp","bg":"#150a06","card":"#201410","card2":"#291c18","border":"#42312b","text":"#f4e8e5","muted":"#b79f96","cyan":"#32d3ee","green":"#59facc","accent":"#ff9a64","purple":"#d294ee"},{"id":"hearth-light","slug":"hearth","mode":"light","scene":"Stone Cottage Interior","wp":"hearth-light.webp","bg":"#ffeee8","card":"#f1ded8","card2":"#e5d3cc","border":"#cab5ae","text":"#17100d","muted":"#624d46","cyan":"#005d6b","green":"#007d61","accent":"#853900","purple":"#6c3183"},{"id":"high-contrast-dark","slug":"high-contrast","mode":"dark","scene":"Black White Arcade","wp":"high-contrast-dark.webp","bg":"#000000","card":"#000000","card2":"#020202","border":"#101010","text":"#ebebeb","muted":"#a4a4a4","cyan":"#32d3ee","green":"#59facc","accent":"#00d0d9","purple":"#d294ee"},{"id":"high-contrast-light","slug":"high-contrast","mode":"light","scene":"Black White Arcade","wp":"high-contrast-light.webp","bg":"#ffffff","card":"#f0f0f0","card2":"#e4e4e4","border":"#c7c7c7","text":"#121212","muted":"#525252","cyan":"#005d6b","green":"#00604a","accent":"#005e63","purple":"#6c3183"},{"id":"kanagawa-dark","slug":"kanagawa","mode":"dark","scene":"Ink Tide","wp":"kanagawa-dark.webp","bg":"#1b1f29","card":"#262a34","card2":"#2f333e","border":"#454a58","text":"#e8ebf4","muted":"#9fa6b8","cyan":"#32d3ee","green":"#59facc","accent":"#90b7ff","purple":"#d294ee"},{"id":"kanagawa-light","slug":"kanagawa","mode":"light","scene":"Ink Tide","wp":"kanagawa-light.webp","bg":"#edf2ff","card":"#dee3f1","card2":"#d2d7e5","border":"#b4baca","text":"#0f1117","muted":"#4c5262","cyan":"#005d6b","green":"#007e62","accent":"#224da1","purple":"#6c3183"},{"id":"lantern-dark","slug":"lantern","mode":"dark","scene":"Lantern Makers Street","wp":"lantern-dark.webp","bg":"#140707","card":"#1f1010","card2":"#281818","border":"#412d2c","text":"#f5e7e7","muted":"#ba9c9b","cyan":"#32d3ee","green":"#59facc","accent":"#eca938","purple":"#d294ee"},{"id":"lantern-light","slug":"lantern","mode":"light","scene":"Lantern Makers Street","wp":"lantern-light.webp","bg":"#ffedec","card":"#f3dddb","card2":"#e7d1d0","border":"#cdb3b2","text":"#180f0f","muted":"#654b4a","cyan":"#005d6b","green":"#007d61","accent":"#6f4a00","purple":"#6c3183"},{"id":"matte-black-dark","slug":"matte-black","mode":"dark","scene":"Signal Door","wp":"matte-black-dark.webp","bg":"#121212","card":"#1c1c1c","card2":"#242424","border":"#3b3b3b","text":"#ebebeb","muted":"#a4a4a4","cyan":"#32d3ee","green":"#59facc","accent":"#f6a245","purple":"#d294ee"},{"id":"matte-black-light","slug":"matte-black","mode":"light","scene":"Signal Door","wp":"matte-black-light.webp","bg":"#f2f2f2","card":"#e3e3e3","card2":"#d7d7d7","border":"#bababa","text":"#121212","muted":"#525252","cyan":"#005d6b","green":"#007e62","accent":"#774500","purple":"#6c3183"},{"id":"meadow-dark","slug":"meadow","mode":"dark","scene":"Clover Close Up","wp":"meadow-dark.webp","bg":"#091209","card":"#121c13","card2":"#1b251b","border":"#2f3c2f","text":"#e5eee5","muted":"#98ab98","cyan":"#32d3ee","green":"#59facc","accent":"#87cd6f","purple":"#d294ee"},{"id":"meadow-light","slug":"meadow","mode":"light","scene":"Clover Close Up","wp":"meadow-light.webp","bg":"#e8f6e8","card":"#dae7d9","card2":"#cedcce","border":"#afbfaf","text":"#0e130e","muted":"#475847","cyan":"#005d6b","green":"#007e62","accent":"#256300","purple":"#6c3183"},{"id":"minimax-dark","slug":"minimax","mode":"dark","scene":"Amber Monolith","wp":"minimax-dark.webp","bg":"#060e14","card":"#10181f","card2":"#182127","border":"#2c3740","text":"#e5ecf2","muted":"#97a7b3","cyan":"#32d3ee","green":"#59facc","accent":"#eea83a","purple":"#d294ee"},{"id":"minimax-light","slug":"minimax","mode":"light","scene":"Amber Monolith","wp":"minimax-light.webp","bg":"#e7f4fd","card":"#d9e5ee","card2":"#cdd9e2","border":"#aebcc7","text":"#0d1216","muted":"#46555f","cyan":"#005d6b","green":"#007e62","accent":"#714900","purple":"#6c3183"},{"id":"mirage-dark","slug":"mirage","mode":"dark","scene":"Copper Oasis","wp":"mirage-dark.webp","bg":"#170d05","card":"#22170e","card2":"#2b1f16","border":"#443529","text":"#f3e9e2","muted":"#b5a090","cyan":"#32d3ee","green":"#59facc","accent":"#00d3c3","purple":"#d294ee"},{"id":"mirage-light","slug":"mirage","mode":"light","scene":"Copper Oasis","wp":"mirage-light.webp","bg":"#ffeee2","card":"#f0e0d3","card2":"#e4d4c8","border":"#c9b6a8","text":"#16100b","muted":"#614e40","cyan":"#005d6b","green":"#007d61","accent":"#006058","purple":"#6c3183"},{"id":"nord-dark","slug":"nord","mode":"dark","scene":"Polar Outpost","wp":"nord-dark.webp","bg":"#1c2c31","card":"#27373d","card2":"#304046","border":"#455961","text":"#e2edf2","muted":"#93aeb7","cyan":"#32d3ee","green":"#59facc","accent":"#67c8db","purple":"#d294ee"},{"id":"nord-light","slug":"nord","mode":"light","scene":"Polar Outpost","wp":"nord-light.webp","bg":"#e2f6fd","card":"#d3e7ee","card2":"#c8dbe2","border":"#a8bfc7","text":"#0b1316","muted":"#3f575f","cyan":"#005d6b","green":"#007e62","accent":"#005d6b","purple":"#6c3183"},{"id":"nova-dark","slug":"nova","mode":"dark","scene":"Midnight Rooftop","wp":"nova-dark.webp","bg":"#050c14","card":"#0d161f","card2":"#151e27","border":"#293440","text":"#e5ecf4","muted":"#97a7b8","cyan":"#32d3ee","green":"#59facc","accent":"#e0b032","purple":"#d294ee"},{"id":"nova-light","slug":"nova","mode":"light","scene":"Midnight Rooftop","wp":"nova-light.webp","bg":"#e8f3ff","card":"#d8e4f1","card2":"#cdd9e6","border":"#aebccb","text":"#0d1217","muted":"#465463","cyan":"#005d6b","green":"#007d61","accent":"#694e00","purple":"#6c3183"},{"id":"one-dark-dark","slug":"one-dark","mode":"dark","scene":"Blueprint Hangar","wp":"one-dark-dark.webp","bg":"#222933","card":"#2d353e","card2":"#363e48","border":"#4d5663","text":"#e6ecf3","muted":"#9eaabb","cyan":"#32d3ee","green":"#59facc","accent":"#2bc8ff","purple":"#d294ee"},{"id":"one-dark-light","slug":"one-dark","mode":"light","scene":"Blueprint Hangar","wp":"one-dark-light.webp","bg":"#e9f3ff","card":"#dae4f0","card2":"#cfd8e5","border":"#b0bbca","text":"#0e1217","muted":"#485462","cyan":"#005d6b","green":"#007e62","accent":"#005b78","purple":"#6c3183"},{"id":"ooda-dark","slug":"ooda","mode":"dark","scene":"Dusk Ridges","wp":"ooda-dark.webp","bg":"#040f16","card":"#0c1921","card2":"#142129","border":"#273842","text":"#e2edf4","muted":"#91a9b7","cyan":"#32d3ee","green":"#59facc","accent":"#00d1d6","purple":"#d294ee"},{"id":"ooda-light","slug":"ooda","mode":"light","scene":"Morning Ridges","wp":"ooda-light.webp","bg":"#e4f5ff","card":"#d4e6f1","card2":"#c9dae5","border":"#a9beca","text":"#0b1317","muted":"#415663","cyan":"#005d6b","green":"#007e62","accent":"#005f61","purple":"#6c3183"},{"id":"ooda-dark-dark","slug":"ooda-dark","mode":"dark","scene":"Signal Vault","wp":"ooda-dark-dark.webp","bg":"#040f16","card":"#0c1921","card2":"#142129","border":"#273842","text":"#e2edf4","muted":"#91a9b7","cyan":"#32d3ee","green":"#59facc","accent":"#00d1d6","purple":"#d294ee"},{"id":"ooda-dark-light","slug":"ooda-dark","mode":"light","scene":"Signal Vault","wp":"ooda-dark-light.webp","bg":"#e4f5ff","card":"#d4e6f1","card2":"#c9dae5","border":"#a9beca","text":"#0b1317","muted":"#415663","cyan":"#005d6b","green":"#007e62","accent":"#005f61","purple":"#6c3183"},{"id":"osaka-jade-dark","slug":"osaka-jade","mode":"dark","scene":"Jade Foundry","wp":"osaka-jade-dark.webp","bg":"#0e1c16","card":"#192620","card2":"#212f29","border":"#36473f","text":"#e4eee9","muted":"#94aba0","cyan":"#32d3ee","green":"#59facc","accent":"#56d393","purple":"#d294ee"},{"id":"osaka-jade-light","slug":"osaka-jade","mode":"light","scene":"Jade Foundry","wp":"osaka-jade-light.webp","bg":"#e5f7ee","card":"#d6e8df","card2":"#cbdcd3","border":"#abc0b6","text":"#0c1310","muted":"#43584e","cyan":"#005d6b","green":"#007e62","accent":"#00633c","purple":"#6c3183"},{"id":"plain-dark","slug":"plain","mode":"dark","scene":"Quiet Geometry","wp":"plain-dark.webp","bg":"#0d0d0d","card":"#171717","card2":"#1f1f1f","border":"#363636","text":"#ebebeb","muted":"#a4a4a4","cyan":"#32d3ee","green":"#59facc","accent":"#afb9c0","purple":"#d294ee"},{"id":"plain-light","slug":"plain","mode":"light","scene":"Quiet Geometry","wp":"plain-light.webp","bg":"#f2f2f2","card":"#e3e3e3","card2":"#d7d7d7","border":"#bababa","text":"#121212","muted":"#525252","cyan":"#005d6b","green":"#007e62","accent":"#4b545a","purple":"#6c3183"},{"id":"ristretto-dark","slug":"ristretto","mode":"dark","scene":"Espresso Bar","wp":"ristretto-dark.webp","bg":"#2f2323","card":"#3a2e2e","card2":"#443737","border":"#5e4e4e","text":"#f2e8e8","muted":"#b9a3a2","cyan":"#32d3ee","green":"#59facc","accent":"#ff9782","purple":"#d294ee"},{"id":"ristretto-light","slug":"ristretto","mode":"light","scene":"Espresso Bar","wp":"ristretto-light.webp","bg":"#feeded","card":"#efdede","card2":"#e3d3d2","border":"#c8b5b4","text":"#161010","muted":"#604d4d","cyan":"#005d6b","green":"#007d61","accent":"#922716","purple":"#6c3183"},{"id":"rose-pine-dark","slug":"rose-pine","mode":"dark","scene":"Pressed Flowers","wp":"rose-pine-dark.webp","bg":"#161724","card":"#20222f","card2":"#292a39","border":"#3f4153","text":"#e9eaf6","muted":"#a0a3bc","cyan":"#32d3ee","green":"#59facc","accent":"#e6a3a4","purple":"#d294ee"},{"id":"rose-pine-light","slug":"rose-pine","mode":"light","scene":"Pressed Flowers","wp":"rose-pine-light.webp","bg":"#eff1ff","card":"#dfe1f5","card2":"#d3d6e9","border":"#b6b9cf","text":"#101118","muted":"#4e5167","cyan":"#005d6b","green":"#007d61","accent":"#783f42","purple":"#6c3183"},{"id":"sakura-dark","slug":"sakura","mode":"dark","scene":"Petal Canal","wp":"sakura-dark.webp","bg":"#170b11","card":"#22151b","card2":"#2b1d23","border":"#44323a","text":"#f3e7ec","muted":"#b69ca8","cyan":"#32d3ee","green":"#59facc","accent":"#fd8ec1","purple":"#d294ee"},{"id":"sakura-light","slug":"sakura","mode":"light","scene":"Petal Canal","wp":"sakura-light.webp","bg":"#ffecf4","card":"#f0dde5","card2":"#e4d1d9","border":"#cab3bd","text":"#170f12","muted":"#614b55","cyan":"#005d6b","green":"#007d61","accent":"#8a255b","purple":"#6c3183"},{"id":"sol-dark","slug":"sol","mode":"dark","scene":"Solar Prominence","wp":"sol-dark.webp","bg":"#181006","card":"#231a0f","card2":"#2c2217","border":"#45382a","text":"#f2eae1","muted":"#b3a18e","cyan":"#32d3ee","green":"#59facc","accent":"#e7ac35","purple":"#d294ee"},{"id":"sol-light","slug":"sol","mode":"light","scene":"Solar Prominence","wp":"sol-light.webp","bg":"#fdefe1","card":"#eee1d2","card2":"#e2d5c7","border":"#c7b7a7","text":"#16110b","muted":"#5f503e","cyan":"#005d6b","green":"#007d61","accent":"#6d4c00","purple":"#6c3183"},{"id":"solarized-dark-dark","slug":"solarized-dark","mode":"dark","scene":"Bathyscope","wp":"solarized-dark-dark.webp","bg":"#092426","card":"#152f32","card2":"#1e383b","border":"#315155","text":"#ddeff1","muted":"#84aeb2","cyan":"#32d3ee","green":"#59facc","accent":"#00cdee","purple":"#d294ee"},{"id":"solarized-dark-light","slug":"solarized-dark","mode":"light","scene":"Bathyscope","wp":"solarized-dark-light.webp","bg":"#daf9fc","card":"#cbeaed","card2":"#c0dee1","border":"#9ec2c6","text":"#071416","muted":"#335a5e","cyan":"#005d6b","green":"#007e62","accent":"#005d6d","purple":"#6c3183"},{"id":"solarized-light-dark","slug":"solarized-light","mode":"dark","scene":"Cartographers Desk","wp":"solarized-light-dark.webp","bg":"#100d03","card":"#1b170a","card2":"#231f12","border":"#3a3625","text":"#eeebe1","muted":"#aba58d","cyan":"#32d3ee","green":"#59facc","accent":"#00b1cd","purple":"#d294ee"},{"id":"solarized-light-light","slug":"solarized-light","mode":"light","scene":"Cartographers Desk","wp":"solarized-light-light.webp","bg":"#f7f2e0","card":"#e8e3d2","card2":"#dcd7c6","border":"#c0baa6","text":"#14120a","muted":"#58533d","cyan":"#005d6b","green":"#007e62","accent":"#005d6d","purple":"#6c3183"},{"id":"solitude-dark","slug":"solitude","mode":"dark","scene":"Winter Trail","wp":"solitude-dark.webp","bg":"#060f14","card":"#0f191e","card2":"#172127","border":"#2b383f","text":"#e5ecf1","muted":"#96a8b2","cyan":"#32d3ee","green":"#59facc","accent":"#00cbf6","purple":"#d294ee"},{"id":"solitude-light","slug":"solitude","mode":"light","scene":"Winter Trail","wp":"solitude-light.webp","bg":"#e7f4fc","card":"#d8e5ed","card2":"#ccd9e2","border":"#aebdc6","text":"#0d1216","muted":"#45555f","cyan":"#005d6b","green":"#007e62","accent":"#005c71","purple":"#6c3183"},{"id":"solstice-dark","slug":"solstice","mode":"dark","scene":"Midsummer Observatory","wp":"solstice-dark.webp","bg":"#05141a","card":"#0f1e24","card2":"#17272d","border":"#2a3e46","text":"#e2edf2","muted":"#8faab5","cyan":"#32d3ee","green":"#59facc","accent":"#16cafd","purple":"#d294ee"},{"id":"solstice-light","slug":"solstice","mode":"light","scene":"Midsummer Observatory","wp":"solstice-light.webp","bg":"#e2f6fe","card":"#d3e7ef","card2":"#c7dbe3","border":"#a7bfc8","text":"#0b1316","muted":"#3e5761","cyan":"#005d6b","green":"#007e62","accent":"#005c75","purple":"#6c3183"},{"id":"spooky-dark","slug":"spooky","mode":"dark","scene":"Pumpkin Workshop","wp":"spooky-dark.webp","bg":"#0c0916","card":"#161220","card2":"#1e1b29","border":"#343043","text":"#ece9f6","muted":"#a6a0bb","cyan":"#32d3ee","green":"#59facc","accent":"#ff9b5a","purple":"#d294ee"},{"id":"spooky-light","slug":"spooky","mode":"light","scene":"Pumpkin Workshop","wp":"spooky-light.webp","bg":"#f2efff","card":"#e4e0f4","card2":"#d8d4e8","border":"#bbb6ce","text":"#121018","muted":"#544e66","cyan":"#005d6b","green":"#007d61","accent":"#813c00","purple":"#6c3183"},{"id":"thaw-dark","slug":"thaw","mode":"dark","scene":"Meltwater Steps","wp":"thaw-dark.webp","bg":"#05130f","card":"#0e1d19","card2":"#162521","border":"#2a3d37","text":"#e3eeeb","muted":"#91aba3","cyan":"#32d3ee","green":"#59facc","accent":"#4ad49b","purple":"#d294ee"},{"id":"thaw-light","slug":"thaw","mode":"light","scene":"Meltwater Steps","wp":"thaw-light.webp","bg":"#e3f7f1","card":"#d5e8e2","card2":"#c9dcd6","border":"#aac0b9","text":"#0b1411","muted":"#415851","cyan":"#005d6b","green":"#007e62","accent":"#006242","purple":"#6c3183"},{"id":"tokyo-night-dark","slug":"tokyo-night","mode":"dark","scene":"Crossing After Rain","wp":"tokyo-night-dark.webp","bg":"#131b28","card":"#1d2633","card2":"#262e3c","border":"#3b4658","text":"#e5ecf7","muted":"#97a6be","cyan":"#32d3ee","green":"#59facc","accent":"#8db8ff","purple":"#d294ee"},{"id":"tokyo-night-light","slug":"tokyo-night","mode":"light","scene":"Crossing After Rain","wp":"tokyo-night-light.webp","bg":"#ebf2ff","card":"#d8e4f6","card2":"#cdd8ea","border":"#aebbd0","text":"#0d1219","muted":"#465369","cyan":"#005d6b","green":"#007d61","accent":"#1b4ea1","purple":"#6c3183"},{"id":"yule-dark","slug":"yule","mode":"dark","scene":"Evergreen Window","wp":"yule-dark.webp","bg":"#051009","card":"#0e1a12","card2":"#16231a","border":"#2a3a2f","text":"#e4eee7","muted":"#95ab9c","cyan":"#32d3ee","green":"#59facc","accent":"#66d288","purple":"#d294ee"},{"id":"yule-light","slug":"yule","mode":"light","scene":"Evergreen Window","wp":"yule-light.webp","bg":"#e6f7eb","card":"#d7e8dc","card2":"#cbdcd0","border":"#acc0b2","text":"#0d140f","muted":"#44584a","cyan":"#005d6b","green":"#007e62","accent":"#006430","purple":"#6c3183"}];
  const STORAGE_KEY = "ooda_theme_v1";
  const DEFAULT_ID = "tokyo-night-dark";

  const byId = Object.create(null);
  for (let i = 0; i < THEMES.length; i++) byId[THEMES[i].id] = THEMES[i];

  let currentId = DEFAULT_ID;
  let filterMode = "all";
  let searchQuery = "";
  let modalBuilt = false;

  function applyTheme(id, save) {
    const t = byId[id] || byId[DEFAULT_ID] || THEMES[0];
    currentId = t.id;
    const r = document.documentElement;
    r.dataset.mode = t.mode;
    r.dataset.theme = t.id;
    const s = r.style;
    s.setProperty("--bg", t.bg);
    s.setProperty("--card", t.card);
    s.setProperty("--card2", t.card2);
    s.setProperty("--border", t.border);
    s.setProperty("--text", t.text);
    s.setProperty("--muted", t.muted);
    s.setProperty("--cyan", t.cyan);
    s.setProperty("--green", t.green);
    s.setProperty("--accent", t.accent);
    s.setProperty("--purple", t.purple);
    s.setProperty("--code-bg", t.mode === "light" ? t.card2 : t.bg);
    s.setProperty("--hero-wp", "url('/assets/wallpapers/" + t.wp + "')");
    s.setProperty("--bg-deep", t.bg);
    s.setProperty("--bg-bar", t.card);
    s.setProperty("--bg-card", t.card);
    s.setProperty("--bg-btn", t.card2);
    s.setProperty("--phosphor", t.cyan);
    s.setProperty("--hot", t.green);
    s.setProperty("--text-primary", t.text);
    s.setProperty("--text-secondary", t.muted);
    s.setProperty("--text-muted", t.muted);
    s.setProperty("--border-accent-color", t.cyan);
    if (save !== false) {
      try { sessionStorage.setItem(STORAGE_KEY, t.id); } catch (e) {}
    }
    const lbl = document.getElementById("ot-cur-label");
    if (lbl) lbl.textContent = t.slug + " (" + t.mode + ")";
    const activeCards = document.querySelectorAll(".ot-card");
    for (let i = 0; i < activeCards.length; i++) {
      activeCards[i].classList.toggle("active", activeCards[i].dataset.id === t.id);
    }
  }

  function browserMode() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
        return "light";
      }
    } catch (e) {}
    return "dark";
  }

  function randomThemeId(mode, excludeId) {
    const pool = THEMES.filter(function (t) {
      return (!mode || t.mode === mode) && t.id !== excludeId;
    });
    const pick = pool[Math.floor(Math.random() * pool.length)] || THEMES[0];
    return pick.id;
  }

  function shuffleTheme(respectFilter) {
    const mode = respectFilter && filterMode !== "all" ? filterMode : (respectFilter ? null : browserMode());
    applyTheme(randomThemeId(mode, currentId), true);
  }

  function renderGrid() {
    const grid = document.getElementById("ot-grid");
    const cnt = document.getElementById("ot-count");
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();
    const list = THEMES.filter(function (t) {
      if (filterMode !== "all" && t.mode !== filterMode) return false;
      if (!q) return true;
      return t.slug.indexOf(q) !== -1 || t.scene.toLowerCase().indexOf(q) !== -1 || t.id.indexOf(q) !== -1;
    });
    if (cnt) cnt.textContent = list.length + " / " + THEMES.length;
    grid.innerHTML = "";
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ot-card" + (t.id === currentId ? " active" : "");
      btn.dataset.id = t.id;
      btn.innerHTML =
        '<img class="ot-thumb" src="/assets/wallpapers/' + t.wp + '" alt="' + t.slug + '">' +
        '<div class="ot-meta">' +
          '<div class="ot-name-row"><span class="ot-slug">' + t.slug + '</span><span class="ot-mode">' + t.mode.toUpperCase() + '</span></div>' +
          '<div class="ot-scene">' + t.scene + '</div>' +
          '<div class="ot-swatches">' +
            '<span class="ot-sw" style="background:' + t.bg + '"></span>' +
            '<span class="ot-sw" style="background:' + t.cyan + '"></span>' +
            '<span class="ot-sw" style="background:' + t.green + '"></span>' +
            '<span class="ot-sw" style="background:' + t.accent + '"></span>' +
          '</div>' +
        '</div>';
      btn.onclick = function () { applyTheme(t.id, true); };
      grid.appendChild(btn);
    }
  }

  function ensureModal() {
    if (modalBuilt) return;
    modalBuilt = true;
    const wrap = document.createElement("div");
    wrap.id = "ot-backdrop";
    wrap.className = "ot-backdrop";
    wrap.hidden = true;
    wrap.innerHTML =
      '<div class="ot-modal" role="dialog" aria-modal="true" aria-label="ooda-theme Studio">' +
        '<div class="ot-head">' +
          '<div><h2 style="display:inline;">ooda-theme Studio</h2><span class="ot-head-sub">41 OKLCH presets &middot; 82 pixel-art wallpapers</span></div>' +
          '<button type="button" class="ot-close" id="ot-close">ESC / Close</button>' +
        '</div>' +
        '<div class="ot-controls">' +
          '<button type="button" class="ot-chip on" data-mode="all">All 82</button>' +
          '<button type="button" class="ot-chip" data-mode="dark">Dark 41</button>' +
          '<button type="button" class="ot-chip" data-mode="light">Light 41</button>' +
          '<input type="search" id="ot-search" class="ot-search" placeholder="Filter theme or scene (e.g. cyberpunk, ridges, nord)..." aria-label="Filter themes">' +
          '<button type="button" class="ot-chip" id="ot-modal-shuffle">Shuffle</button>' +
          '<span id="ot-count" class="ot-head-sub">82 / 82</span>' +
        '</div>' +
        '<div class="ot-grid" id="ot-grid"></div>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeStudio();
    });
    document.getElementById("ot-close").onclick = closeStudio;
    document.getElementById("ot-modal-shuffle").onclick = function () { shuffleTheme(true); };
    document.getElementById("ot-search").addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      renderGrid();
    });
    const chips = wrap.querySelectorAll(".ot-chip[data-mode]");
    for (let i = 0; i < chips.length; i++) {
      chips[i].onclick = function () {
        filterMode = this.dataset.mode;
        for (let j = 0; j < chips.length; j++) chips[j].classList.toggle("on", chips[j] === this);
        renderGrid();
      };
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeStudio();
    });
  }

  function openStudio() {
    ensureModal();
    renderGrid();
    document.getElementById("ot-backdrop").hidden = false;
  }

  function closeStudio() {
    const el = document.getElementById("ot-backdrop");
    if (el) el.hidden = true;
  }

  function mountNavControls() {
    const foot = document.querySelector(".site-foot");
    if (!foot || document.getElementById("ot-trigger")) return;
    const ctl = document.createElement("span");
    ctl.className = "theme-ctl";
    const t = byId[currentId] || THEMES[0];
    ctl.innerHTML =
      '<button type="button" class="theme-trigger" id="ot-trigger" title="Browse 41 ooda-theme presets & 82 wallpapers">' +
        '<span class="theme-dot"></span><span id="ot-cur-label">' + t.slug + ' (' + t.mode + ')</span>' +
      '</button>' +
      '<button type="button" class="theme-shuffle" id="ot-shuffle" title="Randomize theme & pixel-art wallpaper">&#x21bb;</button>';
    foot.appendChild(ctl);
    document.getElementById("ot-trigger").onclick = openStudio;
    document.getElementById("ot-shuffle").onclick = function () { shuffleTheme(false); };
  }

  const params = new URLSearchParams(window.location.search);
  const qTheme = params.get("theme");
  let saved = null;
  try { saved = sessionStorage.getItem(STORAGE_KEY); } catch (e) {}
  const initialId = (qTheme && byId[qTheme])
    ? qTheme
    : ((saved && byId[saved]) ? saved : randomThemeId(browserMode(), null));
  applyTheme(initialId, true);

  function initDom() {
    mountNavControls();
    if (params.get("theme-studio") === "1") openStudio();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDom);
  } else {
    initDom();
  }
})();
