import json,sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
p=json.load(open('/tmp/graph_z7_oriented_triangle_topology_fixed_result_20261228.json'))
N=p['N']; A=sp.zeros(N,N)
for r,L in enumerate(p['rows']):
 for e in L:A[r,e]=1
H=A.T[p['chords'],:]
left,right=25,31
results={}
for name,removed in [('full',[]),('left',[left]),('right',[right]),('both',[left,right])]:
 M=H[:,[i for i in range(N) if i not in removed]]
 S=smith_normal_form(M,domain=ZZ)
 diag=[abs(int(S[i,i])) for i in range(M.rows)]
 assert all(diag)
 results[name]={'removed':removed,'smith':diag,'nonunit':[i for i in diag if i!=1],'order':int(sp.prod(diag))}
F=results['full']['order'];L=results['left']['order'];R=results['right']['order'];T=results['both']['order']
results['removed_class_orders']={'left_in_left':L//F,'right_in_right':R//F,'left_in_both':T//R,'right_in_both':T//L,'subgroup_both':T//F}
print(json.dumps(results,sort_keys=True))
open('/tmp/graph_z7_fixed_punctured_smith_result_20261228.json','w').write(json.dumps(results,sort_keys=True))
