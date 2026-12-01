// ==UserScript==
// @name         Keep aternos server on
// @version      V0.2
// @description  keeps pressing the +1min button to keep the server on, also clicks away the ad blocker popup
// @author       OrdinaryApple
// @icon         https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.KobyOwFDe7SGXYfwPzXWdgAAAA%3Fpid%3DApi&f=1&ipt=f23ddf59cf8390e1090c2e19ba7e642eb8ef7da43291e7e781c2d445f18bc43c&ipo=images
// @match        https://aternos.org/*
// @match        https://*.aternos.org/*
// @require      https://code.jquery.com/jquery-3.7.1.min.js
// @grant        none

// ==/UserScript==

(function() {
    'use strict';

//jQuery check if correctly initialized
console.log("jQuery:", typeof jQuery);
console.log("jQuery version:", typeof jQuery !== "undefined" ? jQuery.fn.jquery : "Not loaded");



  $(document).ready(function() {
    var doc = $(document).find(".btn.btn-white.siDukdmdwzFE");
      console.log("Elements found:", doc.length);
    doc.each(function() {
//        console.log("Button text:", JSON.stringify($(this).text()));
       if ($(this).text().trim() == "Toch doorgaan met adblocker") {
           
           //Test if if statments sucseeds
           console.log("Test");
           
           //Try to click 
           $(this).click();
       }
    });
  });
})();


//Note to future self: try to get an trusted klick
