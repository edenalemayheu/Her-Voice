import {describe,expect,it} from 'vitest';
import {getServices,getRightsArticles,getRightsArticle} from './index';

describe('mock API',()=>{
  it('filters placeholder services by region and category',async()=>{
    const items=await getServices({region:'Addis Ababa',category:'One-Stop Centers'});
    expect(items.length).toBeGreaterThan(0);
    expect(items.every(x=>x.region==='Addis Ababa'&&x.category==='One-Stop Centers')).toBe(true);
    expect(items.every(x=>x.phone===null&&x.verificationStatus==='pending')).toBe(true);
  });
  it('filters rights articles and finds neutral slugs',async()=>{
    const items=await getRightsArticles({source:'Constitution'});
    expect(items.length).toBeGreaterThan(0);
    expect(items.every(x=>x.source==='Constitution')).toBe(true);
    expect(await getRightsArticle('life-and-safety')).toMatchObject({legalReviewStatus:'pending',sourceLink:null});
  });
});
