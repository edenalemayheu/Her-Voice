export function quickExit(session:{clear:()=>void},location:{replace:(url:string)=>void}){session.clear();location.replace('https://www.google.com')}
export function digitalSafetyWarning(){return 'Changing passwords or blocking someone can alert them. Consider a safer alternative or seek trusted support first.'}
