
const A=liftedSigns(input.P,input.M),D=gpBlockers(A);assert(Array.from(A.signs).map(x=>x>0?'+':'-').join('')===signs,'exact base lifted geometry');return tripleShell(A,D);