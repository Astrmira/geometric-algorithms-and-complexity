# General negative spectral signature law at uniform energy and its projective CROSS application

Status: analytic theorem, root reviewed. It isolates the structural mechanism of the previous sphere terminal theorems and extends it to all compact projective rank-one symmetric spaces (including Cayley plane) with natural chordal metric. Precise terminal scale and final phase; intermediate phases not asserted.

## 1. General kernel hypothesis and conclusion

Let X compact metric, ω a non-atomic full-support probability on X. Let K:X×X→R continuous symmetric kernel with constant row-average A₀=∫K(x,y)dω(y) independent of x. Suppose its centered expansion
       K(x,y)=A₀+Σ_j λ_j f_j(x) f_j(y)
has real nonzero λ_j, continuous real f_j orthonormal in L²(ω), mean-zero, and a continuous bounded weighted feature map Ψ(x)=(sqrt|λ_j| f_j(x))_j into a real Hilbert space, with expansion converging absolutely uniformly (finite expansion allowed). Let H_- be the negative-coordinate subspace of Ψ, nonzero. For μ define E(μ)=∫∫K dμdμ, weighted moment z, and Q(z)=−||z_-||²+||z_+||², so exactly E=A₀+Q. The same conclusions apply to metric VR_p when K=d^p. Write V_h={E<h} original strict, or E≤h closed.

- At strict h=A₀, completed and finite-support V_h are homotopy equivalent to the unit sphere of H_- if H_- finite-dimensional (sphere dim dim H_-−1), and contractible if H_- infinite-dimensional.
- If dim H_- finite, there is positive width Δ for which same sphere is a homotopy type on entire terminal strict A₀−Δ<h≤A₀ and closed A₀−Δ≤h<A₀, for both measure variants. Common direction map z_- normalized is an equivalence, hence scale inclusions in interval and finite→completed comparison are equivalences.
- All h>A₀ are contractible (strict/closed, finite/completed). Closed completed at h=A₀ contractible by mixing with ω.
- If expansion FINITE, closed finite-support at h=A₀ also contractible via finite exact design realizing zero weighted moment.
- If expansion INFINITE and linear span of {1,f_j} dense in C(X), then zero moment forces μ=ω, impossible finite support. At CLOSED h=A₀ finite-support has same homotopy type as strict critical (sphere if negative finite, contractible if infinite). Thus a finite-negative complete spectrum gives genuine finite vs completed closed discrepancy.

Proof: All full technical constructions were given in the prior self-contained non-even sphere terminal packet
 T16155
 and its even-degree companion
 T16120 .
They depend only on the stated hypotheses, not further sphere geometry. We summarize the transfer rigorously:
(i) Orthogonality/mean-zero and full support allow any finite-coordinate unit negative vector v to be realized up to a positive amplitude c by the density (1+cΣ v_j f_j/√|λ_j|)ω (finite sum, choose c small to ensure nonnegative). Its moment is exactly c v with all positive coordinates zero, including all other modes. If negative dimension finite c can be chosen uniform on unit vector sphere. If infinite, use locally finite partition on Hilbert unit sphere over balls about dense finite-coordinate unit vectors to choose continuous locally finite-coordinate approximation v~ with ||v~−v||<1/2, then amplitude c(v)>0 continuous (from polynomial sup norm), same pure negative target aligned >1/2 with original direction. This uses no eigenbasis continuity parameter issue, fixed expansion.
(ii) For μ with Q<0 let a=||z_-||>0, b=||z_+||. Along straight mixture to aligned pure-negative target c v~, energy gap obeys
   -Q_t=(1−t)^2(a²−b²)+2t(1−t)ac<v,v~>+t²c².
