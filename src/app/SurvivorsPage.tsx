import {useState,type FormEvent} from 'react';

type Story={name:string;story:string;photo?:string};

export default function SurvivorsPage(){
 const [stories,setStories]=useState<Story[]>([]);
 const [sent,setSent]=useState(false);
 const [photo,setPhoto]=useState('');
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=e.currentTarget;const data=new FormData(form);setStories(current=>[{name:String(data.get('name')||'A survivor'),story:String(data.get('story')),photo:photo||undefined},...current]);form.reset();setPhoto('');setSent(true)};
 return <><div className="eyebrow">You deserve to be heard</div><h1>Survivors' page</h1>
 <section className="hero"><h2>Your story belongs to you</h2><p>Abuse is never the survivor’s fault. You have nothing to be ashamed of; the responsibility belongs to the person who chose to cause harm. Speaking up is always your choice, and you can share only what feels safe. You deserve to be believed, respected and supported.</p></section>
 <div className="banner warn">Sharing here is optional. Please protect your privacy: avoid names, locations or details that could identify you or someone else. This demo keeps stories only in this page session and does not send them anywhere.</div>
 <section className="card"><h2>Share your experience</h2><p>You can use a name or share anonymously. A photo is optional.</p><form onSubmit={submit}>
 <label className="field">Name or chosen name <span className="muted">(optional)</span><input name="name" maxLength={60} placeholder="Leave blank to share as A survivor"/></label>
 <label className="field">Your experience<textarea name="story" required maxLength={3000} placeholder="Share only what you feel comfortable sharing."/><small>You can leave out any details you want. Maximum 3,000 characters.</small></label>
 <label className="field">Photo <span className="muted">(optional)</span><input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file){const reader=new FileReader();reader.onload=()=>setPhoto(String(reader.result||''));reader.readAsDataURL(file)}else setPhoto('')}}/></label>
 {photo&&<img src={photo} alt="Selected photo preview" className="story-photo"/>}
 <label className="consent"><input type="checkbox" required/> I understand this story will be visible on this page during this session, and I choose to share it.</label>
 <button className="btn">Share my experience</button>{sent&&<p role="status">Your experience has been added to this session. Thank you for sharing at your own pace.</p>}
 </form></section>
 <h2>Shared experiences</h2>{stories.length===0?<div className="card"><p>No experiences have been shared in this session yet. Whenever you are ready, your voice matters.</p></div>:<div className="list">{stories.map((item,i)=><article className="card story-card" key={i}><h3>{item.name}</h3>{item.photo&&<img className="story-photo" src={item.photo} alt={`Photo shared by ${item.name}`}/>}<p className="story-text">{item.story}</p></article>)}</div>}
 </>;
}
