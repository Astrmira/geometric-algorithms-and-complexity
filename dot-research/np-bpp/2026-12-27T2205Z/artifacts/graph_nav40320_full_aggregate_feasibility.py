#!/usr/bin/env python3
"""Actual count-only full activation/terminal aggregate model; exact verify any feasible assignment."""
import json,collections,sys,numpy as np
from scipy.optimize import milp,LinearConstraint,Bounds
from scipy.sparse import lil_matrix
X=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]))['rows'];Zreg=json.load(open(sys.argv[3]));Kreg=json.load(open(sys.argv[4]));S=json.load(open(sys.argv[5]))
def menus(p):
 M={}
 for line in open(p):
  if line.startswith('REGION'):cur=int(line.split()[1]);M[cur]=set()
  elif line.strip():M[cur].add(int(line.split()[3],16).bit_count())
 return M
ZM=menus(sys.argv[6]);KM=menus(sys.argv[7]);zreg={z:r['start'] for r in Zreg for z in r['zero_ids']};kp={tuple(x['K_comp_ids']):x['start'] for x in Kreg}
J0=collections.Counter(v for r,u,w,b in X['E0'] for v in (u,w));breg={v:zreg[z] for r,u,v,z in X['E0'] if J0[u]==1 for v in (u,v)}
TL={v for r in X['terminal'] for v in R[r]};C3={v:i for i,c in enumerate(X['graphs'][3]) for v in c['vertices']};D=collections.defaultdict(list)
for r,u,v,b in X['E3']:D[b].append(C3[u])
C2={v:i for i,c in enumerate(X['graphs'][2]) for v in c['vertices']};tag={};termK={}
for r,u,v,c in X['E2']:
 if len(X['graphs'][2][C2[u]]['vertices'])==2:
  d,e=(u,v) if u in TL else (v,u);t=D[d][0];tag[c]=('T',t);assert termK.setdefault(t,kp[tuple(sorted(D[e]))])==kp[tuple(sorted(D[e]))]
 else:tag[c]=('J',C2[u])
vs={v for g in S for s in g['segments'] for v in s['vertices']}
E=collections.Counter()
for r,u,v,b in X['E1']:
 if u in vs:
  assert v in vs;E[tuple(sorted((tag[u],tag[v]))),breg[b]]+=1
assert len(E)==48 and set(E.values())=={72} and len({z for t,z in E})==48
tags=sorted(set(t for pair,z in E for t in pair));assert len(tags)==48
vars=[];bounds=[];eq=[];rhs=[];ub=[];ur=[]
def var(k,lo,hi):vars.append(k);bounds.append((lo,hi));return len(vars)-1
C={t:var(('C',t),0,24) for t in tags}
ZO={};KO={}
for z,aa in sorted(ZM.items()):
 opts=sorted({a//6 for a in aa if a%6==0});assert opts
 ZO[z]=[(a,var(('Z',z,a),0,1)) for a in opts]
 eq.append({i:1 for a,i in ZO[z]});rhs.append(1)
for k,aa in sorted(KM.items()):
 opts=sorted({a//3 for a in aa if a%3==0});assert opts
 KO[k]=[(a,var(('K',k,a),0,1)) for a in opts]
 eq.append({i:1 for a,i in KO[k]});rhs.append(1)
for (u,v),z in E:
 d={C[u]:1,C[v]:1};d.update({i:a for a,i in ZO[z]});eq.append(d);rhs.append(24)
for t,k in termK.items():
 d={C['T',t]:1};d.update({i:-a for a,i in KO[k]});ub.append(d);ur.append(0) # C<=A', D>=0
for ts,rows in X['terminal_groups']:
 d={}
 for t in ts:
  d[C['T',t]]=-1;d.update({i:a for a,i in KO[termK[t]]})
 eq.append(d);rhs.append(24)
def mat(rows):
 A=lil_matrix((len(rows),len(vars)))
 for i,d in enumerate(rows):
  for k,z in d.items():A[i,k]=z
 return A.tocsr()
res=milp(np.zeros(len(vars)),integrality=np.ones(len(vars)),bounds=Bounds(*zip(*bounds)),constraints=[LinearConstraint(mat(eq),rhs,rhs),LinearConstraint(mat(ub),-np.inf,ur)],options={'time_limit':60})
out=dict(variables=len(vars),equalities=len(eq),inequalities=len(ub),solver_status=int(res.status),feasible_integer_witness=False,scope='actual aggregate necessary count conditions only')
if res.x is not None:
 x=[round(v) for v in res.x];assert all(lo<=v<=hi for v,(lo,hi) in zip(x,bounds))
 assert all(sum(x[k]*z for k,z in d.items())==v for d,v in zip(eq,rhs))
 assert all(sum(x[k]*z for k,z in d.items())<=v for d,v in zip(ub,ur))
 out.update(feasible_integer_witness=True,C_counts=[[list(t),3*x[i]] for t,i in C.items()],Z_active_counts=[[z,6*next(a for a,i in es if x[i])] for z,es in ZO.items()],K_active_counts=[[k,3*next(a for a,i in es if x[i])] for k,es in KO.items()])
print(json.dumps(out,indent=2,sort_keys=True))
