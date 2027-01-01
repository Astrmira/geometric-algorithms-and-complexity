#!/usr/bin/env python3
import itertools,hashlib,json,time,argparse
from pathlib import Path
from pysat.solvers import Solver
from generate import generate
from rankcuts import extend
def gen(n=21,rankcuts=True):
    nv,C,g,Y,O=generate(n,'base')
    if rankcuts:nv,C,g,_=extend(n,nv,C,g,Y,O)
    def add(k,c):
        C.append(tuple(c));g[k]=g.get(k,0)+1
    for i,j,k in itertools.combinations(range(n),3):add('height_two',(Y[i,j],Y[j,k]))
    Z=[]
    for i in range(n):
        nv+=1;z=nv;Z.append(z)
        B=[Y[j,i] for j in range(i)]+[Y[i,j] for j in range(i+1,n)]
        for l in B:add('isolated',(-z,l))
        add('isolated',[z]+[-l for l in B])
    # Proven actual no-isolated height2 bound is 20; thus a real n21 candidate
    # must have at least one isolated label (symmetric axis definitions).
    if n>20:add('must_isolated',Z)
    return nv,C,g,Y,O,Z
def main():
    p=argparse.ArgumentParser();p.add_argument('--n',type=int,default=21);p.add_argument('--base',action='store_true');p.add_argument('--proof',action='store_true');p.add_argument('--solver',default='cadical300');p.add_argument('--prefix',default='sector21-height2');o=p.parse_args();t=time.time()
    nv,C,g,Y,O,Z=gen(o.n,not o.base);path=Path(o.prefix);fn=path.with_suffix('.cnf')
    with fn.open('w') as f:
        f.write(f'p cnf {nv} {len(C)}\n')
        for cl in C:f.write(' '.join(map(str,cl))+' 0\n')
    h=hashlib.sha256(fn.read_bytes()).hexdigest();print('height2 input',nv,len(C),g,h,flush=True)
    path.with_suffix('.manifest.json').write_text(json.dumps(dict(n=o.n,base=o.base,vars=nv,clauses=len(C),groups=g,sha256=h),indent=2))
    with Solver(name=o.solver,bootstrap_with=C,with_proof=o.proof) as s:
        ans=s.solve();print('SAT' if ans else 'UNSAT','elapsed',time.time()-t,s.accum_stats(),flush=True)
        if ans:
            m=s.get_model();v={abs(x):x>0 for x in m};path.with_suffix('.model.json').write_text(json.dumps(dict(n=o.n,model=m,Y={','.join(map(str,k)):v[l] for k,l in Y.items()},O={','.join(map(str,k)):v[l] for k,l in O.items()})))
        elif o.proof:
            p=s.get_proof();assert p is not None;fn=path.with_suffix('.drat');fn.write_text('\n'.join(p)+'\n');print('proof',len(p),hashlib.sha256(fn.read_bytes()).hexdigest(),flush=True)
if __name__=='__main__':main()
