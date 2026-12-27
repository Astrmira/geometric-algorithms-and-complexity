# 1785　内积窄层上同时保留多个指定前缀的平移

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [四个窄条件](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [分块投影](1786_upper_triangular_projections_for_all_prefixes_of_the_translation_table.md#main) · [English proof](#english)

<a id="main"></a>

沿用 1766、1770 的 $\rho,\alpha,z,f_0,w_0,u,y$ 和
$$
 \Sigma=(1-\rho)I_3+\rho\mathbf1\mathbf1^\top,\qquad
 K=n\sqrt{2\pi e},\quad L=Kw_0^{1/4}.
$$
选取任意整数切点
$$
 0=h_0<h_1<\cdots<h_b=n,\qquad
 h_1/\ln n\to\infty,\qquad h_{i+1}\ge 1.4h_i\quad(i\ge1).
$$
下文的区间指两个不同切点之间的坐标段，左开右闭。对每个正切点 $h$ 指定向量 $a_h$ 和正数 $v_h$。末点取 $a_n=\alpha\mathbf1,\ v_n=z$。其它切点取
$$
       a_h\ \text{为}\ (0.356,0.123,0.002)^\top\ \text{的任一排列},
                 \qquad v_h=3/8.
$$
令
$$
 \mu_h=\Sigma a_h,\qquad u_h=v_h+a_h^\top\mu_h,\qquad
              y_{hj}=1+u_h-2\mu_{hj}\quad(1\le j\le3).
$$
故 $u_n=u,\ y_{nj}=y$。以下 $o(1)$ 对所有所用区间、切点及排列一致。

## 1　原记录和位移

**引理 1。** 可取至少
$$
               c n^{-2}(K^3\sqrt{\det\Sigma})^n                     \tag{1}
$$
个整数矩阵 $X=[B,C,Z]$，记 $F=B+C+Z$。有
$$
 \|X_j/n\|^2=n+O(1),\quad \|F/n\|^2=n f_0+O(1),\qquad
 X^\top X/n^2=n\Sigma+O(\sqrt n).
$$
每个长 $d$ 的区间 $I$ 满足 $X_I^\top X_I/n^2=d(\Sigma+o(1))$。

对每个记录及每个正切点 $h$，可以分别给出整数平移 $U$，仅在前 $h$ 个坐标允许非零。取 $R=(U-Xa_h)/n$ 在该前缀上的限制。所有包含于前缀的区间都有
$$
           \|R_I\|^2=d(v_h+o(1)),\qquad X_I^\top R_I/n=o(d).
$$
平移数及末点的额外精度满足
$$
 \begin{array}{ll}
 h<n:&\#U\ge (K\sqrt{v_h})^h\exp(-o(h)),\\
 h=n:&\#U\ge c n^{-2}(K\sqrt z)^n,\quad
 \|U/n\|^2=nu+O(1),\quad X_j^\top U/n^2=n\mu_{nj}+O(1).
 \end{array}                                                       \tag{2}
$$

**证明。** 在 1770 式 (4) 的连续区域中，先用独立高斯行（协方差 $\Sigma$）。每个区间的六个内积除以长度后偏离目标超过 $\eta=(\ln n/h_1)^{1/4}$ 的概率合计为 $n^{-\omega(1)}$。的确每段长度至少为 $h_1$ 的固定正倍数，各模方用卡方分布的指数矩，交叉项用两列之和与差。总和至多 $O(b^2)\exp(-c\eta^2 h_1)$。原区域概率至少为常数乘 $n^{-2}$，故仍有 1770 第 1 节的体积下界。按该节放大 $n$ 倍并舍入即得 (1)。

固定这样的 $X$。先在前 $h$ 项上取均值为零、协方差 $v_h I_h$ 的高斯余量。各段模方及三项内积的坏事件仍合计为 $n^{-\omega(1)}$，内积用一维正态尾界及 $\|X_{I,j}/n\|^2=O(d)$。若 $h=n$，再限于 1770 第 3 节的窄区域。其在三列张成空间中的中心范数有界，三个宽度均为常数乘 $n^{-1/2}$，正交余量模方在 $[nz,nz+1]$，概率至少为常数乘 $n^{-2}$。上述删去量仍可略。高斯密度的倒数在所取区域至少为 $(2\pi e v_h)^{h/2}\exp(-o(h))$，在末点可把指数误差换为常数因子。加回均值后放大 $n$ 倍并舍入，各内积只变 $O(1)$。这给出 (2)。所有整数坐标绝对值均为 $O(n^{3/2})$。$\square$

## 2　固定一部分坐标后的计数

**引理 2。** 以下计数都在引理 1 的范围内。

1. 固定某长 $d$ 的区间内的 $F$，该段的三列选择至多 $L^{2d}\exp(o(d))$。若为整段 $n$，则至多 $C n^{-3/2}L^{2n}$。
2. 再固定一条记录。与它在此段同 $F$ 且三列差矩阵秩为一的该段选择至多 $L^d e^{-0.04d}$。
3. 固定记录、切点 $h$ 和平移在前 $h$ 项中除某段之外的值，段内至多 $(K\sqrt{v_h})^d\exp(o(d))$ 种。

**证明。** 整段的第一条是 [1770 第 2 节](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main)。一般区间在减去 $F/3$ 后，头两列除以 $n$ 的内积矩阵是
$$
      d(A+o(1)),\qquad
      A=(1-\rho)\begin{pmatrix}2/3&-1/3\\-1/3&2/3\end{pmatrix},
                        \qquad \det A=w_0 .
$$
给整数点加单位立方体，缩小 $n$ 倍后比较行协方差为 $A$ 的高斯密度，得上界 $(K^2\sqrt{w_0})^d\exp(o(d))$。

秩一时写 $X'_I-X_I=v j^\top$，其中 $j\in\mathbb Z^3$ 是本原向量，分量和为零，$v$ 为整数向量。取任一非零行除以最大公因数，故 $j$ 至多有 $n^{O(1)}$ 种。又
$$
 \left\|\frac{X_I j}{n\|j\|^2}+\frac vn\right\|^2
     =\left\|\frac{X'_I j}{n\|j\|^2}\right\|^2
        \le d((1-\rho)/2+o(1)).
$$
球体积上界与 $L^d$ 的比至多 $(3^{1/4}/\sqrt2)^d\exp(o(d))$。因 $d/\ln n\to\infty$，连同方向数仍至多 $e^{-0.04d}$。第三条直接对平移余量用球体积。$\square$

---

<a id="english"></a>

# Gram shells with translations supported on prescribed prefixes

Use $\rho,\alpha,z,f_0,w_0,u,y$ from [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#english) and $\Sigma=(1-\rho)I_3+\rho\mathbf1\mathbf1^\top,\ K=n\sqrt{2\pi e},\ L=Kw_0^{1/4}$. Let $0=h_0<h_1<\cdots<h_b=n$, with $h_1/\ln n\to\infty$ and $h_{i+1}\ge1.4h_i$ for $i\ge1$. Intervals are nonempty coordinate segments between cuts. At $h=n$ set $a_n=\alpha\mathbf1,\ v_n=z$. At each other positive cut let $a_h$ be any permutation of $(0.356,0.123,0.002)^\top$ and $v_h=3/8$. Put
$$
 \mu_h=\Sigma a_h,\qquad u_h=v_h+a_h^\top\mu_h,\qquad y_{hj}=1+u_h-2\mu_{hj}.
$$

**Lemma 1.** At least $c n^{-2}(K^3\sqrt{\det\Sigma})^n$ integer matrices $X=[B,C,Z]$ with $F=B+C+Z$ satisfy
$$
 \|X_j/n\|^2=n+O(1),\quad\|F/n\|^2=n f_0+O(1),\quad
 X^\top X/n^2=n\Sigma+O(\sqrt n),
$$
and $X_I^\top X_I/n^2=d(\Sigma+o(1))$ on every interval of length $d$. For each such matrix and each positive cut there are translations $U$ supported on the first $h$ coordinates. For $R=(U-Xa_h)/n$ restricted to this prefix, every interval in it satisfies $\|R_I\|^2=d(v_h+o(1)),\ X_I^\top R_I/n=o(d)$. For $h<n$ there are at least $(K\sqrt{v_h})^h\exp(-o(h))$ choices. For $h=n$ there are at least $c n^{-2}(K\sqrt z)^n$ with $\|U/n\|^2=nu+O(1),\ X_j^\top U/n^2=n\mu_{nj}+O(1)$. Errors are uniform.

**Proof.** In the continuous region of [1770, (4)](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#english) use independent Gaussian rows with covariance $\Sigma$. The interval conditions with tolerance $\eta=(\ln n/h_1)^{1/4}$ fail with total probability $O(b^2)\exp(-c\eta^2 h_1)=n^{-\omega(1)}$ by chi-square exponential moments, using sums and differences for off-diagonal entries. Each length is at least a constant times $h_1$. The original region has probability $\gtrsim n^{-2}$. The volume and rounding argument of 1770 therefore gives the first assertion.

For fixed $X$, take a centered Gaussian residual with covariance $v_h I_h$. The interval conditions again fail with probability $n^{-\omega(1)}$, using the normal tail for each inner product. At the final cut intersect with the thin region of 1770, Section 3. Its center in the three-dimensional span is bounded, with widths of order $n^{-1/2}$ and squared orthogonal norm in $[nz,nz+1]$. Its probability is $\gtrsim n^{-2}$. The reciprocal density is at least $(2\pi e v_h)^{h/2}\exp(-o(h))$, with constant-factor precision at the final cut. Restore the mean and scale by $n$ before rounding. The changes to all normalized inner products are $O(1)$. Integer coordinates are $O(n^{3/2})$. $\square$

**Lemma 2.** For fixed $F$ on an interval of length $d$, the number of triples there is at most $L^{2d}\exp(o(d))$, or $C n^{-3/2}L^{2n}$ on the full interval. Relative to a fixed record, rank-one differences with the same sum on that interval give at most $L^d e^{-0.04d}$ choices. For a fixed record and cut, fixing all translation coordinates outside an interval of the prefix leaves at most $(K\sqrt{v_h})^d\exp(o(d))$ choices.

**Proof.** Use 1770, Section 2 for the full first bound. In any interval subtract $F/3$ and divide by $n$. The Gram matrix of the first two columns is $d(A+o(1))$ with $A=(1-\rho)\left(\begin{smallmatrix}2/3&-1/3\\-1/3&2/3\end{smallmatrix}\right)$ and $\det A=w_0$. Unit cubes and Gaussian density with row covariance $A$ give $(K^2\sqrt{w_0})^d\exp(o(d))$.

Write a rank-one difference as $v j^\top$, with $j$ primitive of coordinate sum zero, and $v$ integral. Taking a nonzero row and dividing by its gcd gives $n^{O(1)}$ possible directions. Since $\|j\|^2\ge2$,
$$
 \left\|X_I j/(n\|j\|^2)+v/n\right\|^2\le d((1-\rho)/2+o(1)).
$$
The ball count divided by $L^d$ is at most $(3^{1/4}/\sqrt2)^d\exp(o(d))$. This absorbs the direction count because $d/\ln n\to\infty$. The translation estimate follows by the same ball bound on the residual. $\square$
