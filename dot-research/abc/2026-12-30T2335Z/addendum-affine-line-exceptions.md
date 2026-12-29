# C7: all but finitely many parameters on every distinct-direction affine offset line

This theorem strengthens the sharp infinitesimal straight-ray result to the entire affine line, with a quantitative exceptional-point bound. It also gives a true finite exceptional witness with more than N−1 marks (the monograph's seven-label rational data, independently rechecked below).

## Statement

Fix an arbitrary old bank p_i of N≥2 real polynomials of degree≤3, and any affine line of offset vectors
\[
 d_i(s)=u_i+\lambda_i s,\qquad s\in\mathbb R,
\]
where the direction coefficients λ_i are pairwise distinct. The offsets themselves must be distinct at the parameter used for an actual mark. Let L be the number of finite strict old winning runs in the fixed original bank. Then there is a finite exceptional set E such that for every s outside E the maximum number m(s) of actual disjoint equal-width forward-marked pairs (in the original problem's sense) is at most N−1. One may take
\[
 |E|\le 3L(N-1)^2+3\binom N2+3\binom N3.
\]
The pair term includes parameters where two offset values coincide, which can instead be left outside the problem domain. Apart from these invalid parameters and the finitely many nonregular parameters defined below, the stronger aggregate excess bound is
\[
 \sum_s \max(m(s)-(N-1),0)\le3L(N-1)^2.
\]
The sum over real regular parameters has finite support. This says only that high counts occur at isolated parameter values on any such fixed affine line. The exceptional set depends on the entire fixed bank and direction. It does not bound the worst exceptional m(s), and does not exclude arbitrary nonlinear offset curves.

## 1. Regularize the affine line

Apply the straight-ray proof's redundancy elimination to the base bank p_i+u_i and directions λ_i. If a triple has identical normalized pair-tie polynomials, its middle-rate function is a strict convex combination of the other two at every s; deleting it changes no strict winning runs in the new bank at any s. If two base polynomials differ by a constant, their equality happens at at most one s (direction coefficients are distinct), so retain them and exclude that parameter if it exists. It is not necessary to remove identically equal base polynomials globally, since the line may run through both signs of s. Repeat convex-combination deletion until none remains. The original comparison bank p_i at offset zero remains unchanged for purposes of its old runs; only the affine new-bank representation is reduced, and all its strict runs are exactly preserved under these deletions for every s.

Each remaining pair has either constant difference and at most one equality parameter, or nonconstant difference with at most two possible values of t where its derivative vanishes. In the latter case each such t produces at most one exceptional s. Each remaining triple has at most three values of t at which the two normalized pair-tie polynomials agree, because their difference is nonzero of degree≤3; each t again gives at most one s. Thus at most \(2\binom N2+3\binom N3\) parameters are needed for pair/triple regularity, and another \(\binom N2\) for distinct offset values if desired. Outside these finitely many parameters the reduced new bank consists of distinct polynomials, all actual winning switches are simple with unique two-label ties and strict third-label gaps, and both tails have strict winners. At each such parameter strict winner words and their finite endpoint branches remain locally stable and analytic. The original old bank can be fully degenerate.

## 2. Nonidentical translated profiles give isolated parameters

Take one old strict run (a,b) of i, and a new matching run (a+h,b+h) at a regular parameter, with actual immediate new neighbors H,R. Here h>0 and h<b−a as always. Define
\[
 F(x)=\frac{p_i(a+x)-p_H(a+x)+u_i-u_H}{\lambda_H-\lambda_i},\quad
 G(x)=\frac{p_R(b+x)-p_i(b+x)+u_R-u_i}{\lambda_i-\lambda_R}.
\]
In this section F and G need not vanish at zero, and H,R need not equal the old endpoint neighbors; they can even be the same label. Both denominators are nonzero since the new donors differ from the owner and the λ's are distinct. The exact new ties state
\[
 F(h)=G(h)=s.
\]
If F−G is not identically zero, it has at most three real roots, and every such root determines at most one parameter s. No algebraic or real-root regularity assumptions are needed for this finite count. For the fixed old run there are at most (N−1)^2 choices of ordered new donors. Thus over all L old runs, there are at most 3L(N−1)^2 potential (run,H,R,parameter) exceptional records, and at most as many exceptional parameter values.

If F=G, at a regular actual marked parameter s=s_0 the two actual switch derivatives imply F'(h) and G'(h) are nonzero. Hence by the implicit function theorem h(s) exists analytically on a full neighborhood of s_0 and is strictly increasing or strictly decreasing there. By simple endpoint and strict third-label gaps, the actual new run endpoints stay exactly a+h(s), b+h(s), and the same actual width is preserved throughout that neighborhood. More explicitly, the two pair-tie branches are uniquely determined by their simple roots at s_0, and the entire strict run remains maximal because no maximum tie can enter its interior or change its immediate neighbors in this regular neighborhood. No requirement that F(0)=0, or that the original old run remain a run in the positive-offset bank, has been used. For H=R, identical F and G would make a nonconstant polynomial periodic with period b−a, impossible; but even this additional observation is unnecessary for the count.

For a radial line u=0,s>0, F'(h)>0 whenever the actual old/new overlap holds: at the new start c=a+h the original old i is strictly above H, giving λ_H>λ_i; the simple new change H→i then gives the positive derivative. On an arbitrary affine line the sign may be either way, which is handled next.

## 3. Bidirectional local token bound

Let P_i be a regular reference old bank and compare P_i to P_i+λ_iζ for small ζ>0, with pairwise distinct λ. Suppose chosen finite runs preserve width, some translating strictly right and some strictly left, with all closed union spans disjoint. Assume their equality persists arbitrarily close to zero for each, so fixed simple endpoint neighbors yield identical normalized translated donor profiles as in the straight-ray proof; this hypothesis is satisfied by the F=G analytic branches of section 2 when P_i is the new bank at s_0. We count ALL of these moves together.

For each right-translating pair the sign and root argument from the straight-ray proof says its marked reference run must:
* either be a first occurrence, with its immediate successor also a first occurrence, so consume these two first tokens;
* or be a last occurrence, with its immediate predecessor also a last occurrence, so consume these two last tokens;
* or be the unique strict occurrence of its label, so consume its own first and last tokens.

For a left-translating pair reflect time t→−t in both banks; the reflected pair translates right along the same rate direction. Its reflected first-case tokens become precisely the original marked run's last token and immediate predecessor's last token. Its reflected last-case tokens become precisely the original marked run's first token and immediate successor's first token. Its unique-owner first-and-last tokens still correspond to its two different tokens. Thus in either movement direction every mark consumes exactly one of the SAME three token types in the original reference word. The nonadjacency argument therefore applies jointly, not separately by direction: a same-token conflict forces adjacent or identical marked old positions. The left tail's first token and right tail's last token are unused as before. Therefore m≤N−1 for the combined set.

Now at any fixed regular parameter s_0 in the original affine-line problem, extract all marks in a given admissible set whose F=G. Use the reduced regular new bank at s_0 as P. Their new reference runs have disjoint closed intervals with positive finite gaps because the original marked union spans were disjoint. At s_0+ζ each analytic branch translates by h(s_0+ζ)−h(s_0), nonzero of fixed sign, preserving width and overlapping its own current reference run for small ζ>0. Finitely many shifts can simultaneously be made small enough that all closed union spans are disjoint. Thus section 3 bounds this persistent subset of marks by N_reduced−1≤N−1. At any regular parameter outside the isolated records from section 2, the whole admissible set is persistent, proving the claimed bound. At a regular exceptional parameter, any excess above N−1 is supplied by distinct nonidentical (old run,new donors,parameter) records, since each old run can occur at most once in one disjoint selection. Summing over the finite exceptional support gives the aggregate excess bound.

This proof is logically independent of whether the fixed old bank itself has triple ties or isolated maximum contacts, because the only reference for the local token argument is a reduced regular NEW bank at s_0. The earlier straight-ray infinitesimal theorem additionally establishes that for u=0 there is no positive exceptional parameter sufficiently close to zero, even if the original bank is degenerate.

## 4. Sharpness and actual exceptional points

It is not possible to remove the isolated exceptional parameters. The main monograph theorem Seven pairs under constant offsets, in paper/geometric-transversals/chapters/04-paired-times.tex, uses seven rational cubics and seven actual disjoint equal-width forward pairs. Its exact source data is experiments/cubic_seven_windows.json from main, pinned blob SHA `70bf012ec62f9b3e68df35d2ff0d70b299bd3e22bb9a196ce69c46b75e612690`; retrieve this original 59,844-byte JSON as the replay input. Use its old constants as p_i and the difference of new/old constants as λ_i, u=0. These directions are pairwise distinct by exact subtraction. At s=1 the seven labeled pairs beat N−1=6, so this is a literal finite exceptional parameter on a distinct-direction ray. The independent replay verifies actual old and new maximal strict marked intervals directly: all 28 rational endpoints, each of the 84 winner-difference strict interior probes and exact Sturm root counts (no interior roots), endpoint ties with strict third-label comparisons and simple derivatives, equal widths and disjoint ordered union spans. It also checks the actual F−G polynomial and its exact root at each marked h: all seven are nonidentical (six cubic differences and one quadratic), each with a simple designated h-root. The source witness is existing monograph evidence, not a new lower-bound construction. The novelty is the finite exceptional set theorem and the explicit demonstration that this old seven-label example necessarily lives at an isolated high-count parameter.

The joint bidirectional local token bound is also attained on a single mixed-direction ray. In the straight-ray chain p_{j+1}−p_j=g(t−2j), g=t(t−10N)(t−20N), give the adjacent rate differences in pairs of two, with common values δ_k=(-1)^k 10^k for k=0,...,(N−3)/2 and odd N≥5. Starting with λ_0=0 define λ_{j+1}=λ_j−δ_floor(j/2). The rates are distinct: in any nonempty contiguous sum of adjacent decrements its largest-magnitude term(s) dominate the sum of all terms from smaller-magnitude blocks, because a block has at most two terms and the base is ten. For each odd internal owner j, the adjacent pair differences are perturbed by the same δ_k ζ. Around each of the first and last root clusters of g, simple increasing branch roots of g−δ_k ζ move strictly right for δ_k>0 and left for δ_k<0, preserving the width two. Choose all odd internal owners in both clusters. The same adjacent-sign sum argument as in the straight-ray construction gives global strict winning intervals, and all shifts can be made smaller than one sixteenth so the closed spans remain disjoint. There are N−1 pairs in total, including both motion directions. The independent replay verifies every actual marked interval against all other labels on mixed stocks N=5,7,9,11 via exact pair-root isolation, strict rational probes and exact endpoint gcd matches.