At uniform h=A₀ this stays strictly positive (at t>0 if initial Q≤0). For finite negative space v~=v and uniform c, at h=A₀−δ with 0<δ<c², gap over δ≥t min(2√δ(c−√δ), c²−δ)>0, so terminal interval works.
(iii) On compact X continuous bounded Ψ, fixed finite partition-of-unity quadrature operators approximate moments uniformly to any ε. Interpolate consecutive dyadic approximants using positive continuous tolerance to make adaptive error map continuous into finite-support measures. At δ>0 fixed choose error below uniform gap/(2M+1); at δ=0 choose error≤min(ac,c²)/(8(M+1)), also≤c/4 and≤1/2, M=sup||Ψ||. Actual mixture moment deviates from ideal by tε, so |Q_actual−Q_ideal|≤(2M+1)t ε and preserves the threshold. Homotope adaptive output to fixed direction-dependent approximation (both within c/4 ball of same pure-negative target, Q<0); in finite dimension its normalized negative direction map homotopic to identity, giving sphere equivalence. In infinite dimension compose target with contraction of the unit sphere (unilateral shift no eigenvectors, normalize interpolation, then move shifted sphere orthogonally to fixed e₁), giving actual contraction. Closed finite equality a>0 follows from unique zero moment ω; otherwise all procedures still hold. This is exactly the earlier proved argument.
(iv) At higher threshold, mix toward ω (completed) or fixed finite approximation of ω with sufficiently small moment ε so cross energy≤A₀+Mε<h, self≤A₀+ε²<h. At closed h=A₀, ω exact contraction, and in finite expansion choose finite representing design of zero by Carathéodory. This proves general conclusions. For finite negative with exact pure target, completed strong retraction; finite generally homotopy equivalence not claimed strong if approximate. Choosing Δ=c²/4 gives uniform margin closed left endpoint.

This law is a geometric spectral-index phenomenon, distinct from merely finite moment rank. It applies to any centered kernel satisfying the stated harmonic feature conditions (row-average constant, eigenfeatures orthogonal under ω, uniform absolute expansion), regardless of sphere/projective structure. For arbitrary continuous kernel without bounded signed feature expansion no claim.

## 2. Projective CROSS chordal metric application, exact Jacobi coefficients

Let P=FP^n, F=R,C,H, n≥1, or P=OP² (n=2,d=8), with d=dim_R F. Use chordal projector metric d_ch(p,q)=sqrt(1−<p,q>) where <p,q> is Jordan real trace pairing of trace-one idempotents (standard in Cohn–Kumar–Minton Geometry & Topology 20 (2016), arXiv:1308.3188 §2.1, explicitly includes Albert). Let p exponent denote p_* here, α=p_*/2. The kernel K=(1−t)^α with t=<p,q>∈[0,1].

Primary exact projective spherical data: Pierre-Loïc Méliot, Asymptotic representation theory and the spectrum of a random geometric graph on a compact Lie group, Electron. J. Prob. 24 (2019), arXiv:1802.10071, PDF pp.24–25. Printed p24 table gives t uniform Beta(a,b) with a=d/2, b=nd/2 (OP² a=4,b=8), directly tied to projective angular distance arccos sqrt t. Proposition3.8 (printed p25) gives the complete spherical irreducibles indexed by l≥0, Jacobi zonal functions in t with normalized value1 at t=1 and multiplicities in its table. Use these data, no approximation of Albert by associative coordinates. Let β=a−1, γ=b−1. Zonal functions P_l^(γ,β)(2t−1) / P_l^(γ,β)(1). Normalize invariant probability ω and orthonormal real eigenspace bases; real dimension equal to corresponding complex multiplicity since operator and harmonic spaces defined by real kernels.

Uniform energy
           A₀= B(a,b+α)/B(a,b)
              = Γ(b+α) Γ(a+b) / [Γ(b) Γ(a+b+α)] .
Exact eigenvalue ratio from normalized Jacobi Rodrigues:
           λ_l/A₀ = (-α)_l (a)_l / [(b)_l (α+a+b)_l].       (1)
Proof: on [0,1] weight t^β(1−t)^γ, Rodrigues
 P_l^(γ,β)(2t−1) t^β(1−t)^γ
 =(-1)^l/l! d^l[t^(β+l)(1−t)^(γ+l)]/dt^l.
Integrate by parts l times against (1−t)^α. Boundary terms vanish: at t=1 products with j derivatives kernel exponent α−j and l−1−j derivatives weight exponent γ+1+j have total α+γ+1>0 (γ≥−1/2 here), at t=0 kernel smooth, weight exponent≥β+1>0. Final beta integral finite with exponents β+l and γ+α. Derivative (−1)^l α falling factorial, and normalization P_l(1)=Γ(γ+l+1)/(Γ(γ+1) l!) yields exact ratio (1) by beta gamma simplification. Normalization constants positive.

