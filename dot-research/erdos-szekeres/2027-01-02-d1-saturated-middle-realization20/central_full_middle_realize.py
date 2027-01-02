#!/usr/bin/env python3
"""Exact coordinates for necessary 6-middle patterns, LP only discovery."""
import itertools,json,pathlib,math
import numpy as np
from scipy.optimize import linprog
from sector_virtual_sweep import det,chains,convex
R=json.load(open('central-full-middle-signotope20.json'));T=list(itertools.combinations(range(6),3));out=[]
for h,r in enumerate(R):
 # y0=0, x_i=i; all inequalities are integer-coefficient linear in y.
 A=[]
 for i in range(5):
  v=[0]*6;v[i]=1;v[i+1]=-1;A.append(v[1:])
 for m,(i,j,k) in enumerate(T):
  v=[0]*6;v[i]=k-j;v[j]=-(k-i);v[k]=j-i # orientation determinant
  s=1 if r['mask']>>m&1 else -1;A.append([-s*x for x in v[1:]])
 z=linprog(np.ones(5),A_ub=np.array(A),b_ub=-np.ones(len(A)),bounds=[(0,None)]*5,method='highs')
 if not z.success:out.append(dict(id=h,status='NOT_FOUND_EQUAL_X',message=z.message));continue
 y=[0]+[round(float(x)*1000) for x in z.x];P=list(zip(range(6),y));assert all(P[i][1]<P[i+1][1] for i in range(5));m=sum((1<<j) for j,t in enumerate(T) if det(*(P[i] for i in t))>0);assert m==r['mask'] and all(det(*(P[i] for i in t)) for t in T);assert chains(P,list(range(6)))==(2,2)
 # Place universal negative-track endpoints with strict cap turns.
 H=max(y)+1;S=(-100,2*H);V=(100,-4*H);Q=[S]+P+[V];assert all(det(*q) for q in itertools.combinations(Q,3));assert all(det(*q)<0 for q in itertools.combinations(Q,3) if q[0][1]>q[1][1]>q[2][1]);assert chains(Q,list(range(8)))[0]<=3 and chains(Q,sorted(range(8),key=lambda i:Q[i][1]))[1]<=3 and convex(Q)<=6
 out.append(dict(id=h,status='REAL',parent=P,stock=Q,mask=m,order=r['order'],chi=convex(Q)))
pathlib.Path('central-full-middle-realization20.json').write_text(json.dumps(out,indent=2));print('REAL',sum(a['status']=='REAL' for a in out),'of',len(out));print([a for a in out if a['status']!='REAL'])
