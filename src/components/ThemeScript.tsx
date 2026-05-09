/** Runs before paint: legacy migrate, then auto-by-hour or saved light/dark. */
export default function ThemeScript() {
  const code = `(function(){try{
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
}catch(e){}})()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
