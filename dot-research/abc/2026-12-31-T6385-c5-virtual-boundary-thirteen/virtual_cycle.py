# Closed four-segment boundary, allowing corners absent from data.
import itertools,json,collections,sys
C=itertools.combinations

def orbit(ms,cs):
 # pair sequence of corner-present count and following edge interior count.
 Q=list(zip(cs,ms));R=[(cs[(-i)%4],ms[(-i-1)%4])for i in range(4)]
 return min(tuple(A[i:]+A[:i])for A in (Q,R)for i in range(4))

def build(ms,cs):
 n=sum(ms)+sum(cs);corn=[None]*4;inner=[[]for _ in range(4)];q=0
 for i in range(4):
  if cs[i]:corn[i]=q;q+=1
  inner[i]=list(range(q,q+ms[i]));q+=ms[i]
 assert q==n
 es=[tuple(([corn[i]]if cs[i]else[])+inner[i]+([corn[(i+1)%4]]if cs[(i+1)%4]else[]))for i in range(4)]
 return n,corn,es

def graph(ms,cs):
 n,corn,es=build(ms,cs);T=[]
 for I in C(range(n),3):
  if all(not L or max(L)-min(L)+1==len(L)for a in es for L in [[i for i,v in enumerate(a)if v in I]]):T.append(I)
 ti={I:i for i,I in enumerate(T)};E={}
 for i in range(4):
  A=tuple(v for v in es[i-1][::-1]if v!=corn[i]);B=tuple(v for v in es[i]if v!=corn[i]);
  for p,q in C(A,2):
   for r,s in C(B,2):
    u={p,s};v={q,r};L=[j for j,I in enumerate(T)if u<=set(I)and not(v&set(I))];R=[j for j,I in enumerate(T)if v<=set(I)and not(u&set(I))]
    for a,b in itertools.product(L,R):E.setdefault(tuple(sorted((a,b))),{'corner_index':i,'corner_label':corn[i],'cross_pairs':[sorted(u),sorted(v)]})
 F=[(I,[ti[J]for J in C(I,3)if J in ti])for I in C(range(n),5)]
 return n,es,T,E,F

def simple(T,E,F):
 A=[0]*len(T)
 for i,j in E:A[i]|=1<<j;A[j]|=1<<i
 for I,L in F:
  if not L:return {'mode':'no_candidates','five':I}
 G=sorted(F,key=lambda z:(len(z[1]),z[0]));bank=[]
 for I,L in G:
  M=(1<<len(T))-1;LB=sum(1<<i for i in L)
  for i in L:M&=A[i]
  for J,Q,QB in bank:
   if QB&M==QB:return {'mode':'incompatible_fives','fives':[J,I],'triple_lists':[[T[j]for j in Q],[T[i]for i in L]]}
  bank.append((I,L,LB))
 return None

def solve_graph(T,E,F):
 N=len(T);A=[0]*N;B=[0]*N
 for i,j in E:A[i]|=1<<j;A[j]|=1<<i
 for i,(I,L) in enumerate(F):
  for j in L:B[j]|=1<<i
 M=[sum(1<<j for j in L)for I,L in F];full=(1<<len(F))-1;nodes=0;contr=0;w=None
 def rec(sel,ban,cov):
  nonlocal nodes,contr,w
  nodes+=1
  if nodes>2000000:raise TimeoutError
  if cov==full:w=sel;return True
  U=full&~cov;k=N+1;p=0
  while U:
   b=U&-U;i=b.bit_length()-1;U^=b;V=M[i]&~ban;c=V.bit_count()
   if not c:contr+=1;return False
   if c<k:k=c;p=V
   if c==1:break
  while p:
   b=p&-p;v=b.bit_length()-1;p^=b
   if rec(sel|b,ban|A[v],cov|B[v]):return True
  return False
 try:ok=rec(0,0,0)
 except TimeoutError:ok=None
 return ok,nodes,contr,([T[i]for i in range(N)if w>>i&1]if ok else None)

def main():
 n=int(sys.argv[1]);out=[];counts=collections.Counter();ns=collections.Counter();possible=[]
 for cs in itertools.product((0,1),repeat=4):
  si=n-sum(cs)
  for a in range(si+1):
   for b in range(si-a+1):
    for c in range(si-a-b+1):
     d=si-a-b-c;ms=(a,b,c,d)
     if tuple(zip(cs,ms))!=orbit(ms,cs):continue
     N,es,T,E,F=graph(ms,cs);v=simple(T,E,F);ok,nodes,contr,w=(False,0,0,None) if v is not None else solve_graph(T,E,F);assert not(v and ok);counts[sum(cs)]+=1;ns[(sum(cs),v is not None,ok)]+=1
     if v is None:print("NONTRIVIAL",n,cs,ms,ok,nodes,file=sys.stderr,flush=True)
     if len(out)%50==0:print("PROGRESS",n,len(out),file=sys.stderr,flush=True)
     if ok:possible.append((cs,ms));
     out.append({'cs':cs,'ms':ms,'edge_lists':es,'candidate_triples':len(T),'conflicts':len(E),'five_sets':len(F),'simple':v,'abstract_cover_possible':ok,'nodes':nodes,'contradictions':contr,'witness':w})
 print('N',n,'classes',len(out),'by corners',dict(counts),'stats',dict(ns),'abstract possible',possible[:100],'total',len(possible),file=sys.stderr)
 print(json.dumps({'controls':out},indent=2,sort_keys=True))
if __name__=='__main__':main()
