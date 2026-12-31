# Arithmetic rigidity of near-Hermite periodic motif efficiency

For an actual m-residue periodic planar stock P, write
               e(P)=m c(P)=m² G(P)²/(4A(P)).
The universal shortest-period and average-gap bound is e(P)≥sqrt3/8. This packet proves an arithmetic obstruction to approaching this coefficient exceptionally tightly. Let δ=1/(1000m), m≥2.

**Theorem.** If an actual periodic stock satisfies
                       e(P)≤(sqrt3/8)(1+δ),             (1)
then after similarity and translation its two motif-coordinate lists round to a graph of a permutation over Z/mZ, with all six lists
                  X, Y, X+Y, X−Y, X+2Y, 2X+Y
also permutations. The rounded graph must in addition obey the following exact inequality for every primitive integer period direction (i,j):
            g_int(i,j) ≤ sqrt(i²+ij+j²)(1+11δ)
                                      +4mδ(|i|+|j|),    (2)
where g_int is the largest cyclic gap in the integer residues iY−jX on the circle of circumference m.

Consequently no actual stock can satisfy (1) if gcd(m,30)>1. By the previous attainment theorem for c_m this gives the strict optimized bound
               m c_m > (sqrt3/8)(1+1/(1000m))
for all such m. The odd multiples of three or five are new; even m already have a stronger obstruction. The coefficient does not claim a constant uniform gap as m→∞.

The same strict bound holds for m=7,11,13,17,19,23 by a complete small rounded-permutation enumeration with robust geometric violations of (2), not by assuming that the six permutations alone suffice. Thus it holds for every 2≤m≤28. The case m=1 instead is the ordinary triangular Bravais equality.

## 1. Near equality forces physical shape and simultaneous rounding

Normalize the shortest period length to one and take reduced basis v=(1,0),w=(u,h), 0≤u≤1/2, u²+h²≥1, h≥h₀=sqrt3/2. The shortest projection average gives G≥h/m, hence e(P)≥h/4. Under (1),
                  h₀≤h≤h₀(1+δ),     mG/h≤sqrt(1+δ)≤1+δ/2.
Also 1/4−u²≤h²−3/4≤2δ, so
                  0≤1/2−u≤4δ,  0≤h−h₀≤δ.
In particular B=|w|≤sqrt(1+2δ)≤1+δ. The primary x and y coordinate lists therefore have cyclic gaps at most (1+2δ)/m since their normal primitive period lengths are B and 1 respectively.

Translate a motif site to the origin of the lattice-coordinate torus. Each of the x,y lists has exactly m distinct residues: otherwise a largest gap would be≥1/(m−1)>(1+2δ)/m. Sort each one separately, starting at zero. If its sorted residues are x_(k), k=0,...,m−1, the gap upper bound implies every prefix deviation from k/m is at most 2δ, and the tail gap upper bound implies it is at least −2δ (sum of all m gap deviations is zero). The same holds for y. Round every actual coordinate to the corresponding grid point k/m, thereby creating integer labels X,Y modulo m, each a permutation, with
                       |x−X/m|≤2δ,  |y−Y/m|≤2δ
for the selected representatives starting at zero. Both rounded coordinates of the distinguished origin are zero. This is a rounding of the same actual motif inventory, not separately optimized projections.

The primitive direction (i,j) has actual length L=|iv+jw|. Put L₀=sqrt(i²+ij+j²), its length in the triangular period. The norm of difference from that triangular vector is ≤5δ|j|≤10δ L₀, since |j| h₀≤L₀. Thus L≤(1+10δ)L₀. Multiplying by mG/h≤1+δ/2 shows the actual fractional gap in this direction is at most
                          L₀(1+11δ)/m.
Each rounded projection differs circularly from its actual projection by at most 2δ(|i|+|j|). Therefore an original rounded open interval of length g_int/m without projected grid residues loses at most that margin at each end when passing to the actual residues. The true largest fractional gap is at least g_int/m−4δ(|i|+|j|) (trivial if the expression is negative). This works for singleton projection values too, using the whole-circle gap. Comparison proves (2).

For the six short triangular projection lists X,Y,X±Y,X+2Y,2X+Y, the corresponding integer directions have norm L₀≤sqrt3 and |i|+|j|≤3. If any rounded list is not a permutation, a missing integer residue forces some cyclic integer gap at least two. But (2) gives
       g_int≤sqrt3(1+11δ)+12mδ
             ≤(7/4)(1+11/2000)+12/1000 <2
for m≥2. Thus all six integer lists are permutations. This deduction uses the actual shape/radius constraints and a strict rounding margin; it is not an assumption about a preselected integer motif.

