from pathlib import Path
import tempfile,subprocess
from check import native,actual
P=Path(__file__).resolve().parent
with tempfile.TemporaryDirectory()as d:
 D=Path(d);exe=D/'solver';f=D/'out.txt'
 subprocess.run(['g++','-O3','-std=c++17',str(P/'solve-full-refcount.cpp'),'-o',str(exe)],check=True)
 with f.open('w')as o:subprocess.run([str(exe),'2','10'],stdout=o,check=True)
 A=native(f);B=native(P/'es-gate-all-hull-bottom-ref-2-10.txt')
 assert all(A[k]==B[k]for k in('type','maximum_inner','states','splits','merges','peak','levels'));actual(A)
 print('MATCH independent full-coordinate native optimizer',A['maximum_inner'],flush=True)
