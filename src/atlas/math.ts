// An endpoint-inclusive teaching grid. Inputs are integer hundredths.
export function encode(percent:number, bits:number, span=1) {
  if (!Number.isInteger(bits)||bits<1||bits>32||![1,10].includes(span)||
      !Number.isInteger(percent)||percent<0||percent>100*span) throw new RangeError('Outside the grid');
  const count=2**bits, gaps=count-1, target=percent/100;
  const index=Math.floor((percent*gaps+50*span)/(100*span));
  const stored=span*index/gaps;
  const diff=Math.abs(100*span*index-percent*gaps);
  return {bits,span,count,gaps,target,index,stored,
    code:index.toString(2).padStart(bits,'0'), error:diff/(100*gaps),
    pass:diff<gaps, mb:bits*125};
}
export const fmt=(x:number)=>Number(x.toFixed(5)).toString();
export const clamp=(x:number,max:number)=>Math.max(0,Math.min(max,x));