For integer α=s, λ_l=0 for l>s, sign λ_l=(−1)^l for l≤s. Noninteger α floor m, signs alternating until l≤m+1 then constant (−1)^(m+1), every eigenvalue nonzero. Gamma ratio asymptotic gives |λ_l|=O(l^(−2α−2b))=O(l^(−p_*−nd)). Indeed factors (-α)_l/(α+a+b)_l give exponent −2α−a−b, and (a)_l/(b)_l gives a−b. Primary Proposition3.8 multiplicities grow O(l^(nd−1)), including OP² degree15. Thus Σ_l |λ_l| dim H_l finite. Addition formula as before gives uniform feature norm constant and absolute uniform kernel expansion; full continuous functions spanned densely by spherical eigenspaces (standard compact homogeneous harmonic decomposition; also polynomial projector restrictions separate points, zonal Jacobi decomposition), needed for unique uniform when α noninteger. More explicitly Peter–Weyl decomposition of L²(G/K), with continuous spherical irreducibles dense uniformly by Peter–Weyl on compact G and averaging over K. Hence all hypotheses of §1 hold, no finite approximation assumption.

Therefore for EVERY compact projective space above, for every p_*>0 (in particular p_*≥1 metric definitions):
- If α integer s or floor α odd m, finite negative spectral dimension N_−=Σ_(l odd≤L) dim H_l, with L largest odd≤s for integer or L=m for noninteger odd floor. Terminal projective VR chordal homotopy sphere S^(N_−−1) in an explicit positive-width interval below uniform A₀, exact strict at A₀. Completed closed at A₀ contracts; finite closed contracts only when α integer and finite design, otherwise retains sphere.
- If α noninteger even floor, infinitely many negative modes: strict at uniform contractible for both, closed equality contractible for both, no positive-width lower interval claim.
- All scales strictly above uniform contractible.
These are genuine metric spheres of harmonic index dimensions, not abstract Čech spheres. Same finite/completed comparison and exact natural critical scope as general theorem.

For exact dimensions use Méliot Proposition3.8 table (n=projective dimension, l≥1):
 RP^n: d_l=(4l+n−1)/(2l+n−1) * binom(2l+n−1,n−1).
 CP^n: d_l=(2l+n)/n * binom(l+n−1,n−1)^2.
 HP^n: d_l=(2l+2n+1)/[(2n+1)(l+1)] * binom(l+2n,2n) * binom(l+2n−1,2n−1).
 OP²: d_l=(2l+11)/385 * binom(l+7,4) * binom(l+10,10).
These also give multiplicity growth exponent nd−1 used above. For l=1, first harmonics are traceless Hermitian projector coordinate functions, dim J−1; therefore p_*=2 (α=1) terminal sphere S^(dim J−2) exactly matches preceding all-rank p2 projective Thom theorem. For p_*=4 (α=2) again only l=1 negative terminal of same sphere, but lower projective scales not characterized by this theorem. For p_*=6 (α=3) negative l=1,3, strictly larger terminal sphere. Cayley l1=26; d3=(17/385) binom(10,4) binom(13,10)= (17/385)·210·286=2652, so N_−=2678 and terminal metric VR sphere S^2677 at p_*=6 (verify arithmetic: 210·286=60060, /385=156, *17=2652). Uniform p*=6 α3 on OP² beta(a=4,b=8): A₀=(8·9·10)/(12·13·14)=720/2184=30/91. Thus a specific exceptional homogeneous example exhibits extremely high but explicit terminal sphere; small-scale original manifold homotopy from reach theorem still OP². This is a genuine finite harmonic signature calculation, not smooth p∞ first threshold result (which was top degree68 and non-wedge).

External broad scope: Adams–Mémoli–Moy–Wang 2024 §9 Q6 includes projective spaces among other manifolds. This gives exact terminal p-dependent projective VR phase under chordal metric, including every classical and exceptional projective plane, not entire p-filtration except p2 special already done. For intrinsic angle metric, kernel would be arccos(sqrt(t))^p rather than (1−t)^α; this sign formula does not substitute, though the abstract signature theorem might apply with a separately verified expansion. No intrinsic p-Cech assertion from this theorem. No claim of first research priority without exhaustive literature audit.