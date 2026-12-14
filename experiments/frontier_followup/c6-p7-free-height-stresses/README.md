# Four disjoint stresses: a 45-test obstruction even with free site heights

Keep the 21 sites of the stereographic 45/49 witness (repeated here
as sites.txt, maximum absolute coordinate one million). Permit **every**
spatial coordinate of every site to vary independently by up to 50.
For the resulting P_u, assign arbitrary real site heights H_u once.
For each of the 49 cyclic queries choose a separate affine function
f_i on three-space and select the sites with f_i(P_u)>H_u. At most
45 queries can realize their prescribed triples. At the original
positions even ordinary balls attain 45, as in the companion witness.

This includes all common additive site biases, even chosen jointly with
all readouts, and arbitrary common quadratic forms (including every
affine change of coordinates followed by ordinary balls). It is also
unchanged by projective maps with denominators strictly positive on
all sites: clear the denominator into each height. The proof does not
allow query-dependent heights, sign-reversal of the height coefficient
per query, arbitrary relabellings or unrestricted site movements.

## Certificate and proof

Index columns x=0,2,1 consecutively, with labels 0,…,6. Here write the
test index i=7a+b using its **two endpoint labels**, not the slope.
Its sites are a, 7+b, 14+((4(a+b)) mod 7). Put s_iu=+1 for members
and −1 otherwise. Strict success requires s_iu(f_i(P_u)−H_u)>0 for
all u; equality on just one side can be removed by shifting the affine
constant. A positive dependence among these inequalities precludes
simultaneous success.

Each row of supports.txt begins with a root test, followed by numbers
49i+u encoding a support F of test-site pairs. We seek positive w_iu
on F, normalized to sum one, satisfying

    Σ_i s_iu w_iu = 0                         for each represented site u,
    Σ_u s_iu w_iu (P_u,1) = 0                 for each represented test i.

All absent entries carry weight zero. The second condition at the
root follows by summing over tests and using the site conditions.
With this block omitted and normalization appended the remaining
system A w = e_last is square. Exact rational inversion verifies w>0.
Summing the alleged strict inequalities with these weights gives
0>0. Our four supports have disjoint **test sets**, so at least four
of 49 must fail. Sites may overlap freely.

## Independent motion

With W=diag(w), R=50 put E=W⁻¹ A⁻¹ ΔA W. For any row j, the absolute
row sum is at most

    R / w_j · Σ_{i≠root} (Σ_{d=1}^3 |(A⁻¹)_{j,(i,d)}|) Σ_{u:(i,u)∈F} w_iu.

The verifier checks all these bounds strictly below 1/2. Then the
perturbed normalized weights are W(I+E)⁻¹ 1, positive because
||(I+E)⁻¹ 1 − 1||∞ ≤ ||E||∞/(1−||E||∞)<1. Thus even a simultaneous
deformation and redesign of every height and affine function fails.
This is a local obstruction to a constructive route, not a global
upper bound for the geometric problem.

Run python3 check.py | diff - CHECK.txt with SymPy and assertions enabled.
