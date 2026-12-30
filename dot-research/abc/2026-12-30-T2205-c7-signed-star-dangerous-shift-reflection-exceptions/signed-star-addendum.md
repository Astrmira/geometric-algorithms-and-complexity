# Addendum: exact signed horizontal-shift/reflection stars localize the exceptional leading geometry

The norm-only addendum is a convenient sufficient condition. Here we refine it: mere repeated centered norms at a vertex need not cause any trouble at all.

## Statement

For a fixed arbitrary real leading bank \((A_i,B_i,C_i)\), at each label i write a star point \((\mu_e,\nu_e,\sigma_{ie})\) for each nonzero-leading comparison \(e=\{i,j\}\), where \(\mu_e,\nu_e\) are as in proof.md and \(\sigma_{ie}=\operatorname{sgn}(A_i-A_j)\). Define the following **dangerous ordered pairs** e,f of distinct old colors in one i-star, ignoring constants entirely:

* **Translation pattern:** there are star colors g,k such that
\[
\nu_g=\nu_e,\quad\nu_k=\nu_f,\quad
\sigma_{ig}=\sigma_{ie},\quad\sigma_{ik}=\sigma_{if},\quad
\mu_g-\mu_e=\mu_k-\mu_f>0.
\]
* **Reflection pattern:** there are star colors g,k such that
\[
\nu_g=\nu_f,\quad\nu_k=\nu_e,\quad
\sigma_{ig}=-\sigma_{if},\quad\sigma_{ik}=-\sigma_{ie},\quad
\mu_g+\mu_f=\mu_k+\mu_e .
\]
Colors may be repeated in the witnesses where the displayed conditions permit. The reflection test deliberately omits the additional actual-time inequality that the reflected run moves forward; it is a necessary relaxation.

Let \(t\) be the number of unordered leading-degree-drop comparisons \(A_i=A_j\), and \(s\) the number of unordered nonzero-leading colors participating as an OLD color in some dangerous ordered pair at either endpoint label. Then outside a proper algebraic hypersurface in the fixed bank's real constant fiber,
\[
m\le 3(t+s)+(2+3\log_3 29)(N-1).
\]
In particular \(s=0\) whenever each comparison centered norm is unique inside its endpoint stars, but \(s=0\) can also hold with actual repeated norms. This is still a generic-D, not unrestricted, result.

## 1. Mandatory local signed geometry

Use the independent cubic fields over generic constants as in the norm-only addendum. A mark using two distinct old nonzero-leading colors e (left at a) and f (right at b), old owner i, has new endpoint colors g (left at c) and k (right at d). Suppose the two old cyclic color fields remain independent over the sampled offset field. Equal widths force the new endpoints to be in these two fields, preserved or swapped, by the character-axis argument; in particular both new endpoint degrees are three and both new comparisons must have nonzero cubic leading coefficient.

In the preserved case \(c=a+h,d=b+h,h>0\). Monic means and centered norms force \(\mu_g=\mu_e+h,\nu_g=\nu_e\) and likewise \(\mu_k=\mu_f+h,\nu_k=\nu_f\). More strongly the new g-comparison monic cubic must be the old e-comparison shifted in its argument by \(-h\): this translation gives exactly its required mean and centered norm (hence leading three normalized coefficients), and its one root c fixes the constant. Thus its monic derivative at c equals the old monic derivative at a. The old comparison is a simple entering switch of owner i, and so is the new one; their actual derivatives must both be positive there. Multiplying those monic derivatives by the actual leading differences gives \(\sigma_{ig}=\sigma_{ie}\). Similarly the two exiting derivatives are both negative, giving \(\sigma_{ik}=\sigma_{if}\). These are exactly the translation pattern conditions.

In the swapped case \(c=-b+r,d=-a+r\). Monic mean and norm matching makes the new left comparison the monic negative reflection of the old right comparison about \(r/2\), and conversely for the other side. Their monic derivatives agree at the reflected roots (differentiate \(-f(r-z)\)). But the left new switch enters whereas the old right switch exits, so the actual leading signs must be opposite. The other pair also flips sign. This gives exactly the reflection pattern conditions.

