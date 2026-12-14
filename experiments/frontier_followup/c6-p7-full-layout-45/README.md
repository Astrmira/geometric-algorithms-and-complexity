# 45 out of 49 full-site cyclic tests at p=7

There exist 21 distinct integer sites in three-space for columns
x=0,2,1 (seven labels each, all sites always present) on which 45
of the 49 affine triples y=i+jx mod seven are exact ball traces.
For this fixed labelled configuration only, the count is exactly 45;
the result does not upper-bound any other configuration.

The search moved the sites to the unit 3-sphere via
u ↦ (2u,‖u‖²−1)/(1+‖u‖²), adding the north pole as an obligatory
negative. For each query maximize the signed affine separation margin
over normals of infinity norm one. This is the maximum of eight LPs:
fix one coordinate to ±1 and bound the others by 1 in absolute value.
The ordinary cube relaxation suffices for a strictly positive optimum,
but would return zero for all impossible queries, losing their gradient.
On a smooth active set the sensitivity at a site is the signed
optimal multiplier times the normal. Projecting these slopes onto
tangent spaces and minimizing randomly reweighted squared hinge
deficits allowed moves through infeasible configurations. Rotating the
moving pole back to north and inverting yields ordinary balls: an
affine score positive inside and strictly negative at north pulls
back to a quadratic with negative leading coefficient after clearing
the positive denominator. No numerical optimum is used as proof.

Read cert.txt as follows. First 21 rows: sites XYZ for columns 0,2,1
in that order, labels 0 to 6. Next 45: i j d X Y Z r for the ball of
center (X,Y,Z)/d and squared radius r/d². All 945 cleared signs are
strict. In fact each spatial coordinate can be independently perturbed
by ≤98/100 without changing a single one of these signs: for b=dP−C
the cleared score changes by at most 2d(98/100)‖b‖₁+3d²(98/100)².

Last four rows: i j followed by site-index pairs and weights a b w,
indices zero-based. A ball realizing this triple would require
‖P_b‖²−‖P_a‖²−2 center·(P_b−P_a)>0 for every indicated inside a and
outside b. Positive weights annihilate the linear term and give a
strictly negative sum at the unperturbed sites. No negative claim for
perturbed sites is needed. Run python3 check.py | diff - CHECK.txt
with assertions enabled (Python standard library).
