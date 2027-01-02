from itertools import combinations_with_replacement
import json
data=json.loads("{\"source\":\"ordinary-etv-baek-balko-M-blowup-deletion-hall-controls, m=6,x=1,k=8\",\"coordinates_sha256\":\"e710204f12760ad471e35c72ba79104d6cad5f78bd688b3fe7c285cfee431e6f\",\"p\":6,\"q\":6,\"L\":6,\"H\":7,\"words\":[\"HHHHVVVVVVHH\",\"VHHHHVVVVVHH\",\"VHHHVHVVVVHH\",\"VHHHVVHVVVHH\",\"VHHHVVVHVVHH\",\"VHHHVVVVHVHH\",\"VHHHVVVVVHHH\",\"VVHHHHVVVVHH\",\"VVHHHVHVVVHH\",\"VVHHHVVHVVHH\",\"VVHHHVVVHVHH\",\"VVHHHVVVVHHH\",\"VVHHVHHVVVHH\",\"VVHHVHVHVVHH\",\"VVHHVHVVHVHH\",\"VVHHVHVVVHHH\",\"VVHHVVHVVHHH\",\"VVHHVVVHVHHH\",\"VVHHVVVVHHHH\",\"VVVHHHHVVVHH\",\"VVVHHHVHVVHH\",\"VVVHHHVVHVHH\",\"VVVHHHVVVHHH\",\"VVVHHVHHVVHH\",\"VVVHHVHVHVHH\",\"VVVHHVHVVHHH\",\"VVVHVHHHVVHH\",\"VVVHVHHVHVHH\",\"VVVHVHHVVHHH\",\"VVVVHHHHHVVH\",\"VVVVHHHHVHVH\",\"VVVVHHHHVVHH\",\"VVVVHHHVHHVH\",\"VVVVHHHVHVHH\",\"VVVVHHHVVHHH\",\"VVVHHVVHHVHH\",\"VVVHHVVHVHHH\",\"VVVHHVVVHHHH\",\"VVVHVHVHHVHH\",\"VVVHVHVHVHHH\",\"VVVHVHVVHHHH\",\"VVVVHHVHHHVH\",\"VVVVHHVHHVHH\",\"VVVVHHVHVHHH\",\"VVVVHHVVHHHH\",\"VVHVVVHHVHHH\",\"VVHVVVHVHHHH\",\"VVHVVVVHHHHH\",\"VVVHVVHHHVHH\",\"VVVHVVHHVHHH\",\"VVVHVVHVHHHH\",\"VVVHVVVHHHHH\",\"VVVVHVHHHHVH\",\"VVVVHVHHHVHH\",\"VVVVHVHHVHHH\",\"VVVVHVHVHHHH\",\"VVVVHVVHHHHH\",\"VVVVVHHHHHHV\",\"VVVVVHHHHHVH\",\"VVVVVHHHHVHH\",\"VVVVVHHHVHHH\",\"VVVVVHHVHHHH\",\"VVVVVHVHHHHH\",\"VVVVVVHHHHHH\"],\"raw_assigned\":[\"VVVVVV\",\"VVVVVH\",\"VHHHVV\",\"HHHHVV\",\"HVVHVV\",\"HVVVHV\",\"HVVVVV\",\"VVVVHH\",\"HHHVVH\",\"HVVVVH\",\"HHHVVV\",\"HVVVHH\",\"HVHVVV\",\"HHVVVV\",\"HHVHVV\",\"HVHVVH\",\"HHVVVH\",\"VHHVHV\",\"VVHVVH\",\"VVHHVV\",\"HHVHVH\",\"VHHVVV\",\"VVHVVV\",\"HVHHVV\",\"HHHVHV\",\"VHVHVV\",\"VHHVVH\",\"HHHHVH\",\"VHVHHV\",\"VVVVHV\",\"VVHHHV\",\"VVHVHH\",\"VHHHHV\",\"VVVHVV\",\"HHVVHH\",\"HHVHHV\",\"HHVVHV\",\"VVHHVH\",\"HVHVHV\",\"HVHVHH\",\"VVHVHV\",\"VHHVHH\",\"VHVHVH\",\"VVHHHH\",\"VVVHHV\",\"HVVHVH\",\"VHVVHV\",\"VHVVVV\",\"HVVHHV\",\"VHVHHH\",\"VHVVHH\",\"VHVVVH\",\"HVHHHV\",\"HVHHVH\",\"HVVHHH\",\"HHVHHH\",\"VVVHVH\",\"VVVHHH\",\"HHHHHV\",\"VHHHVH\",\"HHHVHH\",\"VHHHHH\",\"HVHHHH\",\"HHHHHH\"]}")
def fromword(w):
 x=0;D=[]
 for c in w:
  if c=='H':x+=1
  else:D.append(x)
 return tuple(reversed(D))
def word(D,p):
 t=0;s=''
 for r in reversed(D):s+='H'*(r-t)+'V';t=r
 return s+'H'*(p-t)
def dec(D,p,q,L):
 w=word(D,p)
 if p+q==L:return w
 if not D or D[0]<p:return dec(D,p-1,q,L)
 return w[q-(L+1-p):-1]
def sub(w,W):
 it=iter(W);return all(any(c==x for c in it) for x in w)
W=data['words'];D=[fromword(w) for w in W];p,q,L=data['p'],data['q'],data['L']
assert len(W)==len(set(W))==64
assert all(w.count('H')==p and w.count('V')==q for w in W)
T=[tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q) if x[-1]+sum(y>0 for y in x)<=L+1]
O=[dec(t,p,q,L) for t in T]
assert len(T)==len(set(O))==64
R=data['raw_assigned']
assert len(set(R))==64 and all(sub(w,W[i]) for i,w in enumerate(R))
B=[[j for j,u in enumerate(T) if all(a<=b for a,b in zip(u,t))] for t in D]
E=[[j for j in L0 if sub(O[j],W[i])] for i,L0 in enumerate(B)]
def match(E):
 M={}
 def g(i,S):
  for j in E[i]:
   if j in S:continue
   S.add(j)
   if j not in M or g(M[j],S):M[j]=i;return True
  return False
 n=sum(g(i,set()) for i in range(len(E)))
 return n,[O[j] for j,i in sorted(M.items(),key=lambda x:x[1])]
a,B0=match(B);b,_=match(E)
assert a==64 and b==63
S=[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,27,28,31,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,53,54,55,56,59,60,61,62,63]
N=sorted({O[j] for i in S for j in E[i]})
assert len(S)==49 and len(N)==48
print(json.dumps({'combined_match':b,'pure_downward_match':a,'raw_match':len(set(R)),'hall_labels':S,'hall_neighbor_outputs':N,'pure_downward_assignment':B0},sort_keys=True,separators=(',',':')))
