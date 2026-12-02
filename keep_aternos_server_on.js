// ==UserScript==
// @name         Keep aternos server on
// @version      V1.0.0
// @description  keeps pressing the +1min button to keep the server on; make sure to use an adblocker, else it won't work
// @author       OrdinaryApple
// @icon         https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.KobyOwFDe7SGXYfwPzXWdgAAAA%3Fpid%3DApi&f=1&ipt=f23ddf59cf8390e1090c2e19ba7e642eb8ef7da43291e7e781c2d445f18bc43c&ipo=images
// @match        https://aternos.org/*
// @match        https://*.aternos.org/*
// @require      https://code.jquery.com/jquery-3.7.1.min.js
// @grant        none

// ==/UserScript==

(function() {

    'use strict';
//add a "web audio audio context" to make the tab not get throttled
const audioContext = new AudioContext();



function pressPlusOneButton() {
 setInterval(function() {
   //+1 button's class
      var doc1 = $(document).find(".btn.btn-tiny.btn-success.server-extend-end");
      console.log("Elements found:", doc1.length);
    doc1.each(function() {
        //check if start button has the text start to avoid misclicks and check to see if the button is visible to click it
        if ($(this).text().trim() == "1" && $(this).is(":visible")) {
           //Click
           $(this).click();
       }
    });
   }, 1000);
 }
pressPlusOneButton();

})();
