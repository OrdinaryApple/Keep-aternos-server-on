// ==UserScript==
// @name         Keep aternos server on
// @version      V0.1.0
// @description  keeps pressing the +1min button to keep the server on, make shure to use an adblocker, else it wont work
// @author       OrdinaryApple
// @icon         https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.KobyOwFDe7SGXYfwPzXWdgAAAA%3Fpid%3DApi&f=1&ipt=f23ddf59cf8390e1090c2e19ba7e642eb8ef7da43291e7e781c2d445f18bc43c&ipo=images
// @match        https://aternos.org/*
// @match        https://*.aternos.org/*
// @require      https://code.jquery.com/jquery-3.7.1.min.js
// @grant        none

// ==/UserScript==

(function() {
    'use strict';



/*
//jQuery check if correctly initialized
//console.log("jQuery:", typeof jQuery);
//console.log("jQuery version:", typeof jQuery !== "undefined" ? jQuery.fn.jquery : "Not loaded");

//make a function to auto start the server on opening page, its a function si it can easily be disabled
function autoStartServer() {
  $(document).ready(function() {
   //Start button's class
      var doc = $(document).find(".btn.btn-success.btn-huge.server-action-start");
      console.log("Elements found:", doc.length);
    doc.each(function() {
//        console.log("Button text:", JSON.stringify($(this).text()));

        //check if start button has the text start to advoid misclicks
        if ($(this).text().trim() == "Start") {

           //Test if if statments sucseeds
           console.log("Test");

           //Click
           $(this).click();
       }
    });
  });
 }
//just (un)comment this to enable/disable auto start
// autoStartServer();
*/


function pressPlusOneButton() {
 setInterval(function() {
   //+1 button's class
      var doc1 = $(document).find(".btn.btn-tiny.btn-success.server-extend-end");
      console.log("Elements found:", doc1.length);
    doc1.each(function() {
//        console.log("Button text:", JSON.stringify($(this).text()));

        //check if start button has the text start to advoid misclicks and check to see if the button is visble to klick it
        if ($(this).text().trim() == "1" && $(this).is(":visible")) {

           //Test if if statments sucseeds
           console.log("Test");

           //Click
           $(this).click();
       }
    });
}, 1000);

 }
//just (un)comment this to enable/disable the keeping server on
pressPlusOneButton();

})();
