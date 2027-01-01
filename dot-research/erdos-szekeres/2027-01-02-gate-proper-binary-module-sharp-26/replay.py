from pathlib import Path
import argparse,tempfile,subprocess
from check import read,bank_stats,main,check_profile
P=Path(__file__).resolve().parent
p=argparse.ArgumentParser();p.add_argument('--type',nargs=2,type=int);p.add_argument('--depth4-control',action='store_true');q=p.parse_args()
T=[(2,12),(2,10)]if q.type is None else[tuple(q.type)]
assert all(t in((2,12),(2,10))for t in T)
if q.depth4_control:
 with tempfile.TemporaryDirectory()as d:
  D=Path(d);A=[]
  for j,src in enumerate(('solve-depth4-control.cpp','solve-demand.cpp')):
   exe=D/f'solver{j}';f=D/f'bank{j}.txt'
   subprocess.run(['g++','-O3','-std=c++17',str(P/src),'-o',str(exe)],check=True)
   with f.open('w')as o:subprocess.run([str(exe),'2','12','1','4'],stdout=o,check=True)
   t,X=read(f);A.append({k:{(n,v)for n,v,z in W}for k,W in X.items()})
  assert A[0]==A[1] and sum(map(len,A[0].values()))==326
  print('MATCH independent projected-vs-demand depth4 control 326 profiles',flush=True)
 raise SystemExit
with tempfile.TemporaryDirectory()as d:
 D=Path(d);exe=D/'solver'
 subprocess.run(['g++','-O3','-std=c++17',str(P/'solve-demand.cpp'),'-o',str(exe)],check=True)
 F=[]
 for m,b in T:
  f=D/f'type-{m}-{b}.txt';old=P/f'es-proj-closure-{m}-{b}-full.txt'
  with f.open('w')as o:subprocess.run([str(exe),str(m),str(b),'1'if b==12 else'0','40'],stdout=o,check=True)
  t,A=read(f);u,B=read(old);assert t==u==(m,b)
  assert {k:{(n,v)for n,v,s in X}for k,X in A.items()}=={k:{(n,v)for n,v,s in X}for k,X in B.items()}
  x,y=bank_stats(f),bank_stats(old)
  assert all(x[k]==y[k]for k in('states','splits','local_profiles','front_counts'))
  # Every replayed witness independent full coordinate check.
  assert all((n,v)==check_profile(t,p,r,s)for(p,r),X in A.items()for n,v,s in X)
  F.append(f);print('MATCH native complete seven-coordinate bank',t,x['states'],x['local_profiles'],flush=True)
 if len(F)==2:
  R=main(F);assert all(x['maximum']==26 for x in R['cross_type_relaxed_joins']);print('MATCH both native banks and true proper-node upper 26',flush=True)
