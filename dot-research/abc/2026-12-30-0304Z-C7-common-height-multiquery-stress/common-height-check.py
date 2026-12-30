#!/usr/bin/env python3
from pathlib import Path
from itertools import combinations,product
from fractions import Fraction as F
import json
def check(cert,stresses):
 raw=[list(map(int,l.split())) for l in cert.splitlines()];P=raw[1:22]
 T=[{i,7+j,14+4*(i+j)%7} for i,j in product(range(7),repeat=2)]
 def det4(Q):
  a,b,c=[[p[k]-Q[0][k] for k in range(3)] for p in Q[1:]]
  return -(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
 shared=0
 for i,j in combinations(range(49),2):
  if not T[i]&T[j]:continue
  assert len(T[i]&T[j])==1
  q=sorted(T[i]^T[j]);assert len(q)==4 and det4([P[k] for k in q])!=0
  shared+=1
 out=[];covered=set()
 for stress in stresses:
  rows=set(stress["rows"]);terms=stress["terms"]
  assert not covered&rows;covered|=rows
  S={i:[F(0)]*4 for i in rows};H=[F(0)]*21;total=F(0)
  assert {i for i,j,w in terms}==rows
  for i,j,w in terms:
   w=F(w);assert w>0 and i in rows and 0<=j<21
   s=1 if j in T[i] else -1;total+=w
   for k,x in enumerate(P[j]+[1]):S[i][k]+=s*w*x
   H[j]+=s*w
  assert all(v==[0]*4 for v in S.values()) and H==[0]*21 and total==1
  out.append(dict(query_indices=sorted(rows),terms=len(terms),score_residuals=4*len(rows),height_residuals=21))
 return dict(shared_triangle_pairs=shared,disjoint_infeasible_query_cores=out,common_height_trace_upper_bound=49-len(out))
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 print(json.dumps(check((root/"cert.txt").read_text(),json.loads((root/"common-height-stresses.json").read_text())),indent=2,sort_keys=True))
