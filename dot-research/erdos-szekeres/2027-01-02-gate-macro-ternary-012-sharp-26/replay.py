from pathlib import Path
import argparse,subprocess,tempfile
from check import read,main,check_witness
P=Path(__file__).resolve().parent
p=argparse.ArgumentParser();p.add_argument('--type',type=int,choices=[10,12,18,20]);q=p.parse_args()
T=[10,12,18,20]if q.type is None else[q.type]
with tempfile.TemporaryDirectory()as d:
 D=Path(d);exe=D/'solver';subprocess.run(['g++','-O3','-std=c++17',str(P/'solve-demand.cpp'),'-o',str(exe)],check=True)
 F=[]
 for b in T:
  f=D/f'type-{b}.txt';old=P/f'es-ternary-mixed{b}-012-full.txt'
  with f.open('w')as o:subprocess.run([str(exe),str(b),'0','1','2','40'],stdout=o,check=True)
  b0,g,q,A,ctx,C=read(f);b1,g1,q1,B,ctx1,C1=read(old)
  assert b0==b1==b and g==g1==(0,1,2)and q==q1 and C[:2]==C1[:2]
  assert [{(n,v)for n,v,t,b in V}for V in A]==[{(n,v)for n,v,t,b in V}for V in B]
  assert all(check_witness(v,i,ctx)for i,X in enumerate(A)for v in X)
  F.append(f);print('MATCH complete native ternary 012 local bank',b,C[:2],flush=True)
 if len(F)==4:
  R=main(F,False);assert R['pooled_max']==26;print('MATCH all native banks and complete pooled necessary join26',flush=True)
