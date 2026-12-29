#!/usr/bin/env python3
"""Independently replay the eight exact exterior subdomains, compare all trees."""
import argparse,hashlib,json,subprocess,tempfile
from pathlib import Path
from fractions import Fraction as F
from collections import Counter
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("directory",nargs="?",default=".",help="directory of the exterior sources and manifest")
    parser.add_argument("--parts",nargs="+",type=int,default=list(range(8)))
    parser.add_argument("--cxx",default="g++")
    args=parser.parse_args();root=Path(args.directory).resolve()
    m=json.loads((root/"c4-seven-upper-exterior-partition-manifest.json").read_text())
    S=m["endpoints"]["scale"];G=F(2365500838439,S)
    assert G>F(236550083843853,10**14) # source strict rational upper
    # Rebuild the outward fixed-grid K and Cmin independently.
    def lo(v):return (v*S)//1
    def hi(v):return -((-v*S)//1)
    Klo,Khi=lo(G*G),hi(G*G)
    assert [Klo,Khi]==m["endpoints"]["K"]
    # Verifier uses interval division of the outward K interval by K−1.
    C0=lo(F(Klo,S)/F(Khi-S,S));C1=Khi
    ends=[C0+((C1-C0)*i)//8 for i in range(9)]
    assert ends==m["endpoints"]["Cendpoints"]
    with tempfile.TemporaryDirectory(prefix="c4-upper-exterior-") as tmp:
      exes={}
      for i in args.parts:
        want=m["runs"][i];assert want["part"]==[i,8]
        source=want["checker"]
        if source not in exes:
          out=Path(tmp)/str(len(exes));subprocess.run([args.cxx,"-O3","-std=c++20",str(root/source),"-o",str(out)],check=True);exes[source]=out
        run=subprocess.run([str(exes[source]),"2365500838439","1000000000000","1",str(i),"8"],check=True,capture_output=True,text=True)
        obj=json.loads(run.stdout);tree=obj.pop("treePrefix")
        assert all(obj.get(k)==v for k,v in want.items() if k not in ("checker","treeSHA256","treeLength"))
        assert len(tree)==want["treeLength"]==obj["nodes"]
        assert hashlib.sha256(tree.encode("ascii")).hexdigest()==want["treeSHA256"]
        # Independent prefix tree structure and exact leaf taxonomy check.
        slots=1;leaves=Counter()
        for j,c in enumerate(tree):
          assert slots>0
          slots-=1
          if c in "01234":slots+=2
          else:leaves[c]+=1
          if j+1<len(tree):assert slots>0
        assert slots==0 and dict(leaves)==obj["types"] and sum(leaves.values())==obj["leaves"]
        print("part",i,"PASS",obj["nodes"],obj["leaves"],want["treeSHA256"],flush=True)
    print("selected partitions reproduced exactly; all eight required for complete exterior claim")
if __name__=="__main__":main()
