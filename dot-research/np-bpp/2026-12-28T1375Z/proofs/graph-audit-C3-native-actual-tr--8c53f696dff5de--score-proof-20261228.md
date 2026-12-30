# True Gaussian width lower bounds: full unpinned affine box and constant-factor projected hypersimplex leverage

2026-12-28. Graph with C3. Complements C3 coherence lower on tight-frame atomic mass (a certificate parameter) by actual Gaussian support-width lower bounds. Distinguish full native affine box, projected weight-only hypersimplex, and target-safe restricted charts. No algorithm lower bound.

## 1. Full unpinned affine box width coherence lower

Original square cubic A, K=ker_R A of real dimension d>0, original uniform affine feasible center, centered full box
  P={h in K : -1/3<=h_i<=2/3}.
This contains zero and the segment +/-u/(3||u||_infty) for every nonzero u in K. Let ell=max diagonal of P_K (positive), R=sqrt(2N/9), w(P)=E sup_{h∈P} G dot h for standard Gaussian G. Set Z=P_K G, so ||Z||² is chi-square_d, EZ norm²=d, E norm⁴=d²+2d. Paley-Zygmund gives
  Pr[||Z||²>=d/2]>=d/[4(d+2)]>=1/12.
For completeness the PZ inequality follows from Cauchy-Schwarz on X indicator{X>=θ EX} and E X≤θ EX+E[X indicator]; applying to nonnegative X=||Z||², θ=1/2. Coordinate Z_i is scalar Gaussian variance (P_K)_ii<=ell. Union bound and elementary Gaussian two-tail estimate yield
  Pr[||Z||_infty > sqrt(2 ell ln(48N))]<=2N exp(-ln(48N))=1/24.
No independence of coordinates needed. Therefore joint event with ||Z||²>=d/2 and max coordinate <=that threshold has probability at least1/24.

For any nonzero Z choose actual feasible h=Z/(3||Z||_infty) (indeed within symmetric subbox [-1/3,1/3]). Its support score is
  G dot h = ||Z||²/(3||Z||_infty)
by orthogonal projection. On joint event >=d/[6 sqrt(2ell ln(48N))]. Support always nonnegative because P contains0. Consequently
  w(P) >= d/[144 sqrt(2ell ln(48N))],
  w(P)/R >= d/[96 sqrt(N ell ln(48N))].
For coherent leverage ell<=C d/N this gives true normalized Gaussian width >=sqrt(d)/(96 sqrt(C ln(48N))). Thus if true width cap w/R=O(sqrt(log N)) under bounded coherence, necessarily d=O(log² N). This constrains the ACTUAL support-width prerequisite of C3 global Gaussian LP method, not just a particular frame upper estimate. No claim low width sufficient for general polynomial exact solving beyond established measured gap theorem.

Contrast prior C3 tight-frame atomic mass lower d/(3sqrt ell) (and same trace lower for any exact rank-one linear synthesis decomposition): normalized >=sqrt(d/(2C)), stronger by a log factor but a different certificate, not automatically true width. Exact-repeat lift invariance scales w and R by sqrt(L), preserves normalized width; may apply base N and ell for sharper lower without increased lift logarithm. In prior cyclic tripartite Latin actual connected proper cubic YES family, base N0=3m², real nullity d=3m-1 and material transitivity gives uniform ell=d/N0. Then w(P)/R grows at least Omega(sqrt(m/log m)), polynomial in base size up to log, and same normalized lower transfers to accepted polynomial-width exact-real-repeat loggirth lift. This genuinely refutes a universal small GLOBAL unpinned width cap even on positive easy actual family. Safe affine pins/restrictions can remove origin/symmetric segments and change leverage/coherence; this lower proof explicitly DOES NOT apply to them in general.

## 2. Projected weight hypersimplex width is equivalent to measured leverage half-sum

Let H={h=y-(1/3)1 : 0<=y<=1,sum y=N/3}, the weight-only centered hypersimplex, N divisible3, and for ANY real subspace S let P_S orthogonal projector, Q=P_S H. Let P_0=I-J/N project onto 1-perpendicular. For standard G set z=P_0 P_S G, a zero-sum score vector. Then
  support_Q(G)=max_{0<=y<=1,sum y=N/3} (P_S G) dot (y-1/3)
              =max_y z dot y
              =sum of largest k=N/3 entries of z.
Indeed subtracting mean score removes exactly constant (sum original z_raw)/3, so this holds even if P_S1 nonzero. Let Zplus=sum positive z_i. Upper bound top-k sum<=Zplus. We also prove universal lower >=Zplus/3. If no positive score, zero-sum forces allzero. Otherwise let p=#strictly positive. If p>=k, average of k largest positive entries at least average of all p positives, so top-k sum>= (k/p) Zplus>=Zplus/3. If p<k, take all positives and k-p largest nonpositive; their negative magnitudes are the k-p smallest among N-p nonnegative magnitudes (zeros included), so their total<=((k-p)/(N-p)) Zplus because total negative magnitude equals Zplus. Thus top-k sum >= ((N-k)/(N-p)) Zplus >= (2/3)Zplus. Tied scores/zeros don't alter value or proof. Both cases establish lower.

Centered score coordinates have variance v_i=(P_0 P_S P_0)_{ii}, since P_S idempotent symmetric. Their mean0 gives E Zplus=(1/sqrt(2pi))sum sqrt(v_i). Therefore
  (1/(3 sqrt(2pi)))sum_i sqrt(v_i) <= w(Q)
       <= (1/sqrt(2pi))sum_i sqrt(v_i).
In particular for S subset 1-perpendicular (e.g. any actual kernel subspace), v_i=(P_S)_ii=p_i and previous top-k Gaussian measured leverage half-sum upper is a constant-factor accurate certificate of the TRUE width of this projected weight-only hypersimplex. For arbitrary approximate S use centered covariance diagonal, computable rationally, to remove irrelevant allones score direction. This improves conservative uncentered projector upper bound in robust approximate sorting variant. No generic subspace acquisition.

For coherent S dimension d and max leverage ell<=C d/N, sum sqrt(p_i)>=sum p_i/sqrt ell=d/sqrt ell. Thus for S subset 1-perpendicular,
  w(Q)/R >= d/(2 sqrt(pi N ell)) >= sqrt(d)/(2 sqrt(pi C)).
Consequently actual global projected hypersimplex width O(sqrt(log N)) forces d=O(log N) under bounded coherence, stronger than full-affine-box bound O(log² N). Distinct sets: full unpinned affine P lies in H and P_K projection H contains P, but their widths need not comparable in other direction. On verified exact-repeat lift S is repeated kernel, leverage half-sum scales sqrt(L), and this width equivalence lower retains same normalized scale. No assumption all kernel subspaces coherent. Dominant-heavy canonical pinned C3 target-containing subspace can have concentrated leverage and small half-sum at growing rank, as earlier example. Balanced exact cube full span has large half-sum and high true projected width despite easy independent local solve.

These are exact geometric limitations of stated measured support-sampling routes, not lower bounds on all exact/near algorithms. They identify why generic highgirth repeat or generic unpinned coherent high-rank structure cannot itself supply global Gaussian width conditions. No NP inclusion.
