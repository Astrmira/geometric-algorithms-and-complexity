#!/usr/bin/env python3
"""Fixed analytic connected source, strict local state-translation gauge example."""
import collections,json
# vA,zA,vB,zB,w,uA,uB
rows=[(0,4,1),(0,5,1),(2,4,3),(2,6,3)]
q=len(rows);o=3*q;N=3*o+q
occ=[(v,j,j//2,k) for j,row in enumerate(rows) for k,v in enumerate(row)]
owned=[[] for _ in range(7)]
for k,(v,j,block,l) in enumerate(occ):owned[v].append(k)
nxt=[None]*o
for ks in owned:
 for i,k in enumerate(ks):nxt[k]=ks[(i+1)%len(ks)]
edges=[];wv={};yv={};wt={};yt={};gar={};mult={}
def add(a,b,key,w):
 e=len(edges);edges.append((a,b,key,w));return e
for k in range(o):
 for p in [0,1]:
  y=k if p==0 else nxt[k];z=2*k+1-p
  wv[k,p]=add(z,2*o+k,("WV",k,p),2)
  yv[z]=add(2*o+y,z,("YV",y,k,p),2)
for j in range(q):
 for l in range(3):
  k=3*j+l;z=2*k+1;c=2 if l==0 else 1
  wt[j,l]=add(z,2*o+o+j,("WT",j,l),c)
  yt[j,l]=add(2*o+o+j,z,("YT",j,l),c)
for z in range(2*o):
 qz=2+(2 if (z//2)%3==0 else 1) if z%2 else 2
 gar[z]=add(z,z,("G",z),4-qz)
def check(M):
 assert len(M)==N and len({edges[e][0] for e in M})==N and len({edges[e][1] for e in M})==N
def decode(M):
 check(M);p=[None]*o;t=[None]*q
 for e in M:
  key=edges[e][2]
  if key[0]=="WV":p[key[1]]=key[2]
  if key[0]=="WT":t[key[1]]=key[2]
 assert all(p[3*j+l]==1 for j,l in enumerate(t))
 coherent=all(len({p[k] for k in ks})==1 for ks in owned)
 return p,t,coherent
bank=[]
for state in range(4):
 a=state&1;b=(state>>1)&1
 p=[None]*o;wsel=[None]*q;ysel=[None]*q
 for block in (0,1):
  bb=b^block;j=2*block
  p[3*j:3*j+3]=[a,1-a,1-a]
  p[3*(j+1):3*(j+1)+3]=[bb,1-bb,1-bb]
  wsel[j]=0 if a else (1 if not bb else 2)
  wsel[j+1]=0 if bb else (1 if not a else 2)
  if a==bb: ysel[j:j+2]=wsel[j:j+2]
  else: ysel[j:j+2]=wsel[j:j+2][::-1]
 # Shared w phases identical automatically.
 W={wv[k,p[k]] for k in range(o)}|{wt[j,l] for j,l in enumerate(wsel)}
 S={edges[e][0] for e in W};assert len(S)==o+q
 Ytests={yt[j,l] for j,l in enumerate(ysel)};SY={edges[e][1] for e in Ytests}
 assert len(SY)==q and SY<=S
 M=W|Ytests|{yv[z] for z in S-SY}|{gar[z] for z in range(2*o) if z not in S}
 check(M);assert decode(M)[0]==p;bank.append(M)
sets=[{i for i,M in enumerate(bank) if e in M} for e in range(len(edges))]
assert all(len(S)==edges[e][3] for e,S in enumerate(sets))
# block affiliation of giant endpoint's original row/label.
def block(v):
 i=v%N
 if i<2*o:return occ[i//2][2]
 j=i-2*o
 if j<o:return occ[j][2]
 return (j-o)//2
newsets=[]
cross=[]
adj=[set() for _ in range(2*N)]
for e,S in enumerate(sets):
 a,b,*_=edges[e];b+=N
 ta=2*block(a);tb=2*block(b)
 Sa={i^ta for i in S};Sb={i^tb for i in S};assert Sa==Sb;newsets.append(Sa)
 if S:
  adj[a].add(b);adj[b].add(a)
  if ta!=tb:cross.append((e,sorted(S)))
seen={0};todo=[0]
while todo:
 v=todo.pop()
 for w in adj[v]-seen:seen.add(w);todo.append(w)
assert len(seen)==2*N
newbank=[{e for e,S in enumerate(newsets) if a in S} for a in range(4)]
before=[decode(M)[2] for M in bank];after=[decode(M)[2] for M in newbank]
assert not any(before) and after[0]
print(json.dumps({"clauses":rows,"giant_AB_side":N,"actual_edges":len(edges),"support_connected":len(seen)==2*N,"cross_block_positive_edges":cross,"before_coherent":before,"after_coherent":after,"translated_state0_phases":decode(newbank[0])[0],"selected_witness_positions":decode(newbank[0])[1]},sort_keys=True,indent=2))
