import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
let initialLanguage='en';
try{const prefs=JSON.parse(localStorage.getItem('ss_prefs')||'{}');if(prefs.language==='am')initialLanguage='am'}catch{/* use English until preferences are readable */}
void i18n.use(initReactI18next).init({resources:{en:{translation:{home:'Home',help:'Get help now',services:'Find a service',learn:'Learn',report:'Report',rights:'Know Your Rights',counselors:'Talk to a counselor',privacy:'Privacy',urgent:'Need urgent help?',quickExit:'Exit',language:'Language',theme:'Theme',intro:'You are not alone. You are in control.',notFault:'This is not your fault.',pending:'Pending verification'}},am:{translation:{home:'መነሻ',help:'አሁን እርዳታ ያግኙ',services:'አገልግሎት ይፈልጉ',learn:'ይማሩ',report:'ክስተት ያሳውቁ',rights:'መብቶችዎን ይወቁ',counselors:'ከአማካሪ ጋር ይነጋገሩ',privacy:'ግላዊነት',urgent:'አስቸኳይ እርዳታ ይፈልጋሉ?',quickExit:'ውጣ',language:'ቋንቋ',theme:'ገጽታ',intro:'ብቻዎን አይደሉም። ውሳኔው የእርስዎ ነው።',notFault:'ይህ የእርስዎ ጥፋት አይደለም።',pending:'ማረጋገጫ በመጠባበቅ ላይ'}}},lng:initialLanguage,fallbackLng:'en',interpolation:{escapeValue:false}});
export default i18n;
