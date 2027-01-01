export function repTurns({angles,low,high}){
  const angle=n=>Number.isFinite(n)&&n>=0&&n<=180;
  if(!angle(low)||!angle(high)||low>=high||!Array.isArray(angles))throw new RangeError('bounds');
  const reps=[];
  let start=null,bottom=null;
  for(const [i,n] of angles.entries()){
    if(n===null){start=null;bottom=null;continue;}
    if(!angle(n))throw new RangeError('sample');
    if(n>=high){
      if(bottom!==null)reps.push({start,bottom,end:i});
      start=i;
      bottom=null;
    }else if(start!==null&&n<=low&&(bottom===null||n<angles[bottom])) bottom=i;
  }
  return reps;
}
