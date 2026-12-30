import json,sys
def ds(w):
 A=sorted(set(w))
 for i,a in enumerate(A):
  for b in A[:i]:
   r=0;last=None
   for x in w:
    if x in (a,b) and x!=last:r+=1;last=x
   if r>4:return False
 return True
def double_check(rows):
 n=0
 for w,*_ in rows:
  for i in range(1,len(w)):
   assert not ds(w[:i]+w[i]+w[i-1]+w[i:]),(w,i)
   n+=1
 return n
if __name__=='__main__':
 for f in sys.argv[1:]:
  print(json.dumps({"file":f,"prohibited_double_insertions":double_check(json.load(open(f))) }))