These sign arguments are valid for the actual input family even if new endpoints are initially complicated: at the sampled weak predicate we should also preserve the FOUR chosen simple endpoint derivative signs as strict local conditions. For a hypothetical old generic constant mark, if a chosen new tie was originally multiple we may not impose its derivative sign directly. Instead use the original strict right/left winner inequalities locally, or more simply the non-strict entering/exiting derivative sign (which is required by any strict one-sided win), preserving it by one of the following local choices. If its actual derivative is nonzero, strict sign persists in the local sampling neighborhood. If zero, add its derivative equation at the selected root: all comparison derivative roots are fixed relative to their old shift anchor and available over \(L^*\) with that old color, so hold that endpoint root fixed and impose its affine value equation; its derivative remains zero exactly. Then the sampled algebraic matching to a simple old root under shift/reflection is impossible if new derivative is zero. This extra affine equality has the same degree and same coefficient-field budget as the original local branch rows. If the other new endpoint has a fixed h imposed by this derivative root, its equality is affine in offsets as well. Thus the necessary derivative orientation is rigorously retained without global interval tests or any degree increase in sparse sampling.

If the old pair e,f is not dangerous, either local algebraic case is therefore impossible. This puts the exact exception trigger on the four *signed* star points rather than mere norm coincidences.

## 2. New degree drops do not have to be discarded

Only old colors need independent cubic fields. If either new comparison has degree less than three, the two endpoint fields jointly have degree at most six, incompatible with the old width's degree nine under full two-color independence; hence the local obstruction applies automatically.

For completeness the branch-sampling degree-three lemma also accommodates new comparisons of unequal lower degrees. Each new comparison tying at an endpoint of a strict run is nonconstant (an identically zero comparison could not be strictly beaten on that run; a nonzero constant cannot tie). Normalize to monic.
* If at least one is linear, solve its root (affine in offsets) and impose the other polynomial there, degree≤3.
* If both have equal degree two or three, subtract their monic leading terms exactly as in proof.md (the difference is of degree at most one or two). The degree-two common-polynomial case uses the same fixed derivative-critical reasoning.
* If one is monic cubic and the other monic quadratic, reduce the cubic modulo the quadratic. The remainder is affine in h with coefficients affine in offsets (the quadratic's linear coefficient is fixed). This is exactly the A≠0 quadratic remainder case of proof.md: use \(-s/r\) locally when the linear coefficient r is nonzero, impose the degree≤3 cleared quadratic equation, or make the remainder identically zero and select the quadratic root branch. A tangent root may be fixed as above.

All branch rows still use at most the two old-color fields over the same global derivative-critical multiquadratic enlargement, even when a new comparison has smaller degree. Therefore only marks touching an OLD degree-drop color or an OLD dangerous color are discarded (at most three old endpoints per color). Discard also the at most \(2(N-1)\) same-color old marks by the DS3 center argument. The remaining two-color local obstruction, degree-three sparse sampling and character pivot count in proof.md apply unchanged, proving the displayed bound.

## 3. Why the condition is strictly broader

For fixed owner leading point, the star geometry can have a same-side repeated centered norm with only two members in that norm fiber. There is then just one possible positive horizontal translation from that fiber, so it cannot match TWO distinct old colors with the same positive shift unless another fiber supplies an equal shift. If all other fibers are singletons, and the repeated fiber has just one sign, no translation or reflection pattern is possible at that owner. The replay constructs an explicit rational leading bank where this happens, no other owner is dangerous, yet norm-only bad colors are present. Thus this criterion strictly reduces the signature-exception penalty.

The theorem is an exact necessary geometric characterization of the local arithmetic obstruction's possible escape, not a claim that a dangerous pattern necessarily yields an actual paired mark. Bounding dangerous old colors in genuinely high-complexity leading stocks, or ruling out the remaining proper D-exceptional loci, is still open.
