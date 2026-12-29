# The residual compressed equality locus is the published upper construction's limiting locus

This is a geometric identification, not a new global optimality theorem. It explains why direct constrained numerical minimization of the natural residual A=H double-collision limit repeatedly gives the published g°=2.36550083843851, instead of a different number.

The residual coordinates after compression have four positive physical slope variables p,x,z,t. At the double-collision limit t→1, v→1, z→C, a,c→0, label locations are
```
P0=(0,−1/p), P1=(0,1/C), P2=P5=O=(0,1),
P3=P4=Z=(1,0), P6=(1+f x,−f).
```
The splitting directions at O and Z are respectively the y-axis and x-axis. Consider the two normalized quadratic forms L=[[1,U],[U,C]], H=[[1,W],[W,D_H]]. At the candidate equality locus take D_H=1 and all three physical energy comparisons tight:
```
q0,H/p = f q6,H,
q0,L/p = (1+ell) f q6,L + ell P,
f q6,L = E,
ell=(p+x)/(C−x), P=C−2U+1, E=x(C−1)−2C+2U,
q0,M=Q_M(p,1), q6,M=Q_M(x,−1).
```

These are exactly the five active conic conditions of the source's upper limiting model after relabeling and an affine change of axes. Each can be checked geometrically without optimizing:
1. D_H=1 means the H-conic Q_H(X,Y)−2X−2Y+1=0 passes through O and Z and is tangent to the y-axis at O and the x-axis at Z. Conversely simultaneous tangency forces D_H=1 by evaluating the quadratic coefficients (or equality of tangent powers from their intersection).
2. In L, the point P1=(0,1/C) and O are on a conic tangent to the x-axis at Z. Indeed its equation is Q_L(X,Y)−2X−(C+1)Y+1=0. Conversely the tangent-power equality from the two axes forces the vertical near-point ordinate to be 1/C.
3. q0,H/p=f q6,H says the H-conic through Z, P0, P6 is tangent to the x-axis at Z: a conic based at Z with that tangent has equation Q_H(P−Z)+β Y=0, and the two positive energies divided by |Y| give the same β.
4. The equality q0,L/p=(1+ell) f q6,L+ell P is exactly equality of lifted affine heights at the crossing 03/16, hence cocircularity of P0,P1,P6,Z in L. Here T1,L=P corresponds to P1=(0,1/C).
5. f q6,L=E is exactly that the L-conic through O,Z,P6 is tangent to the y-axis at O: the equation Q_L(X,Y)−(1+C)X−2CY+C=0 evaluated at P6 reduces to f²q6,L−fE=0.

To match the published source labels and directions, let source O=P3=P6=(0,0), Z=P4=P5=(z_*,w_*), the source splitting vectors horizontal at O and (1,d_*) at Z. Their tangent lines intersect at R=(z_*−w_*/d_*,0). Take the affine coordinate basis ex=Z−R, ey=O−R, origin R. Source P1 (far left) maps to residual P0, source P0 (near left) to residual P1; source P3/P6 map to residual P2/P5; source P4/P5 map to residual P3/P4; source P2 maps to residual P6. Source Euclidean I maps to L and source Q maps to H after each metric's horizontal normalization. The five conic equalities are precisely the source active constraints Δ0124(I)=Δ0345(I)=Δ2346(I)=Δ1245(Q)=Δ3456(Q)=0, with tangent-divided rows where appropriate. Conversely near the published nondegenerate limiting locations this affine map is invertible and the five equations yield the same equality locus by the source-family identification in `c4-seven-upper-local-slack.md`.

The independent standard-library Fraction replay reads the previously proved rational intervals for all eight source limiting parameters, transforms the basis, maps the sites and transforms both quadratic forms. It obtains outward rational enclosures
```
C≈4.9981863, U≈.7858932, D_H≈1, W≈.1398323,
x≈3.1926611, p≈.25937189, f≈.4266421,
R_x≈−1.2501134, B≈3.855468, D≈.20007256.
```
It confirms interval overlap with D_H=1 and D=1/C and zero gaps in all three active energy equations. The exact identities are the preceding conic arguments, not numerical overlap. Run `python3 c4-seven-residual-boundary-transfer-replay.py`.

Thus the existing global upper family appears naturally at the residual equality locus. Remaining nontrivial task: prove the global constrained minimum actually lies there (or find another feasible limiting stratum). The identification alone does not justify dropping the interior variables, or claiming the global lower and upper coincide.
