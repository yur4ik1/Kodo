/** Dark-only for now. Light / auto palette disabled - see commented block. */
export default function ThemeScript() {
  const code = `(function(){try{
document.documentElement.classList.add('dark');
/* Light theme disabled:
var P='kodo-theme-pref',L='kodo-theme';
var pref=localStorage.getItem(P);
if(pref!=='auto'&&pref!=='light'&&pref!=='dark'){
  var leg=localStorage.getItem(L);
  if(leg==='dark'||leg==='light'){pref=leg;localStorage.setItem(P,pref)}
  else pref='auto';
}
function hour(){var h=(new Date()).getHours();return (h>=7&&h<20)?'light':'dark'}
var r=(pref==='light'||pref==='dark')?pref:hour();
if(r==='dark')document.documentElement.classList.add('dark');
else document.documentElement.classList.remove('dark');
*/
}catch(e){}})()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
