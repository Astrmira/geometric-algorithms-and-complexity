"""Actual full sixteen stock and all fifteen-point restrictions; independently certify zero-hole banks."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,row,dot,mask,det
from circuits import verify
import json
D=Path(__file__).parent
P=[[F(x)for x in r.split()]for r in (D/'alternative16.txt').read_text().splitlines()[1:]]
def actual(P,full=False):
 n=len(P);T,raw,W=catalogue(P)
 H=[I for I in C(range(n),5)if all(mask(J)not in T for J in C(I,3))]
 Z=dict(n=n,strict_triples=len(T),safe_fives=len(H))
 if full:
  Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
  G,N=verify(Y,lastplus=False);assert T==set(G)
  A,nc=verify(Y,k=2,lastplus=False);assert nc==N
  gp3=all(det([row([*P[i],F(1)])for i in J])for J in C(range(n),4))
  gp4=all(det([Y[i]for i in J])for J in C(range(n),5));assert gp3 and gp4
  Z.update(P=[[str(x)for x in p]for p in P],strict_pairs=len(A),pair_masks=A,triple_masks=sorted(T),physical_witnesses=W,safe_five_masks=[mask(I)for I in H],circuits=N,raw_score_checks=raw,physical_distance_checks=n*len(T),affine4_GP=gp3,lifted5_GP=gp4)
  if not H:
   Z['all_five_cover']=[(I,next(J for J in C(I,3)if mask(J)in T))for I in C(range(n),5)]
 return Z
def main():
 z=actual(P,True);assert z['strict_triples']==210 and z['safe_fives']==13
 R=[]
 for i in range(16):
  q=actual(P[:i]+P[i+1:]);q['deleted']=i;R.append(q);print(i,q['strict_triples'],q['safe_fives'],flush=True)
 assert [q['deleted']for q in R if not q['safe_fives']]==[13,15]
 A=[]
 for i,t in ((13,182),(15,180)):
  q=actual(P[:i]+P[i+1:],True);q['deleted']=i;assert q['strict_triples']==t and q['safe_fives']==0
  A.append(q);print('CRITICAL',i,q['strict_triples'],q['strict_pairs'],q['circuits'],len(q['all_five_cover']),flush=True)
 (D/'replay.json').write_text(json.dumps(dict(parent=z,all_deletions=R,critical=A),indent=2,sort_keys=True))
if __name__=='__main__':main()
