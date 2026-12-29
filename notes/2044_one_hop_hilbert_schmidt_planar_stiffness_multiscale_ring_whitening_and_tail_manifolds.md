# 2044　局部横截方程对的数值秩与可解的方程子集

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [带下限的权重](1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) · [固定横坐标](2042_zero_trickle_one_dimensional_bootstrap_universal_planar_stiffness_and_slope_collapse.md#error) · [两线恢复](2039_cramer_seed_reconstruction_cross_bin_codegree_narrow_cone_whitening_and_gap_grids.md#main) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　每点只须有若干对横截方向

在 $n$ 个标号各放两个实变量。有 $m$ 个线性方程，
$$
                  (Dx)_e=\sum_{i\in e}a_{ie}x_i,\qquad
                  |e|\le k,\quad \|a_{ie}\|\le B,\quad B\ge2(n+m+k).
$$
任意两个不同标号至多同时出现在 $\mu$ 个方程中。假设在每个标号 $i$ 能取 $d\ge1$ 对含它的方程，同一标号所取的 $2d$ 个方程互异，且每对 $e,f$ 满足
$$
                      |\det(a_{ie},a_{if})|\ge B^{-1}.
$$
对 $2\le Q\le B$ 置 $L=1+\lceil\log_Q(2m)\rceil$。则
$$
 \boxed{\quad
   \#\{\text{右奇异值}\le B^{-10L}\}
                       \le 32 k^2\mu Q n/d .\quad}                \tag{1}
$$
计入右核。取 $Q=2$ 得 $O_k(\mu n/d)$ 维。若 $n=O(N),m\le N^{O(1)},d\gtrsim N^{1-\delta}$ 且 $B$ 在 $N$ 的固定幂内，取 $Q=N^\eta$（必要时先增大 $B$），可在 $N^{-O(1+1/\eta)}$ 精度得 $O_k(\mu N^{\delta+\eta})$ 维，隐常数还依赖规模常数。这里没有固定为 $N^{-10}$。

三点面积方程对某点的微分系数，是另两点差向量的直角旋转，正负由次序确定。这给出 (1) 的直接几何应用。需要的是逐点假设。仅在全局有两个以上的方向不能推出它。例如取不交的多组三点，每组共线，一半组水平，另一半组竖直。每点都有沿本组直线的独立核方向。若需要同点高次数，在互相分离的水平和竖直直线上分别放 $N$ 个标号，用各自线上的三元组，局部仍没有横截的一对，甚至可在各线上用奇素数阶三列加法表的互异标号使点对重数为一。

<a id="weights"></a>

## 2　不用下限也能控制最小权重

取 $\kappa=4k^2 Q/d$，在 $y_e\le0$ 上最小化
$$
             \sum_i\ln\det G_i-\kappa\sum_e y_e,\qquad
          G_i=\sum_{e\ni i}e^{y_e}a_{ie}^{\top}a_{ie}.
$$
展开行列式，在每点用指定的 $d$ 对取对数下界的平均，得到
$$
    \ln\det G_i\ge-2\ln B+\frac1d
                       \sum_{\text{所取 } e,f}(y_e+y_f).
$$
因 $y_e\le0$，总目标至少为 $-2n\ln B+(\kappa-k/d)\sum_e|y_e|$，故有极小点。写
$$
      q_{ie}=e^{y_e/2}a_{ie}G_i^{-1/2},\qquad
      \lambda_{ie}=\|q_{ie}\|^2 .
$$
按 [1760](1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) 的一阶条件，
$$
    \sum_{i\in e}\lambda_{ie}\le\kappa\quad
          (y_e<0\text{ 时等号}),\qquad
    \sum_{e\ni i}q_{ie}^{\top}q_{ie}=I_2.                           \tag{2}
$$

记 $A(u)=\{e:y_e\le-u\}$。若 $u>0$，每个 $e\in A(u)$ 指派给一个有 $\lambda_{ie}\ge\kappa/k$ 的 $i$。由 (2)，至少用到 $\kappa|A(u)|/(2k)$ 个不同标号。凡有指派的 $i$，指定的每对方程中必有一个在 $A(u-10\ln B)$ 内。否则该对在 $G_i$ 中的贡献最小特征值至少为 $e^{-u}B^{10}/(2B^4)$，从而被指派的 $e$ 有 $\lambda_{ie}\le2B^{-4}<\kappa/k$，矛盾。这里用了二阶行列式下界与迹上界。因同一点所取的对不交，每个标号至少给出 $d$ 个方程，每方程至多重计 $k$ 次。故
$$
                |A(u-10\ln B)|\ge 2Q |A(u)|.
$$
迭代得 $A(10L\ln B)=\varnothing$，所以 $\lambda_{\min}(G_i)\ge B^{-10L}/(2B^4)$。

<a id="trace"></a>

## 3　非对角块的平方和

以 $q_{ie}$ 为系数的新矩阵记作 $T$，则 $T^\top T=I+C$，其中 $C$ 的对角块为零。将非对角块按共同方程展开并用 Cauchy 不等式，得
$$
        \|C\|_F^2\le\mu\sum_e\left(\sum_{i\in e}\lambda_{ie}\right)^2
                    \le 2\mu n\kappa .
$$
在 (1) 的子空间里换用 $z_i=G_i^{1/2}x_i$。变换可逆，且
$\|Tz\|\le\|Dx\|\le\sqrt2 B^{2-5L}\|z\|\le\|z\|/2$。因而 $C$ 在此空间的二次型至多 $-3/4$ 倍平方范数。由特征值极小极大原理与平方和即得 (1)。$\square$

<a id="square"></a>

## 4　正则方阵及未选方程

对 $m\times p$ 实矩阵 $J$，若第 $r$ 大奇异值至少 $\sigma>0$，可以取 $r$ 行、$r$ 列使相交子阵的逆范数不超过 $A=\sqrt{1+r(m-r)}\sqrt{1+r(p-r)}/\sigma$。确实，对前 $r$ 个右奇异向量组成的 $p\times r$ 阵取最大绝对行列式的 $r$ 行。其余各行在该基下的每个系数模至多一，故所取子阵最小奇异值至少 $1/\sqrt{1+r(p-r)}$。据此限制 $J$ 的列，丢弃其左奇异分量中第 $r$ 个以后的部分给出下界。再对限制后矩阵的左奇异向量作同一行选择。

将此用于实际点 $(w_0,z_0)$ 的二次方程导数，取定选中的方程 $f$ 与变量 $w$。设其残差二范数至多 $\epsilon$，全导数在半径 $R$ 球中范数至多 $H$、Lipschitz 常数至多 $K$。若 $b>0$ 满足
$$
        b\le R/2,\qquad 2AKb\le1/2,\qquad
        A\epsilon\le b/4,
$$
则 $\|z-z_0\|<\min(b,b/(4A(H+1)))$ 时，$w\mapsto w-D_w f(w_0,z_0)^{-1}f(w,z)$ 在半径 $b$ 的闭球中为压缩自映射。所得 $w=G(z)$ 局部唯一且实解析，$\|G(z_0)-w_0\|\le 2A\epsilon$。未选方程仍须另验。任一 Lipschitz 常数为 $H'$ 的读数在 $z_0$ 的额外误差至多 $2H'A\epsilon$，比较深度前要先加上原误差。

若同一首点离一组固定直线的距离依次为 $h_1,\ldots,h_s$，$h_{a+1}\le2^{-E/2}h_a$，最后两线夹角正弦至少 $\gamma$，则它们的交点对前 $s-2$ 条线的距离相对误差至多 $2\gamma^{-1}2^{-E/2}$，由 [2039](2039_cramer_seed_reconstruction_cross_bin_codegree_narrow_cone_whitening_and_gap_grids.md#main) 及距离的 Lipschitz 性即得。若直线也被移动，须用移动后数据的角下界并计入直线移动产生的距离误差。

---

<a id="english"></a>

# Numerical rank from locally transverse equation pairs and a solvable subsystem

Each of $n$ labels carries two real variables. A row of $D$ uses at most $k$ labels, and two distinct labels share at most $\mu$ rows. With the bounds of §1 suppose that at each label one can choose $d$ disjoint pairs of incident rows, each pair of local coefficients having determinant of modulus at least $B^{-1}$. Then (1) holds, including the kernel. In a triangle area equation the coefficient at one vertex is a right angle rotation of the opposite difference up to sign. The assumption is local. Disjoint horizontal and vertical collinear systems have independent tangential motions, even when each system uses a three-slot addition table on its own line to achieve large degrees and pair uniqueness.

Minimize the objective of §2 on $y_e\le0$. Averaging the Cauchy–Binet lower bounds from the $d$ disjoint pairs at each label proves coercivity. At a minimizer the total leverage at a row is at most $\kappa$, with equality for strictly negative $y_e$. At each label the normalized blocks have Gram sum $I_2$. Assign each row of $A(u)$ for $u>0$ to a label having leverage at least $\kappa/k$. At least $\kappa|A(u)|/(2k)$ labels are used. At each such label a chosen pair outside $A(u-10\ln B)$ would give minimum Gram eigenvalue at least $e^{-u}B^{10}/(2B^4)$ by determinant and trace. The assigned leverage would then be at most $2B^{-4}$, impossible. Each used label supplies $d$ distinct rows to the enlarged set, and each row is counted at most $k$ times. Iteration of the resulting expansion by $2Q$ gives the uniform minimum eigenvalue bound in §2.

The normalized Gram matrix has identity diagonal blocks. For each off-diagonal block square the sum over common rows using Cauchy–Schwarz with multiplicity $\mu$. Summation gives the Frobenius estimate of §3. The invertible block change of variables sends the low singular subspace into one on which the normalized matrix has norm at most $1/2$. The off-diagonal part has Rayleigh quotient at most $-3/4$ there. The squared eigenvalue sum proves (1).

For a general Jacobian use maximum absolute minors of orthonormal frames, first on the top right singular space to select columns, then on the left singular space of the restricted matrix to select rows. Each omitted frame row has coefficients bounded by one in the selected basis. The frame identity yields the two factors in $A$ of §4. At the stated radii, the frozen inverse iteration has Lipschitz constant at most $1/2$ and center displacement at most $b/2$. It gives a unique local real analytic solution to the selected equations only. The center correction has norm at most $2A\epsilon$ and moves another reading by at most $2H'A\epsilon$. Unselected equations and any additional line movement still require estimates. For fixed lines the last intersection estimate follows from [2039](2039_cramer_seed_reconstruction_cross_bin_codegree_narrow_cone_whitening_and_gap_grids.md#main) by dividing the displacement bound by each earlier distance.
