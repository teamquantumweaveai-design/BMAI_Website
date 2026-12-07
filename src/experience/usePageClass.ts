import {useEffect} from 'react';

/**
 * Marks <html> with a page class while a page is mounted (e.g. "page-home"), so page-specific styles
 * can use a plain class selector. This replaces :root:has(...) selectors, which forced the browser to
 * re-check the whole document on every class or DOM change and made scrolling slow.
 */
export default function usePageClass(...names:string[]){
 const key=names.join(' ');
 useEffect(()=>{
  const list=key.split(' ');
  document.documentElement.classList.add(...list);
  return()=>document.documentElement.classList.remove(...list);
 },[key]);
}
