#!/usr/bin/env python3
import pathlib,sys,subprocess,json
i=int(sys.argv[1]);jobs=int(sys.argv[2]) if len(sys.argv)>2 else 2;size=30
for a in range(i*size,543,jobs*size):
 b=min(a+size,543);p=pathlib.Path(f'h3-d4m1-stream-{a}-{b}.json')
 if p.exists() and len(json.load(open(p)))==b-a:continue
 print('DRIVER START',i,a,b,flush=True)
 subprocess.run([sys.executable,'h3_d4_m1_stream.py',str(a),str(b)],check=True)
print('DRIVER COMPLETE',i,flush=True)
