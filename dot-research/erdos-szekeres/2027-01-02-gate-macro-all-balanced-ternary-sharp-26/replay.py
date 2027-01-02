from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
import argparse
from check import P,PATTERNS,read_multi,main,check_witness

def profile(R):
 return {G:(b,Q,[set((n,v)for n,v,t,k in V)for V in F])for G,(b,Q,F,ctx)in R.items()}
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--type',type=int,choices=(10,12,18,20));p.add_argument('--pattern',choices=PATTERNS);a=p.parse_args()
 with TemporaryDirectory()as d:
  D=Path(d)
  for b in ([a.type]if a.type else[10,12,18,20]):
   src='solve-multi.cpp'if b in(12,18)else'solve-fast.cpp';exe=D/'solve';run(['g++','-std=c++17','-O3',str(P/src),'-o',str(exe)],check=True)
   groups=([PATTERNS]if b in(12,18) else [[g]for g in PATTERNS])if a.pattern is None else [[a.pattern]]
   for G in groups:
    f=D/'bank.txt';print('replaying',b,G,flush=True)
    with f.open('w')as out:run([str(exe),str(b)]+G,stdout=out,check=True)
    R,C=read_multi(f)
    if b in(12,18):K,_=read_multi(P/f'es-ternary-mixed{b}-multi.txt');K={g:v for g,v in K.items()if g in R}
    else:K,_=read_multi(P/f'es-ternary-mixed{b}-{G[0]}-single.txt')
    assert profile(R)==profile(K)
    assert all(check_witness(w,i,ctx)for g,(b,Q,F,ctx)in R.items()for i,V in enumerate(F)for w in V)
    print('MATCH complete native projected profile bank',b,G,C,flush=True)
