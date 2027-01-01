from fractions import Fraction as F
from itertools import combinations
from collections import deque,Counter,defaultdict
import json
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
def cf(P,T):
 out=[]
 while P:out.append(T//P);T,P=P,T%P
 return out
def tree(P,T,stage=1):
 if P==1:return [(0,c,F(1,T),stage) for c in range(T)]
 a=F(P,T);n=T//P;R=T-n*P
 return [(i,n*i+j,a,stage) for i in range(P) for j in range(n)]+[(c,n*P+r,a*s,st) for r,c,s,st in tree(R,P,stage+1)]
pi=[F(1,4),F(1,4),F(1,2)]
SIG=[1,-1,0]
def plus(a,b):return [x+y for x,y in zip(a,b)]
def minus(a,b):return [x-y for x,y in zip(a,b)]
def scale(c,a):return [c*x for x in a]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def zero():return [F(0)]*3
def matzero():return [[F(0)]*3 for _ in range(3)]
def one(P0,T0,bias,x):
 a=F(P0,T0);cfv=cf(P0,T0);assert len(cfv)>5
 n,m,l,k,j=cfv[:5];b=1-n*a;c=a-m*b
 base=tree(P0,T0);eq(len(base),P0+T0-1)
 P=4*P0;T=4*T0
 edges=[(r+rep*P0,col+rep*T0,s,st) for rep in range(4) for r,col,s,st in base]
 row_mass=[F(0)]*P;col_mass=[F(0)]*T;energy=[F(0)]*T
 ext_energy=[F(0)]*T;adj=[[] for _ in range(P+T)];intadj=[[] for _ in range(P+T)]
 for ei,(r,col,s,st) in enumerate(edges):
  row_mass[r]+=s;col_mass[col]+=s;energy[col]+=s*s
  adj[r].append((P+col,ei));adj[P+col].append((r,ei))
  if st<=5:intadj[r].append((P+col,ei));intadj[P+col].append((r,ei))
  else:ext_energy[col]+=s*s
 for z in row_mass:eq(z,1)
 for z in col_mass:eq(z,a)
 E0=sum(energy)/T
 pots=[None]*(P+T)
 for root in range(P+T):
  if pots[root] is not None:continue
  pots[root]=F(0);Q=deque([root])
  while Q:
   u=Q.popleft()
   for v,ei in adj[u]:
    if pots[v] is None:pots[v]=2*edges[ei][2]-pots[u];Q.append(v)
    else:eq(pots[v]+pots[u],2*edges[ei][2])
 # Components and shape populations.
 comps=[];who=[-1]*(P+T);parents=[]
 for node in range(P+T):
  if who[node]>=0:continue
  idx=len(comps);who[node]=idx;Q=deque([node]);nodes=[];ee=set()
  while Q:
   u=Q.popleft();nodes.append(u)
   for v,ei in intadj[u]:
    ee.add(ei)
    if who[v]<0:who[v]=idx;Q.append(v)
  roots=[u for u in nodes if any(edges[ei][3]>5 for v,ei in adj[u])]
  eq(len(roots),1);root=roots[0];shape=0 if root<P else 1
  cols=sorted(u-P for u in nodes if u>=P);rows=sorted(u for u in nodes if u<P)
  eq(len(ee),len(nodes)-1)
  comps.append(dict(nodes=nodes,cols=cols,rows=rows,edges=sorted(ee),shape=shape,root=root))
 count=Counter(C['shape'] for C in comps)
 # Independent recurrence original column counts.
 lr,lc=0,1
 for i,t in enumerate(cfv[:5]):
  if i%2==0:lr+=t*lc
  else:lc+=t*lr
 eq(sum(len(C['cols']) for C in comps),T)
 for C in comps:eq(len(C['cols']),lr if C['shape']==0 else lc)
 for s,N in count.items():eq(N%4,0)
 configs={}
 for sh,L in [(0,lr),(1,lc)]:
  K=L//4;theta=F(L,4)-K;N=count[sh]
  Ns={K:int(N*(1-theta))}
  if theta:Ns[K+1]=int(N*theta)
  eq(sum(Ns.values()),N);eq(sum(K*z for K,z in Ns.items()),F(N*L,4))
  configs[sh]=Ns
 eq(sum(sum(K*N for K,N in counts.items()) for counts in configs.values()),F(T,4))
 # Exact unbiased same component and quota cross cov for two basis scores
 # and sum, and explicit strict row overlap count.
 ds=[[F(1),F(-1),F(0)],[F(1),F(1),F(-1)],[F(2),F(0),F(-1)]]
 for dscore in ds:
  eq(dot(pi,dscore),0);V=dot(pi,[z*z for z in dscore]);Ad=dscore[0]+dscore[1]-2*dscore[2]
  ge(16*V,Ad*Ad)
  for sh,counts in configs.items():
   L=lr if sh==0 else lc;N=count[sh]
   var=sum(F(Nk,N)*(K-F(L,4))**2 for K,Nk in counts.items())
   cov=(var*Ad*Ad-L*V)/(L*(L-1));gt(0,cov)
   ge(0,-var*Ad*Ad/(L*L*(N-1)))
 overlap=F(0)
 for r in range(P):
  entries=[(col,s) for (rr,col,s,st) in [edges[ei] for v,ei in adj[r]]]
  for i,(col,s) in enumerate(entries):
   for col2,s2 in entries[i+1:]:
    if who[P+col]==who[P+col2]:overlap+=s*s2
 ge(overlap/T,m*a*b*b)
 # Build local conditional assignment tables for each component, with exact
 # internal-flow, type-energy and row-local moments at fixed rational x.
 H0=zero();D1=zero();D2=zero();der=F(0)
 for C in comps:
  cols=C['cols'];rows=C['rows'];L=len(cols);sh=C['shape'];N=count[sh]
  cs={col:i for i,col in enumerate(cols)};rs={r:i for i,r in enumerate(rows)}
  # leaf equal energy gadget and unequal-energy fairness pair
  leaves=[col for col in cols if energy[col]==a*a]
  high=max(leaves,key=lambda j:pots[P+j]);low=min(leaves,key=lambda j:pots[P+j])
  gt(pots[P+high],pots[P+low]);ge(pots[P+high]-pots[P+low],2*(b-c))
  core=min(cols,key=lambda j:energy[j]);gt(energy[high],energy[core])
  ge(energy[high]-energy[core],a*a-m*b*b-c*c)
  # predetermined leaf-removal order for all local assignments
  degree={u:len(intadj[u]) for u in C['nodes']};Q=deque(u for u in degree if degree[u]==1);used=set();order=[]
  for _ in C['edges']:
   while Q and degree[Q[0]]!=1:Q.popleft()
   assert Q
   u=Q.popleft();v,ei=next((v,ei) for v,ei in intadj[u] if ei not in used)
   used.add(ei);order.append((u,v,ei));degree[u]-=1;degree[v]-=1
   if degree[v]==1:Q.append(v)
  C['cond']={}
  for K,Nk in configs[sh].items():
   wK=F(Nk,N);assignments=[]
   for pp in combinations(range(L),K):
    rem=[i for i in range(L) if i not in pp]
    for mm in combinations(rem,K):
     label=[2]*L
     for i in pp:label[i]=0
     for i in mm:label[i]=1
     assignments.append(tuple(label))
   idx={lab:i for i,lab in enumerate(assignments)};U=F(1,len(assignments));gt(U,4*bias)
   def pair(colA,colB,la,lb):
    arr=[-1]*L;arr[cs[colA]]=la;arr[cs[colB]]=lb
    cnt=[K,K,L-2*K];cnt[la]-=1;cnt[lb]-=1
    for i in range(L):
     if arr[i]<0:
      t=next(j for j in range(3) if cnt[j]);arr[i]=t;cnt[t]-=1
    eq(cnt,[0,0,0]);fav=tuple(arr);arr[cs[colA]],arr[cs[colB]]=arr[cs[colB]],arr[cs[colA]]
    return idx[fav],idx[tuple(arr)]
   fav=pair(high,low,0,1);rep1=pair(high,core,0,1);rep2=pair(high,core,0,2)
   records=[]
   for lab in assignments:
    demand={r:0 for r in rows};demand.update({P+col:SIG[lab[cs[col]]] for col in cols})
    eq(sum(demand.values()),0);flow={}
    for u,v,ei in order:
     z=demand[u];flow[ei]=z;demand[v]-=z;demand[u]=0
     ge(L,abs(z))
    for z in demand.values():eq(z,0)
    ec={col:ext_energy[col] for col in cols};dv={r:zero() for r in rows}
    for ei,z in flow.items():
     r,col,s,_=edges[ei];w=s+x*z;gt(w,0)
     ec[col]+=w*w;dv[r][lab[cs[col]]]+=w
    ht=zero()
    for col,en in ec.items():ht[lab[cs[col]]]+=en
    # exact actual mass/row consistency including unchanged ext edges
    for r in rows:eq(sum(dv[r])+sum(edges[ei][2] for v,ei in adj[r] if edges[ei][3]>5),F(1))
    deriv=sum(pots[P+col]*SIG[lab[cs[col]]] for col in cols)
    eq(deriv,2*sum(edges[ei][2]*z for ei,z in flow.items()))
    records.append((ht,dv,deriv))
   mean=zero()
   for ht,_,dr in records:mean=plus(mean,scale(U,ht))
   biasv=minus(records[fav[0]][0],records[fav[1]][0])
   v1=minus(records[rep1[0]][0],records[rep1[1]][0]);v2=minus(records[rep2[0]][0],records[rep2[1]][0])
   H0=plus(H0,scale(wK,plus(mean,scale(bias,biasv))))
   D1=plus(D1,scale(wK,v1));D2=plus(D2,scale(wK,v2))
   der+=wK*bias*(records[fav[0]][2]-records[fav[1]][2])
   C['cond'][K]=dict(assign=assignments,records=records,U=U,fav=fav,rep1=rep1,rep2=rep2)
 ge(der/T,4*bias*(b-c)*len(comps)/T);gt(der,0)
 f=lambda z:[z[0]-sum(z)/4,z[1]-sum(z)/4]
 ff=f(H0);d1=f(D1);d2=f(D2);det=d1[0]*d2[1]-d1[1]*d2[0]
 assert det!=0
 theta1=(-ff[0]*d2[1]+ff[1]*d2[0])/det
 theta2=(-ff[1]*d1[0]+ff[0]*d1[1])/det
 H=plus(H0,plus(scale(theta1,D1),scale(theta2,D2)));E=sum(H)/T
 for i in range(3):eq(H[i]/T,pi[i]*E)
 gt(E,E0)
 # Local conditional moment tables under exact repaired probabilities.
 for C in comps:
  for K,dat in C['cond'].items():
   w=[dat['U']]*len(dat['assign'])
   for amount,pair in [(bias,dat['fav']),(theta1,dat['rep1']),(theta2,dat['rep2'])]:
    w[pair[0]]+=amount;w[pair[1]]-=amount
   eq(sum(w),1)
   for z in w:gt(z,0)
   # Local group means / product matrices, and one-hot external-column mean.
   mean={r:zero() for r in C['rows']};mom={r:matzero() for r in C['rows']}
   labels={col:zero() for col in C['cols']}
   for prob,lab,(_,dv,_) in zip(w,dat['assign'],dat['records']):
    for col,ty in zip(C['cols'],lab):labels[col][ty]+=prob
    for r,v in dv.items():
     for i in range(3):
      mean[r][i]+=prob*v[i]
      for j in range(3):mom[r][i][j]+=prob*v[i]*v[j]
   dat['mean']=mean;dat['mom']=mom;dat['labels']=labels
  # free large assignment records now
  for dat in C['cond'].values():
   del dat['assign'];del dat['records']
 # Exact true joint-K law of quotas (cross-component dependence included).
 def wK(ci,K):
  sh=comps[ci]['shape'];return F(configs[sh][K],count[sh])
 def joint(ci,K,di,L):
  if comps[ci]['shape']!=comps[di]['shape']:return wK(ci,K)*wK(di,L)
  sh=comps[ci]['shape'];N=count[sh]
  return F(configs[sh][K],N)*F(configs[sh][L]-(K==L),N-1)
 # Compute actual full expectation of type row-mass Gram using conditional
 # moments: no independence assumption on K quotas.
 B=matzero();pvec=zero()
 for r in range(P):
  ci=who[r];C=comps[ci];groups={}
  groups[ci]={K:(dat['mean'][r],dat['mom'][r]) for K,dat in C['cond'].items()}
  for v,ei in adj[r]:
   col=v-P;s=edges[ei][2];di=who[v]
   if di==ci:continue
   assert di not in groups  # remaining-core tree connects one root per comp
   D=comps[di];groups[di]={}
   for K,dat in D['cond'].items():
    probs=dat['labels'][col];vv=scale(s,probs);MM=matzero()
    for i in range(3):MM[i][i]=s*s*probs[i]
    groups[di][K]=(vv,MM)
  for ci0,mm in groups.items():
   for K,(v,M0) in mm.items():
    pr=wK(ci0,K)
    for i in range(3):
     pvec[i]+=pr*v[i]
     for j in range(3):B[i][j]+=pr*M0[i][j]
  ids=list(groups)
  for l0,ci0 in enumerate(ids):
   for di in ids[l0+1:]:
    for K,(v,_) in groups[ci0].items():
     for L,(w,_) in groups[di].items():
      pr=joint(ci0,K,di,L)
      for i in range(3):
       for j in range(3):B[i][j]+=pr*(v[i]*w[j]+w[i]*v[j])
 for i in range(3):
  pvec[i]/=T
  eq(pvec[i],pi[i]*(a+x*SIG[i]))
  for j in range(3):B[i][j]/=T
  eq(sum(B[i]),pvec[i])
 # Strong PSD centered form ignoring nonnegative mean correction.
 d1=[F(1),F(-1),F(0)];d2=[F(1),F(1),F(-1)]
 Q=lambda u,v:sum(u[i]*B[i][j]*v[j] for i in range(3) for j in range(3))
 AA=E/2-Q(d1,d1);DD=E-Q(d2,d2);BB=-Q(d1,d2)
 gt(AA,0);gt(DD,0);gt(AA*DD-BB*BB,0)
 # Full q-dependent actual Gram after adding pure rows, centered cap.
 for q in [0,1,100]:
  for d in [d1,d2,plus(d1,d2)]:
   var=dot(pi,[z*z for z in d]);mean=dot(pvec,d)
   ge((q+E)*var+mean*mean/(q+a),Q(d,d)+q*var)
 return dict(a=str(a),T=T,depth=len(cfv),shape_counts={str(s):count[s] for s in count},shape_columns=[lr,lc],gap=str(E-E0),derivative=str(der/T),theta=[str(theta1),str(theta2)],psd_det=str(AA*DD-BB*BB))
# All controls share the same rational beta and x and fixed first five prefix.
bias=F(1,10000);x=F(1,1000000)
out=[]
for P,T in [(13,21),(21,34),(34,55),(55,89)]:
 out.append(one(P,T,bias,x))
 print('checked',P,T,'checks',checks,flush=True)
print(json.dumps(dict(bias=str(bias),x=str(x),banks=out,checks=checks),separators=(',',':')))
