export type Lang='en'|'am';
export type Verification='pending'|'verified'|'outdated';
export interface Service {id:string;name:string;category:string;region:string;zone:string;woreda:string;description:string;phone:null;address:string;languages:string[];accessibility:string[];cost:'Free'|'Varies';contactMethods:string[];acceptsChildren:boolean;acceptsMen:boolean;verificationStatus:Verification;verifiedAt:null}
export interface EmergencyEntry {label:string;number:null;verificationStatus:'pending';verifiedAt:null}
export interface Contact {nickname:string;phone:string;relationship:string;displayName?:string}
export interface ReportPayload {forWhom:string;what:string[];when:string;where:string;danger:string;medical:string;description:string;contactMethod:string;consent:boolean;attachment?:File}
