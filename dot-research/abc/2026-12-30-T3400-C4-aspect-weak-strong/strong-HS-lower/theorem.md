# Sharp strong lower scale for congruent rotating ellipses with growing eccentricity

## Statement
For every sufficiently large pair of real parameters R,kappa with min(R,kappa) above an absolute threshold, there exists a finite stock of distinct rational planar points in general position and a finite family of **congruent** ellipses of aspect exactly kappa such that every strong 1/R-net has at least c R log(min(R,kappa)) points, where c>0 is absolute. The ellipses themselves already suffice; the result is not for just a symbolic line-range model. Strict stock incidence and strict heaviness are permitted. In particular kappa >= R admits a sharp worst-case strong bound Theta(R log R), by the universal finite VC-dimension upper for ellipses.

Source for the combinatorial lower is Ilay Hoshen and Wojciech Samotij, *Optimal lower bounds for epsilon-nets for lines in the plane* (Aug 2026), arXiv:2608.11457, https://arxiv.org/abs/2608.11457 and https://arxiv.org/pdf/2608.11457, especially Theorem 1.2 and section 4. This packet transfers their strong line lower to actual constant-axis ellipses with a controlled aspect and all large parameter scales. It DOES NOT claim the analogous weak lower. For the selected line family a cheap ambient first-layer weak net exists explicitly.

## 1. Source stock and size parameters
Fix their constant gamma in (0,1/3) and a sufficiently large prime M. Define r=2 floor(gamma log M), n=r M, V=[n]^2 and N=n^2. Use the source special lines

  L(x,y;h)=(x,y)+t(h,M), t in R,
  1<=x<=n/2, 1<=y<=M, 1<=h<=floor(M/2).

Every such line has exactly the r stock points with integer t=0,...,r-1: gcd(h,M)=1 and the y-coordinate bounds force precisely those t, while x+t h <=n. Distinct lines are distinct within each direction because each has one point in the first height layer. The r-uniform linear hypergraph on V has average degree floor(M/2)/2 and maximum degree <=floor(M/2); hence it is 2-almost-regular. Under the source theorem's assumptions, satisfied for sufficiently large M as in section 4, there exists a subset P of V such that every strong epsilon-net for these line traces on P has size at least alpha N/2, for an absolute constant alpha>0, with epsilon=r/(4N). In particular for the subfamily of special lines with |P∩L|>=epsilon |P|, every strong hitting set in P has this size bound.

Put R0=2/epsilon=8N/r=8r M^2. Every selected heavy trace has strictly more than |P|/R0 points; we keep this factor two throughout.

## 2. Congruent ellipse with linear aspect budget
Each special line has integer direction v=(h,M). For its ellipse take center c=(x,y)+(r-1)v/2, common semimajor a=2n and common semiminor b=1/(4M). Its rational equation is

  ((z-c) dot v)^2/(a^2 ||v||^2) + det(v,z-c)^2/(b^2 ||v||^2) <= 1.

Every designated grid point lies at axial distance at most sqrt(2)n/2<a/2, hence strictly inside. For an unwanted grid point, the integer normal (M,-h) gives line distance at least 1/sqrt(M^2+h^2)>1/(2M)=2b. It is strictly outside. Aspect is exactly a/b=8nM=R0. All ellipses are congruent even when rotated and translated; there is no variation in their semiaxes. Restrict to selected heavy line family. Strong hitting lower alpha N/2=alpha R0 r/16=Omega(R0 log R0) persists with exactly the same stock labels. Any prescribed aspect kappa>=R0 may be attained by replacing b with a/kappa, leaving all strict incidences unchanged.

If desired, perturb the stock by a sufficiently small amount (after fixing kappa) to distinct rational general-position coordinates. This is guaranteed by finitely many strict ellipse inequalities and generic perturbations avoiding finitely many nonzero collinearity polynomials. A uniform displacement radius < b_new/4 suffices: the elliptical norm of an originally included point is at most 1/2, while an excluded point has transverse distance >2b_old>=2b_new. Rational points in the product of these open neighborhoods outside the collinearity zero sets exist. This is a physical preservation result, not a hidden line-position assumption in the final stock.

## 3. All sufficiently large scales
Let S=min(R,kappa). The unbounded base sequence R0(M)=8 M^2(2 floor(gamma log M)) indexed by large primes is monotone, with consecutive ratios bounded by an absolute constant: by Bertrand's postulate consecutive primes have ratio <2, and the floor-log factor is bounded by a factor two for sufficiently large M. Choose the largest base R0<=S. It satisfies c0 S<=R0<=S for an absolute c0>0. Set K=floor(R/R0)>=1. Translate K copies of the stock and its finite selected ellipse family far enough apart that different copies' containing disks of radius a and stocks do not overlap. Use aspect kappa in every copy without changing a. The combined stock size is K|P|, and every selected range has >=2|P|/R0 >=2K|P|/R, so is strictly 1/R-heavy. Every strong hitting set requires at least alpha N/2 per copy because the ranges do not contain any other copy's stock. Consequently size >= K alpha N/2 >= alpha R r/32 = Omega(R log S), as claimed. The stock may be globally rational and in general position by a single sufficiently small perturbation after all copies are placed.

## 4. Sharp contrast: this same selected family has a linear weak piercing set
Take the full ambient first layer {(x,y):1<=x<=n/2,1<=y<=M}. It contains exactly nM/2=N/(2r)=R0/16 points; every selected special-line ellipse strictly contains its first-layer initial grid point, including when that point was not retained in the random P. This is valid for all kappa>=R0 and remains valid after perturbing the stock (the ellipses themselves have not changed). Translated copies give <=R/16 weak points for this selected ellipse family. Thus one cannot infer a weak lower from the new 2026 strong theorem; the previous DHJ weak construction is logically distinct.

## 5. Exact finite control
replay.py verifies the actual rational ellipses, full grid trace, degree identities, a seeded sampled substock, true strict incidence after rational small shifts, and the ambient first-layer weak piercers in three small grid banks. It does not reproduce or pretend to certify the large-prime probabilistic combinatorial lower from the source theorem. The general-position perturbation is proved by strict open inequalities and avoidance of the collinearity zero polynomials, not claimed for the particular random finite perturbations used by the replay.
