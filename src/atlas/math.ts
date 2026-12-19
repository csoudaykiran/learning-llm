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

// Normalized illustrations, not format decoders.
export const layouts=['Uniform','Dense center','Growing steps'];
export const capacities=[4,8,16,32];
export function grid(shape:number){
  const positive=[
    [1,3,5,7,9,11,13,15].map(v=>v/15),
    [.035,.11,.19,.29,.41,.56,.74,1],
    [1,2,3,4,6,8,12,16].map(v=>v/16)
  ][shape];
  return [...positive.slice().reverse().map(x=>-x),...positive];
}
export function closest(x:number,shape:number){
  const marks=grid(shape);
  const stored=marks.reduce((a,b)=>Math.abs(x-b)<Math.abs(x-a)-1e-12?b:a);
  return {stored,error:Math.abs(x-stored),index:marks.indexOf(stored)};
}
