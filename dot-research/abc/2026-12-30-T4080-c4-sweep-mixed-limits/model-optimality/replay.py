from collections import deque
def setup(q,path):
 M=(1<<q)-1
 S=[s for s in range(1<<q) if not(s&(s<<1)) and (path or not(s&1 and s&(1<<(q-1))))]
 ix={s:i for i,s in enumerate(S)}
 names=[];weights=[];rules=[]
 for r in range(q):
  row=[];b=1<<r
  for s in S:
   L=[ix[s^b]] if s&b else [ix[s]]+([ix[s|b]] if s|b in ix else [])
   row.append((L,int(bool(s&b))))
  names.append(('r',r));weights.append(1);rules.append(row)
 if not path:
  for o in range((1<<q)-1):
   row=[]
   for T in S:
    L=[]
    for i,A in enumerate(S):
     if A&T:continue
     if any(((A>>j)&(T>>((j+1)%q))&1 if o>>j&1 else (T>>j)&(A>>((j+1)%q))&1) for j in range(q)):continue
     L.append(i)
    row.append((L,T.bit_count()))
   names.append(('l',o));weights.append(q);rules.append(row)
 subs=[[j for j,T in enumerate(S) if T!=s and T&s==T] for s in S]
 INF=-999
 def step(V,r,prune):
  W=[max(V[j] for j in L)+c for L,c in rules[r]]
  if prune:
   for i,J in enumerate(subs):
    if any(W[j]>=W[i] for j in J):W[i]=INF
  top=max(W);return tuple(v-top if v>-900 else INF for v in W),top
 initial=tuple(s.bit_count()-max(s.bit_count() for s in S) for s in S)
 return S,names,weights,step,initial
def cert(q,path,num,den,word,expect_states,expect_edges,expect_pot):
 S,names,wt,step,V=setup(q,path)
 states=[V];ids={V:0};adj=[];z=0
 while z<len(states):
  v=states[z];assert all(x==-999 or -q<=x<=0 for x in v) and max(v)==0
  row=[]
  for r in range(len(names)):
   w,g=step(v,r,True)
   assert 0<=g<=wt[r]
   if w not in ids:ids[w]=len(states);states.append(w)
   row.append((ids[w],den*g-num*wt[r]))
  adj.append(row);z+=1
 assert len(states)==expect_states and sum(map(len,adj))==expect_edges
 # Integer potential construction: queue relaxation from all-zero potentials.
 d=[0]*len(states);on=[True]*len(states);Q=deque(range(len(states)));updates=0
 while Q:
  a=Q.popleft();on[a]=False
  for b,c in adj[a]:
   if d[b]>d[a]+c:
    d[b]=d[a]+c;updates+=1
    if updates>10000000:raise AssertionError("certificate construction exceeds frozen bound")
    if not on[b]:Q.append(b);on[b]=True
 assert (min(d),max(d))==expect_pot
 checks=0
 for a,row in enumerate(adj):
  for b,c in row:assert d[b]<=d[a]+c;checks+=1
 # Separate unpruned DP periodic witness.
 W=[names.index(x) for x in word]
 mx0=max(s.bit_count() for s in S);V=tuple(s.bit_count()-mx0 for s in S)
 hi=mx0;i=0;hist={}
 while V not in hist:
  hist[V]=(i,hi)
  for r in W:V,g=step(V,r,False);hi+=g
  i+=1
  assert i<=100
 j,old=hist[V];events=(i-j)*sum(wt[r] for r in W)
 assert (hi-old)*den==events*num
 print("finite mixed-model",q,"path",path,"rate",num,den,"reachable",len(states),"transitions",checks,"potential range",min(d),max(d),"relaxations",updates,"unpruned periodic increase",hi-old,"new labels",events,flush=True)
W5=[('r',g) for g in (1,0,1,3,2,2,4,0,1,0,2)]
W6=[('r',1),('r',2),('r',3),('l',0),('r',5),('r',0),('r',5),('l',11),('l',0),('l',18),('l',0),('r',0)]
WP=[('r',g) for g in (1,0,2,1,3,4,3,2,1,3,2,1,0,1,2,1,3,2)]
cert(5,False,3,11,W5,244,8784,(-16,0))
cert(6,False,10,37,W6,4745,327405,(-77,0))
cert(5,True,5,18,WP,505,2525,(-39,0))
print("PASS finite geometric sweep model exact rate certificates: no strengthening by further words in these models")
