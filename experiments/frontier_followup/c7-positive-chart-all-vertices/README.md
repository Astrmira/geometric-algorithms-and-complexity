# Complete the intrinsic C7 old-trace certificates at all 36 chart vertices

The companion whole-facet exact certificates account for 34 of the compact positive chart's vertices. The two new exact vertex-centered tubes have sup-norm radii 2^-8 and 2^-12, respectively. They exclude the previously strict traces (3,30,110) and (20,56,83) at the two remaining vertex corners under any subsequent Möbius map. Both inside circuits have no pole in their support and positive finite exact reciprocal gap; the outer convex obstruction is exact collinear betweenness. All three denominator equalities at each corner are replayed. This checks a neighborhood of all 36 corners, not every edge point or facet point.

The verifier also independently rereads and checks the companion polygon certificates and derives their vertex coverage, not just their list of names.

    python -B verifier.py ../c7-550-affine-anisotropy/SITES.json ../c7-positive-chart-whole-facet-polygons/RECEIPT.json | diff - CHECK.txt