## 2. Modular moment obstructions for factors 2, 3, 5

Let S_k=sum_{a=0}^{m−1} a^k. Every permutation list has sum of its kth powers congruent to S_k modulo m, for every positive integer k.

If m is even, from X,Y,X+Y one obtains S_1≡2S_1, hence S_1≡0 modulo m. But S_1=m(m−1)/2 is not divisible by m. (The known prior even-m geometric improvement is stronger.)

If 3 divides m, then X±Y being permutations and the identity
                        (X+Y)²+(X−Y)²=2X²+2Y²
imply 2S₂≡4S₂, thus m divides 2S₂. However 2S₂=m(m−1)(2m−1)/3; because neither factor m−1 nor 2m−1 is divisible by three, this is not divisible by m. This rules out every multiple of three, not only m with a single power of three.

If 5 divides m, use the integer polynomial identity
 −9(X+Y)^4+(X−Y)^4+(X+2Y)^4+(2X+Y)^4 =9X^4+9Y^4.
All the cross moments cancel. The permutation property makes the left side sum congruent to −6 S₄ and the right side to 18 S₄, hence m divides 24 S₄. But
    24 S₄=4 m(m−1)(2m−1)(3m²−3m−1)/5
is not divisible by m for 5|m because the remaining numerator factors apart from m are nonzero modulo five. Thus (1) is impossible. This proves the claimed strict arithmetic obstructions via exact integer identities in the rounded motif, including composite m.

## 3. Small coprime-to-30 counts

The rounded motif can be represented as a permutation f(X)=Y with f(0)=0. Enumerate each such f with the six permutation conditions by the simple exact recursion: pick an unassigned X; permit a Y only when Y, X+Y, X−Y, X+2Y, 2X+Y are all unused in their respective residue lists. Maintain five exact m-bit masks and continue until assigning all X. For speed, forbidden Y values for a candidate X are obtained by exact circular bit rotations of masks, modular negation for X−Y and modular halving for X+2Y (odd m). Each map is independently checked on every singleton residue and each candidate X; union-linearity then certifies the exact forbidden set for an arbitrary mask. Choosing the row with the fewest candidates is only a deterministic pruning heuristic; every legal permutation remains represented. No oracle or floating test is used.

For each complete rounded graph, check the exact integer projection gap in actual possible short primitive directions. A strict violation of (2) can be checked by the rational squared inequality
       [g_int−(|i|+|j|)/250]² > (i²+ij+j²)(1+11/(1000m))²
with positive expression inside the square. In our complete banks the first violations always occur in directions of squared triangular norm 7, 13 or 19. The replay enumerates exactly all those possible f, proves a strict violation for every one, and separately counts affine graphs versus nonlinear ones. The exact table is:
  m = 7:  2 graphs, 2 affine; 2 failures at norm² 7.
  m =11:  6 graphs, 6 affine; 6 failures at norm² 7.
  m =13: 34 graphs, 8 affine; 32 failures at norm² 7, 2 at 13.
  m =17: 12 graphs,12 affine; 6 failures at norm² 7, 6 at 13.
  m =19:128 graphs,14 affine; 120 failures at norm² 7, 6 at 13, 2 at 19.
  m =23: 18 graphs,18 affine; 6 failures at norm² 7, 6 at 13, 6 at 19.
In particular the six permutation conditions admit nonlinear graphs in some cases, so excluding just line graphs would not suffice. All the graph exclusions transfer to actual physical motifs via the robust rounding bound (2), not merely an exact grid equality argument.

For m=7 one can also see the obstruction geometrically: the six forbidden difference slopes in the projective line over F₇ leave just two possible slopes for every pair of graph points. A noncollinear triple determines three distinct slopes, so the graph must be affine. Its two possible slopes are 2 and 1/2, giving a collapsed projection in triangular primitive directions (1,2) or (2,1) of norm√7, in strict contradiction to (2). This independently explains the first enumeration.

## 4. Actual rounded-stock controls

The exact replay verifies the modular power identities, enumerates all six finite permutation banks and every certified robust failing direction, and then constructs actual rational physical near-triangular motifs for each rounded graph with deliberately perturbed x,y positions inside the allowable rounding intervals. Their projected gap is computed from the actual literal residues, and its physical width divided by the true period length independently exceeds the new efficiency threshold. The analytic rounding inequality transfers the contradiction to *all* admissible perturbations, not just these controls. All enumeration and arithmetic is exact. The finite bank claims only the displayed m, not unknown larger coprime-to-30 cases.
