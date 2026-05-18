/** Light theme by default; removes legacy .dark class from html. */
export default function ThemeScript() {
  const code = `(function(){try{
document.documentElement.classList.remove('dark');
}catch(e){}})()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
