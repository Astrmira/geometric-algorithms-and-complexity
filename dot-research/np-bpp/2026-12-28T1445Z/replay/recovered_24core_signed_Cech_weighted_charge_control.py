# Finite actual 24-core signed rational Cech certificate from selected MOD2 generators.
# Numerical LP only proposes rational coefficient/charge; exact equations and all local tuples verified.
import json,sys,collections,itertools,math
from fractions import Fraction
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));P=json.load(open(sys.argv[2]));C=[tuple(c) for c in D['core_clauses']];assert P['raw_sha256']==D['raw_sha256'];assert P['status']=='exact_UNSAT_topological_cycle';Vglobal=sorted(set(abs(l) for c in C for l in c));gidx={v:i for i,v in enumerate(Vglobal)}
cols=[];allT=set()
for rec in P['cycle']:
 S=tuple(rec['clauses']);V=sorted(set(abs(l) for j in S for l in C[j]));n=len(V);vi={v:i for i,v in enumerate(V)};outside=len(Vglobal)-n;prefixout=[gidx[v]-i for i,v in enumerate(V)];cache={}
 def allowed(Q):
  if Q in cache:return cache[Q]
  a=[{0,1} for _ in V]
  for j in Q:
   for l in C[j]:a[vi[abs(l)]]&={0 if l>0 else 1}
  cache[Q]=a;return a
 def balanced(Q):return all(len(t)!=1 for t in allowed(Q))
 def H(Q,w):
  a=allowed(Q);res=[]
  # shifted degree: -1 empty, occupied vertices0/1 have degree1
  for j in range(n):
   if w[j]!=-1 or not a[j]:continue
   sign=(-1)**((prefixout[j]+sum(v!=-1 for v in w[:j]))%2);pre=[((),1)]
   for i in range(j):
    if len(a[i])==2 and w[i]==1:pre=[(p+(u,),s*(1 if u else -1)) for p,s in pre for u in (0,1)]
    elif not a[i] and w[i]==-1:pre=[(p+(-1,),s) for p,s in pre]
    else:pre=[];break
   for p,s in pre:res.append((p+(min(a[j]),)+w[j+1:],s*sign))
  return res
 assert balanced(S) and len(S)-sum(not a for a in allowed(S))==1
 BD=collections.Counter();F=collections.Counter();states={S:{(-1,)*n:1}}
 for k in range(len(S),0,-1):
  for Q in sorted(T for T in states if len(T)==k):
   for w,c in states[Q].items():
    if not c:continue
    if k==1:
     if -1 not in w:F[w]+=c*((-1)**sum(v==0 for v in w))
     continue
    q=outside+sum(v!=-1 for v in w)-1
    for j,id in enumerate(Q):
     T=Q[:j]+Q[j+1:];sgn=(-1)**((q+j)%2);a=allowed(T)
     if balanced(T) and len(T)-sum(not g for g in a)==0 and all((x==-1 if not g else x==1) for g,x in zip(a,w)):BD[T]+=sgn*c
     for ww,b in H(T,w):
      z=states.setdefault(T,collections.Counter());z[ww]-=sgn*c*b
 BD={k:v for k,v in BD.items() if v};F={k:v for k,v in F.items() if v};assert {k for k,v in BD.items() if v%2}==set(map(tuple,rec['boundary']));assert F.get((0,)*n,0)%2==rec['facet_zero_eval']
 for w in itertools.product((0,1),repeat=n):
  x=dict(zip(V,w));bad=[j for j in S if not any(bool(x[abs(l)])==(l>0) for l in C[j])];assert bad or not F.get(w,0)
 cols.append((S,V,BD,F));allT.update(BD)
# Build exact integer LP; any returned float is only proposal.
g=len(cols);charge=[(i,j) for i,(S,V,BD,F) in enumerate(cols) for j in S];idx={v:g+i for i,v in enumerate(charge)};nvar=g+len(charge);targets=sorted(allT)
eq=lil_matrix((len(targets),nvar),dtype=np.int64)
for t,T in enumerate(targets):
 for i,(_,_,BD,_) in enumerate(cols):eq[t,i]=BD.get(T,0)
ineq=[];ub=[]
for i,(S,V,BD,F) in enumerate(cols):
 for w in itertools.product((0,1),repeat=len(V)):
  x=dict(zip(V,w));a={i:F.get(w,0)}
  for j in S:
   if not any(bool(x[abs(l)])==(l>0) for l in C[j]):a[idx[i,j]]=-1
  ineq.append(a);ub.append(0)
for j in range(len(C)):
 a={idx[i,j]:1 for i,Sj in enumerate(cols) if j in Sj[0]};ineq.append(a);ub.append(1)
A=lil_matrix((len(ineq),nvar),dtype=np.int64)
for i,a in enumerate(ineq):
 for j,c in a.items():A[i,j]=c
obj=[F.get((0,)*len(V),0) for S,V,BD,F in cols]+[0]*len(charge)
z=linprog(c=-np.asarray(obj,dtype=float),A_ub=A.tocsr(),b_ub=ub,A_eq=eq.tocsr(),b_eq=[0]*len(targets),bounds=[(None,None)]*g+[(0,None)]*len(charge),method='highs')
out={'raw_sha256':P['raw_sha256'],'source_core_vars':len(Vglobal),'source_clauses':len(C),'selected_generators':g,'signed_boundary_targets':len(targets),'variables':nvar,'local_inequalities':len(ineq),'LP_status':z.status,'LP_numeric_bound':-z.fun if z.success else None,'status':'UNKNOWN'}
if z.success:
 x=[Fraction(float(v)).limit_denominator(10**6) for v in z.x];beta=sum(c*v for c,v in zip(obj,x))
 if all(v>=0 for v in x[g:]) and all(sum(c*x[j] for j,c in a.items())<=b for a,b in zip(ineq,ub)) and all(sum(BD.get(T,0)*x[i] for i,(_,_,BD,_) in enumerate(cols))==0 for T in targets):
  out.update(status='exact_rational_lower_certificate',beta=str(beta),z=[str(v) for v in x[:g]],charges=[{'generator':i,'clause':j,'u':str(x[idx[i,j]])} for i,j in charge if x[idx[i,j]]])
out['signed_columns']=[{'S':S,'V':V,'boundary':[{'T':T,'coeff':v} for T,v in sorted(BD.items())],'F':[{'assignment':w,'coeff':v} for w,v in sorted(F.items())]} for S,V,BD,F in cols]
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('signed_columns','z','charges')})
