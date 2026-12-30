"""Exact cell-wise support/transfer covering disjunctions."""
from phase_cells import *
import json
from pathlib import Path
T=10**6
def intpair(z):
 a,b=z
 assert (a*T).denominator==(b*T).denominator==1
 return int(a*T),int(b*T)
def rel_vectors(S):return [(-y,x) for x,y in phase_vectors(S)]
@lru_cache(None)
def threshold(S,k):
 w=rel_vectors(S)[k];lo,hi=gap((F(1),F(0)),w)
 return intpair(rounded(lo,hi))
def transfer_cell(cell_data,S):
 R0,R1,A,B,u,r,dp,dr,shifts,supports=cell_data
 et=(R1-1/R1)*dp+dr/(R0*P0)
 Z=[]
 for k,w in enumerate(rel_vectors(S)):
    if k==0:
       Z.append([[0,0],[0,0]]);continue
    if k==4*S:
       Z.append([[T,T],[T,T]]);continue
    v=(u[0]*w[0]-u[1]*w[1],u[0]*w[1]+u[1]*w[0])
    AA,BB,CC=triplet(u,v,r)
    p,q=threshold(S,k)
    assert F(p,T)<=AA[1] and AA[0]<=F(q,T)
    Z.append([intpair(rounded(lo-et,hi+et)) for lo,hi in (BB,CC)])
 return Z
@lru_cache(None)
def data_exact(M,K,RL,RH,S):
 assert 1<=M<=64 and 1<=K<=16 and 1<=S<=64 and 1<RL<RH
 out={"M":M,"K":K,"RL":str(RL),"RH":str(RH),"S":S,"T":T,"normals":normals(),"thresholds":[threshold(S,k) for k in range(4*S+1)],"cells":[]}
 for i in range(4*M):
    for j in range(K):
       d=cell(M,K,i,j,RL,RH)
       out["cells"].append({"shift":[intpair(z) for z in d[-2]],"support":[intpair(z[-2:]) for z in d[-1]],"transfer":transfer_cell(d,S)})
 return out

def rows_cover(data,packages):
 """Each output sparse row is interpreted as <=0. Check all exact cells are covered.
 Package definitions: shift(k,side,bound); support(i,normal,side,bound);
 transfer(i,sample,endpoint,side,bound). side=+1 upper, -1 lower.
 All bounds are signed integer millionths.
 """
 n=len(data['cells']);assert len(packages)>0
 covered=set();rows=[]
 for pkg in packages:
    kind,*args=pkg
    if kind=='shift':
       k,side,bound=args
       assert type(k)==type(side)==type(bound)==int and k in (0,1) and side in (-1,1)
       row=[(87,side*(1-F(bound,T))),(84+k,-side)]
       C={l for l,d in enumerate(data['cells']) if (d['shift'][k][1]<=bound if side==1 else d['shift'][k][0]>=bound)}
       rr=[row]
    elif kind=='support':
       i,k,side,bound=args
       assert all(type(z)==int for z in args) and 0<=i<28 and 0<=k<len(data['normals']) and side in (-1,1)
       a,b,c=data['normals'][k]
       row=[(i,side*a),(28+i,side*b),(56+i,side*c),(87,-side*F(bound,T))]
       C={l for l,d in enumerate(data['cells']) if (d['support'][k][1]<=bound if side==1 else d['support'][k][0]>=bound)}
       rr=[row]
    elif kind=='transfer':
       i,k,endpoint,side,bound=args
       assert all(type(z)==int for z in args) and 0<=i<28 and 0<k<4*data['S'] and endpoint in (0,1) and side in (-1,1)
       lo,hi=data['thresholds'][k];off=28*(1+endpoint)
       # upper: if actual theta0 < lo then theta_ep <= bound.
       # lower: if actual theta0 > hi then theta_ep >= bound.
       a=lo if side==1 else hi
       rr=[[(i,-side),(87,side*F(a,T))],[(off+i,side),(87,-side*F(bound,T))]]
       C={l for l,d in enumerate(data['cells']) if (d['transfer'][k][endpoint][1]<=bound if side==1 else d['transfer'][k][endpoint][0]>=bound)}
    else:raise AssertionError(kind)
    assert C,('empty package',pkg)
    covered |= C
    for row in rr:
       row=tuple(sorted((i,F(a)) for i,a in row if a))
       if row not in rows:rows.append(row)
 assert len(covered)==n,('uncovered parameter cells',sorted(set(range(n))-covered))
 return rows

if __name__=='__main__':
 import sys
 assert len(sys.argv)==6
 M,K,S=map(int,sys.argv[1:4]);RL=F(15811,5000);RH=F(8101,2500)
 path=Path(sys.argv[4]);G=F(sys.argv[5]);assert RL*RL<10<G<RH*RH
 # Build progressively, print from outer loop to document progress.
 V={"M":M,"K":K,"RL":str(RL),"RH":str(RH),"S":S,"T":T,"normals":normals(),"thresholds":[threshold(S,k) for k in range(4*S+1)],"cells":[]}
 for i in range(4*M):
    for j in range(K):
       d=cell(M,K,i,j,RL,RH);V["cells"].append({"shift":[intpair(z) for z in d[-2]],"support":[intpair(z[-2:]) for z in d[-1]],"transfer":transfer_cell(d,S)})
    if i%4==0:print("EXACT CACHE",i,4*M,len(V["cells"]),flush=True)
 with path.open('x') as f:json.dump(V,f,separators=(',',':'),sort_keys=True)
 print("CACHE",len(V["cells"]),len(V["normals"]),len(V["thresholds"]),path,flush=True)
