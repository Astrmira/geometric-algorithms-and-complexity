# Frozen A4 vertical-column equality bridge and nonuniform gap

- proof.md: general x short-extreme dual, equality forces equal column masses, strict vertical sufficiency (explicit physical inner/outer/long-diagonal macro points), simple-height necessity, sparse Farkas nonuniform gap≥1/3180.
- certificate.json: exact vertical weights for r=4..16 arithmetic progression plus literal nonuniform fine stock primal/dual.
- verify.py: exact Fraction reconstruction of full physical witnesses from vertical weights, exact nonuniform vertical Farkas and literal global primal/dual replay; no numerical LP.
- replay.json: expected native JSON result. Uniform constructive totals {"caps":1274,"convex_triples":5915,"signs":168223,"triangles":875056,"vertical_terms":540,"physical_points":1249}, max r16 fine n20 with 227 strict physical points; irregular 442 physical cells, 100 mapped equality inner cells, all 50 vertical gaps dual histogram 0:30,1:12,2:7,3:1; 36 primal/39 dual terms, α=11/19 exact gap1/228, analytical gap1/3180. All passed.

Run `python3 verify.py`; no all-r arithmetic progression closure or unrestricted A4 existence claim. Parent sole repo writer.
