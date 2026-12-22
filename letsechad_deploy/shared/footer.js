// Shared footer. Edit the markup between the backticks to update all connected pages.
(()=>{
 const footer=document.querySelector('footer.le-foot');
 if(!footer)return;
 const content=`
<div class="le-base">
 <div class="le-columns">
  <div class="le-identity">
   <a class="le-sign" href="https://letsechad.com/">L’ets Echad</a>
   <p class="le-motto">“Into One Stick” · Ezekiel 37:19</p>
   <a class="le-address" href="https://letsechad.com/support">Give to L’ets Echad</a>
  </div>
  <nav aria-label="Footer About"><h2>About</h2>
   <a href="https://letsechad.com/about">About L’ets Echad</a>
   <a href="https://letsechad.com/about#mission">Our Mission</a>
   <a href="https://letsechad.com/about#matti">About Matti</a>
   <a href="https://letsechad.com/about#matti">Invite to Speak</a>
  </nav>
  <nav aria-label="Footer Learn"><h2>Learn</h2>
   <a href="https://letsechad.com/#start">Start Here</a>
   <a href="https://letsechad.com/para">Para: Uncovered</a>
   <a href="https://letsechad.com/teachings">All Teachings</a>
   <a href="https://letsechad.com/foundation">Free Course</a>
  </nav>
  <nav aria-label="Footer Resources"><h2>Resources</h2>
   <a href="https://letsechad.com/resources">All Resources</a>
   <a href="https://letsechad.com/glossary">Glossary</a>
   <a href="https://letsechad.com/resources#faq">FAQ</a>
   <a href="https://letsechad.com/shalom-7mQ92">Contact</a>
  </nav>
  <nav aria-label="Footer Support Israel"><h2>Support Israel</h2>
   <a href="https://letsechad.com/support#israel">Ways to Help</a>
   <a href="https://support.fidf.org">FIDF</a>
   <a href="https://secure.afmda.org">Magen David Adom</a>
   <a href="https://give.zakaworld.org">ZAKA</a>
  </nav>
 </div>
 <div class="le-end">
  <p><span>© 2026 L’ets Echad</span><a href="mailto:matti@letsechad.com">matti@letsechad.com</a><a href="https://letsechad.com/">letsechad.com</a><a href="https://letsechad.com/privacy">Privacy</a></p>
  <p>“They shall become one in My hand.” · Ezekiel 37:19</p>
 </div>
</div>
`;
 if(footer.innerHTML.trim()!==content.trim())footer.innerHTML=content;
})();
