import {describe,expect,it,vi} from 'vitest';
import {digitalSafetyWarning,quickExit} from './safety';

describe('safety helpers',()=>{
  it('clears only session state then replaces the page on Quick Exit',()=>{
    const clear=vi.fn(),replace=vi.fn();
    quickExit({clear},{replace});
    expect(clear).toHaveBeenCalledOnce();
    expect(replace).toHaveBeenCalledWith('https://www.google.com');
  });
  it('warns about changes that may alert the other person',()=>{
    const warning=digitalSafetyWarning();
    expect(warning).toContain('can alert them');
    expect(warning).toContain('safer alternative');
  });
});
