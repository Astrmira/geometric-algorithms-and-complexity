import argparse,tempfile,subprocess
from pathlib import Path
from check import native,actual
P=Path(__file__).resolve().parent
a=argparse.ArgumentParser();a.add_argument('--type',nargs=2,type=int,choices=None);q=a.parse_args()
types=[(2,12),(2,18)] if q.type is None else[tuple(q.type)]
assert all(t in((2,12),(2,18))for t in types)
with tempfile.TemporaryDirectory()as d:
 D=Path(d);exe=D/'solver';subprocess.run(['g++','-O3','-std=c++17',str(P/'solve-bottom-symmetric.cpp'),'-o',str(exe)],check=True)
 for m,b in types:
  f=D/f'{m}-{b}.txt'
  with f.open('w')as out:subprocess.run([str(exe),str(m),str(b),'1','40'],stdout=out,check=True)
  A=native(f);B=native(P/f'type-{m}-{b}.txt')
  assert all(A[k]==B[k]for k in('type','maximum_inner','states','legal_splits','pairs','peak','levels'))
  assert actual(A,b)['physical']['convexity']==6
  print('MATCH complete native',m,b,A['maximum_inner'],A['states'],flush=True)
