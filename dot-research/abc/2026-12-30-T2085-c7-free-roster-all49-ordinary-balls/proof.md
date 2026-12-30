# C7: the free seven-label three-column roster realizes all 49 ordinary open-ball traces in R^3

## Theorem

There exist 21 distinct rational points in ordinary three-dimensional Euclidean space, arranged into three labeled groups A=(A_0,…,A_6), B=(B_0,…,B_6), C=(C_0,…,C_6), such that for every i,j∈Z/7 there is an ordinary open ball containing exactly A_i,B_j,C_{4(i+j) mod 7} among these 21 points. Thus the free optimum of the roster subproblem on the prescribed 49 requests is 49. This answers the free-placement question in main's paper/geometric-transversals/chapters/07-rosters.tex (section roster46) and docs/geometry-frontiers.md C7, without asserting results for fixed straight columns or other C7 questions.

## Exact certificate and proof

The attached cert.json explicitly gives all 21 distinct rational three-dimensional points in order A_0,…,A_6,B_0,…,B_6,C_0,…,C_6, and each of 49 balls by its rational center and rational positive squared radius. For each i,j, calculate r²−||p−center||² by exact rational arithmetic for each of the 21 points. All 1,029 values are nonzero and have positive sign exactly for indices {i,7+j,14+4(i+j) mod 7}; the other 18 per ball are strictly negative. The included independent cert-only verifier computes these signs directly (no numerical optimization), checks coverage of all 49 ordered pairs and distinctness of all 21 sites, and obtains minimum absolute power margin approximately 4.6227496614e−5, strictly positive. Minimum squared radius approximately .38160480597 is strictly positive. Upper bound 49 is the number of requested pairs, hence equality. Other ball traces may exist; the roster definition permits those.

The construction was found from a seven-cycle double rotation in R^4 with frequencies 1 and 3, then rationalized to 21 unit sphere sites and a common rational unit pole p. All 49 affine cap inequalities n·X>h hold strictly on the specified triples and not on the other 18 sites; each also strictly excludes p. Let H be the rational Householder reflection taking p to e_4. Put z=H(X), u=(z_1,z_2,z_3)/(1-z_4), and w=H(n). The pole condition A=h−w_4>0 ensures the transformed strict cap is an ordinary open ball:
 
    A||u||²−2(w_1,w_2,w_3)·u+(h+w_4)<0,
    center=(w_1,w_2,w_3)/A,
    r²=||center||²−(h+w_4)/A.
 
Every quantity is exact rational. The same cert-only verifier checks all 21 unit equations, all 49 pole inequalities, all 1,029 cap signs, the stereographic positions, the exact center/radius formula and the power identity n·X−h=A(r²−||u−center||²)/(1+||u||²). The conclusion uses the explicit certified rational coordinates, not the numerical search; construct.py documents the exploratory seed and numerical LP rounding followed by exact checks. No external solver is needed to verify cert.json (Python standard library suffices).

## Reproduce

    python root-independent-check.py

The actual native output is in root-independent-results.json. Its exact margins agree with results-construction.json, including the minimum positive cap, pole, physical power, and radius-squared margins. This is a finite explicit existence proof for the stated configuration; no external mathematical priority claim is made.
