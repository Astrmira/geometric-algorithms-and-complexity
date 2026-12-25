# 1560　两项中继续展开哪一项，由一个正定矩阵决定

2026-12-25 UTC · 手册第 2 问的计数路线 · [三线性分块](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md#english) · [English proof](#english)

<a id="main"></a>
## 1　从三阶矩到二次方程

想用二次方程降低[复射影实现数](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english)时，在线性化之后会出现一个三阶张量。用它把一个向量改写为两个向量的乘积，再选一项继续。每次用最坏算子范数，代价可能高得无法迭代。下面给出一个只需要解一次的选取问题。

设 $D:U\to (U\oplus G)^{\otimes 2}$ 的两个输出位置可交换，$\dim G=O(1)$，$H=\|D\|_{\rm HS}^2$。在下文的加权三阶矩假设下，存在正定 $W\ge I$，$\operatorname{tr} W\le 2\dim U$。把两个都在 $G$ 中的项单列，其余项都可改写成第一项在 $U$ 的有序张量，保留对称化。若 $L$ 是这样改写后的线性映射，就有
$$
             L^*(W\otimes I)L\preceq C(1+H^{1/3})W .
$$
因此以后总展开第一项，平方费用的增长只需按 $1+H^{1/3}$ 计。下面给出证明，以及三阶矩假设的一个常用充分条件。

<a id="english"></a>
# Choosing the next tensor slot by a positive matrix

**Abstract.** A symmetric bilinear expression can be written as an ordered one in many ways. We choose the order by solving a monotone matrix equation. A weighted third moment estimate controls the cost of iterating the resulting map by the cube root of its original squared Hilbert--Schmidt norm. We allow a bounded number of exceptional directions.

## 1. The weighted estimate

All spaces are finite-dimensional real Hilbert spaces. Put $V=U\oplus G$, $\dim G\le k$ and let
$$
                 D:U\longrightarrow V\otimes V
$$
have symmetric outputs. Identify $D$ with its coefficient tensor in $U\otimes V\otimes V$. Suppose that for positive semidefinite $A$ on $U$ and $B,C$ on $V$,
$$
 \langle D,(A\otimes B\otimes C)D\rangle
                  \le K\|A\|_{\rm HS}\|B\|_{\rm HS}\|C\|_{\rm HS}.       \tag{1}
$$
The constants below may depend on $K,k$.

One source of (1) is a sum of a bounded number of terms of the form
$$
                 D(a,b,c)=\int (J_1 a)(J_2 b)(J_3 c)\,d\mu ,
$$
where the three linear maps take values in $L^3(\mu)$ with bounded norms. Indeed in an eigenbasis for $A$ put $f_i=J_1e_i$ and write
$$
                 L_A(x,y)=\sum_i a_i f_i(x)f_i(y)
$$
with the eigenvalues $a_i$. Integrating in $y$ first and using the triangle inequality in $L^{3/2}$ gives
$$
       \|L_A\|_{L^3(\mu^2)}
                \le\|J_1\|\left\|\Big(\sum_i a_i^2 f_i^2\Big)^{1/2}
                                          \right\|_3
                \le\|J_1\|^2\|A\|_{\rm HS}.
$$
For a single term the left side of (1) is the integral of the product of three such kernels. Apply Hölder, then take square roots before adding terms. This extends the [rectangular estimate](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md#english) from projections to arbitrary positive weights. Conversely, rank-one projections in (1) bound the trilinear norm of $D$ by $\sqrt K$.

## 2. A single ordering for all depths

Let $\mathcal S$ average the two orders of a tensor in $V\otimes V$, and write $D_{GG}$ for the projection of the output of $D$ onto $G\otimes G$. Set $H=\|D\|_{\rm HS}^2$.

**Theorem.** There are a positive definite matrix $W$ on $U$ and a linear map $L:U\to U\otimes V$ satisfying
$$
 \begin{gathered}
          W\succeq I,\quad \operatorname{tr} W\le 2\dim U,\qquad
          \mathcal S L=D-D_{GG},\\
          L^*(W\otimes I)L\preceq C_0(1+H^{1/3})W,\qquad
          \|L\|_{\rm HS}^2\le4H .                                 \tag{2}
 \end{gathered}
$$
Here $C_0$ depends only on $K,k$. Also $\|D_{GG}\|_{\rm HS}^2\le Kk^2$, by fixing an orthonormal basis pair in $G$ and using the trilinear norm.

*Proof.* We may assume $d=\dim U>0$. For $W\succeq I$ put
$$
         P(W)=(W^{-1}\otimes I+I\otimes W^{-1})^{-1}
                              \quad\text{on }U\otimes U .
$$
Write $D_{UU},D_{UG}$ for the indicated ordered blocks. Define a positive matrix on $U$ by
$$
     Q(W)=2D_{UU}^*P(W)D_{UU}
                         +4D_{UG}^*(W\otimes I_G)D_{UG}.             \tag{3}
$$
This map is continuous and order preserving, by the two order reversals for the inverse.

We claim
$$
       \operatorname{tr} W^{1/2}Q(W)
              \le C_1(1+H^{1/3})\operatorname{tr} W^{3/2}.          \tag{4}
$$
Work in an eigenbasis of $W$, with eigenvalues $w_i$. The first term before its factor two is at most
$$
 \begin{aligned}
   \sum_{ijk}|D_{ijk}|^2 w_i^{1/2}\sqrt{w_j w_k}
       &\le H^{1/3}
            \left(\sum_{ijk}|D_{ijk}|^2
                        (w_iw_jw_k)^{3/4}\right)^{2/3}\\
       &\le H^{1/3} K^{2/3}\operatorname{tr} W^{3/2}.
 \end{aligned}
$$
The indices here are in $U$. We used the bound $w_jw_k/(w_j+w_k)\le\sqrt{w_jw_k}$, Hölder, and (1) with three copies of $W^{3/4}$, extended by zero as needed. For the second term fix the exceptional output index. The matrix of the other two indices has norm at most $\sqrt K$. Its squared entries thus have row and column sums at most $K$. Apply $w_i^{1/2}w_j\le w_i^{3/2}/3+2w_j^{3/2}/3$ and sum over at most $k$ indices. This proves (4).

Let $\Lambda=2(C_1+1)(1+H^{1/3})$ and iterate
$$
             W_0=I,\qquad W_{j+1}=I+\Lambda^{-1}Q(W_j).
$$
The sequence is increasing. In the equation for $W_{j+1}$ multiply by its own square root and take traces. Monotonicity followed by (4) shows
$$
       \operatorname{tr}W_{j+1}^{3/2}
                     \le 2\operatorname{tr}W_{j+1}^{1/2}.
$$
By Hölder the left side is at most $2^{3/2}d$. In particular $\operatorname{tr}W_{j+1}\le2d$. The sequence converges to a solution $W$.

In its eigenbasis, on $U\otimes U$ set
$$
                 (Lx)_{ij}=\frac{2w_j}{w_i+w_j}(Dx)_{ij}.
$$
On $U\otimes G$ use $2D_{UG}$. The average over the two orders has the required value. The factors do not exceed two. Adding the costs in the two orders, including diagonal entries, gives $L^*(W\otimes I)L=Q(W)$. Thus (2) follows from $Q(W)=\Lambda(W-I)$. $\square$

## 3. Repeated use

Set $L_1=I_U$ and $L_{a+1}=(L\otimes I^{\otimes(a-1)})L_a$. At every step the first output belongs to $U$. Tensor (2) by the identity on the remaining factors and iterate to obtain
$$
                 \|L_a\|_{\rm HS}^2
                      \le 2d\,[C_0(1+H^{1/3})]^{a-1}.
$$
The exceptional block in (2) must be counted separately when it occurs. In particular, no bound on a fully branching iteration that expands both outputs at every step is implicit here.
