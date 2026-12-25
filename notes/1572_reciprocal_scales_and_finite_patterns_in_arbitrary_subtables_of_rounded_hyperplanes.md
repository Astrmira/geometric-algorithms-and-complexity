# 1572　任意删行删列后，保留足够多的真关联就仍有全部固定带图样

2026-12-25 UTC · 手册第 2 问 · [离散斜率换权](1571_changing_the_transverse_weight_in_short_lattice_averages_over_slopes.md#main) · [整表安放](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#main) · [English proof](#english)

<a id="main"></a>
## 1　子表中的定量结论

给定 $s\ge1$。在取整超平面表中任意保留行集 $A$ 和列集 $B$，分别记行为 $(a,b)$、列为 $(x,y)$。设 $E$ 是 $A\times B$ 内满足
$$
                         y=b+\lfloor a\cdot x/M\rfloor
$$
的条目数。任意固定两份有限实参数表 $(\alpha_i,\beta_i)$、$(X_j,Y_j)$ 以及精度 $\eta>0$。

**定理。** 存在 $\sigma,c>0$，使得充分大的 $M$ 上，只要 $E\ge M^{2s+1-\sigma}$，就能在剩余子表中选行列，满足
$$
        \left|y_j-b_i-a_i\cdot x_j/M+1
                  -(Y_j-\alpha_i\cdot X_j-\beta_i)\right|<\eta
                  \qquad\text{对全部 }i,j .
$$
即使再任意禁用至多 $cE$ 个条目，也能选到一次完全避开禁用条目的实现。两份参数表各自没有重复项时，行列可分别选成互异。

这里允许两侧按任意规则单独删选。没有假定删选规则可计算、半代数或具有低秩。指数损失 $\sigma$ 可以依赖整个图样和精度。不能把结论改读成可以先任意删掉绝大部分正条目。

## 2　两个方向怎样配合

把斜率的横向盒取长 $L$，横坐标的盒取长 $N$，使 $LN$ 与 $M$ 同阶。两组局部参数相乘时，混合项就有固定尺度。每个指定行或列用一个小子盒和一个窄的高度区间。先把两个大盒的平均数相乘，积分可收回至少常数倍的 $E$。

关键是把大盒平均数换成所有指定小盒平均数的最小值。把另一侧的大盒展开，先钉住一条实际列。用[横截换权](1571_changing_the_transverse_weight_in_short_lattice_averages_over_slopes.md#main)把许多不同斜率和高度的读数都移回这条列的真关联上。沿这条列，所有互补尺度共用一份非负函数。父子盒平均数的平方根差有熵控制。双侧总费用是
$$
               O\left(E\log(e M^{2s+1}/E)+M^{2s+1-1/8}\right).
$$
主项是 $E\log M$。正是对数里的 $E$ 允许关联密度下降一个小的固定幂。最后独立抽取各行和各列，控制禁用条目的出现概率。

<a id="english"></a>
# Finite patterns in arbitrary subtables of rounded hyperplanes

**Abstract.** Delete arbitrary rows and columns of the table of rounded hyperplanes. If the retained number of incidences is within a sufficiently small power of the total, every prescribed finite real strip configuration occurs to any fixed accuracy. A positive fraction of the retained incidence count may also be forbidden at arbitrary entries. We use reciprocal horizontal scales, change the transverse weights after averaging over the lattice slopes, and charge an entropy difference to actual incidences.

## 1. Statement

Fix $s\ge1$ and a constant $C_0$. Use $[M]_0=\{0,\ldots,M-1\}$. Take arbitrary subsets $A,B$ of $[M]_0^s\times([-C_0M,C_0M]\cap\mathbb Z)$. Write the elements of $A$ as $(a,b)$ and those of $B$ as $(x,c)$. For convenience the usual column height is $y=-c$. Put
$$
       D=b+c+a\cdot x/M,\qquad
       E=\#\{(A,B)\text{ pairs with }0\le D<1\},\qquad T=M^{2s+1}.
$$
The counted pairs have $y=b+\lfloor a\cdot x/M\rfloor$.

**Theorem 1.** Fix nonempty finite lists $(\alpha_i,\lambda_i)$ and $(X_j,\mu_j)$ in $\mathbb R^s\times\mathbb R$, and $\eta>0$. There exist $\sigma,\gamma>0$ such that, for all sufficiently large $M$, the following holds. Suppose $E\ge TM^{-\sigma}$ and $Z\subseteq A\times B$ has $|Z|\le\gamma E$. One can choose $(a_i,b_i)\in A$ and $(x_j,c_j)\in B$ with all pairs outside $Z$ and
$$
      |b_i+c_j+a_i\cdot x_j/M-(\lambda_i+\mu_j+\alpha_i\cdot X_j)|
                                                                     <\eta . \tag{1}
$$
If the lists have no repetitions on either side, both choices can be made injective. All constants can depend on the fixed data. Setting $\lambda_i=1+\beta_i$ and $\mu_j=-Y_j$ gives the strip convention $1-D\approx Y_j-\alpha_i\cdot X_j-\beta_i$.

## 2. An entropy estimate on translated boxes

Write $\langle f\rangle_Q(p)=|Q|^{-1}\sum_{h\in Q\cap\mathbb Z^s} f(p+h)$ for a half-open cube with integer endpoints, using its volume $|Q|$. Suppose $0\le f\le B_0$, supported in $[M]_0^s$, with mass $m=\sum f$. Let $Q_L$ be an integer translate of $[0,2^b L)^s$ and $Q'_L$ one of its dyadic children at fixed depth $p_0$. Here $b$ is a fixed nonnegative integer and $L$ runs over powers of two with all sides integral and $1\le L\le M$. Then
$$
 \sum_L\sum_{p\in\mathbb Z^s}
   \left(\sqrt{\langle f\rangle_{Q_L}(p)}
       -\sqrt{\langle f\rangle_{Q'_L}(p)}\right)^2
       \le C m\log(C M^s/m).                                      \tag{2}
$$
Take the right side to be zero when $m=0$.

To prove this, let $\Phi(t)=t\log t$, with $\Phi(0)=0$. For $w>0$,
$$
           (\sqrt v-\sqrt w)^2\le\Phi(v)-\Phi(w)-\Phi'(w)(v-w)
           \qquad(v\ge0).
$$
Use the parent mean for $w$ and average over the $2^{sp_0}$ child means $v$. The linear term disappears. If $w=0$ all these means vanish. After summing over translations, each child gives the same sum of $\Phi$ as a box of the child side at the origin. Keeping a specified child costs at most the factor $2^{sp_0}$. For dyadic side lengths the entropy differences telescope, with each one-step difference used at most $p_0$ times. All averages have total mass $m$, maximum at most $B_0$, and support size at most $C M^s$. Jensen's inequality bounds the range of their entropy sums by $m\log(C M^s/m)$. This proves (2).

## 3. Two horizontal scales

Take $m_0=\lfloor\log_2 M\rfloor$ and
$$
  L=2^l,\qquad N=2^{m_0-l},\qquad
  L,N\ge M^{1/3},\qquad \tau=LN/M\in(1/2,1].
$$
There are $\asymp\log M$ choices. Pick a fixed large cube $Q$ with integer endpoints and side a power of two, centered at zero. Use it for both sides. At a fixed sufficiently large dyadic depth choose small subcubes $Q_i,P_j$ of $Q$ containing respectively $\alpha_i,X_j/\tau$. The depth is independent of $M$. Take smooth nonnegative probability densities $\psi_i,\phi_j$ supported in sufficiently small intervals about $\lambda_i,\mu_j$. We choose the cubes and supports so that
$$
  |u+v+\tau z\cdot w-(\lambda_i+\mu_j+\alpha_i\cdot X_j)|<\eta       \tag{3}
$$
whenever $z\in Q_i$, $w\in P_j$ and $u,v$ belong to the corresponding supports. The sets $Q_i\times\operatorname{supp}\psi_i$ for distinct row data may be taken disjoint, and likewise for the columns. This follows from the finiteness of the data and $1/2<\tau\le1$.

Use integer centers $p,q\in\mathbb Z^s$ and a real height $t$. Write
$$
         u=b-t+(a-p)\cdot q/M,\qquad v=c+t+p\cdot x/M.
$$
Then $D=u+v+(a-p)\cdot(x-q)/M$. Define
$$
 \begin{aligned}
  R_i&={1\over |LQ_i|}
       \sum_{\substack{(a,b)\in A\\a-p\in LQ_i}}\psi_i(u),\\
  S_j&={1\over |NP_j|}
       \sum_{\substack{(x,c)\in B\\x-q\in NP_j}}\phi_j(v).
 \end{aligned}                                                      \tag{4}
$$
Use subscript $0$ for both large cubes $Q$ and one common smooth compactly supported probability density positive on $[-4,4]$. Let $R_*,S_*$ be the respective minima including subscript zero. Write $\int$ for summation in $p,q$ and integration in $t$.

For each scale,
$$
                          \int R_0 S_0\ge c_0 E.                    \tag{5}
$$
In fact for every counted pair take $|a-p|_\infty\le\delta L$ and $|x-q|_\infty\le\delta N$ for a small fixed $\delta$. Then $|u+v|\le2$. A unit interval of $t$ gives both arguments in $[-4,4]$. There are $\Omega(L^s N^s)$ such pairs of centers, canceling the two volume factors up to constants.

## 4. Returning to a fixed column

We prove for each $i$ that
$$
 \sum_l\int S_0(\sqrt{R_i}-\sqrt{R_0})^2
       \le C\big(E\log(C T/E)+T M^{-1/8}\big).                     \tag{6}
$$
Expand $S_0$ and fix a column $(x,c)\in B$. Sum over $k=x-q\in NQ$ with normalization $|NQ|^{-1}$. Use $v=c+t+p\cdot x/M$ as integration variable with density $\phi_0$. The row argument becomes
$$
                        u=D-v-(a-p)\cdot k/M.                      \tag{7}
$$
Fix a smooth probability density $\chi$ supported in $(0,1)$. In both row averages replace the transverse factor by $\chi(D)$. The resulting means are averages on $LQ_i,LQ$ of the *same* function
$$
                 f_{x,c}(a)=\sum_{b:(a,b)\in A}\chi(b+c+a\cdot x/M).
                                                                    \tag{8}
$$

Here is the cost of the replacement. For fixed $v,k,l$ and either cube write its integer offsets as $h=d+[\ell]_0^s$ in set notation, so that $\ell\asymp L$ and $|d|_\infty=O(L)$. The weight difference at a given offset is
$$
 K(w,D)=\psi_i\big(D-v-(d+\ell w)\cdot k/M\big)-\chi(D),
             \qquad w=(h-d)/\ell,                                  \tag{9}
$$
using the corresponding subscript for the large box. This has integral zero in $D$ and all required bounds are uniform, since $|k|_\infty=O(N)$ and $LN\le M$. The [lattice comparison, Note 1571, (3)](1571_changing_the_transverse_weight_in_short_lattice_averages_over_slopes.md#english) applies with $F=1_A$, center $p$ and integer height $-c$. For large $M$ one has $\ell\le M$. Summing the absolute differences over $p$ and all columns of $B$ costs at most $C T L^{-1/2}$. The bound is independent of the fixed $v$ in the support and $k$, so their normalized averages obey it as well.

For two nonnegative numbers $r,r'$ one has $(\sqrt r-\sqrt{r'})^2\le |r-r'|$. Insert the two new square roots and bound the squared sum of three differences by three times their squared norms. The replacement costs over all scales total $O(T M^{-1/8})$, since $L\ge M^{1/3}$. After the replacement no $v$ or $k$ remains. Apply (2) for each fixed column. The functions (8) are uniformly bounded, and their masses $m_{x,c}$ sum to at most $\|\chi\|_\infty E$, since only actual incidences contribute. Concavity and $|B|=O(M^{s+1})$ give
$$
           \sum_{(x,c)\in B} m_{x,c}\log(C M^s/m_{x,c})
                          \le C' E\log(C'T/E).
$$
Here and below the constants in logarithms can be increased so that the bounding functions are increasing on the relevant ranges. This proves (6).

Interchanging the two sides gives the same bound for $\sum_l\int R_0(\sqrt{S_j}-\sqrt{S_0})^2$. In the new variables the centers are $q,p$ and the real height is $-t-p\cdot q/M$, a change preserving the integration measure. This exchanges $u$ and $v$ exactly.

## 5. Avoiding arbitrary forbidden pairs

Because the minima include the large boxes,
$$
 \sqrt{R_0S_0}\le\sqrt{R_*S_*}
      +\sqrt{S_0}(\sqrt{R_0}-\sqrt{R_*})
      +\sqrt{R_0}(\sqrt{S_0}-\sqrt{S_*}).
$$
Square, sum over scales, and use (5) and (6), bounding each squared difference with a minimum by the sum over the finite list. With fixed constants $c_1,C_1>0$ we obtain
$$
 \sum_l\int R_* S_*\ge c_1 E\log M
           - C_1\big(E\log(C_1 T/E)+T M^{-1/8}\big).                \tag{10}
$$
Choosing $\sigma>0$ sufficiently small, in particular smaller than $1/8$, makes this at least $(c_1/2)E\log M$ when $E\ge TM^{-\sigma}$ and $M$ is sufficiently large.

At a center with $R_*S_*>0$, sample each row and column independently according to its normalized weights in (4). Every resulting tuple satisfies (1) by (3). For a particular forbidden pair and fixed $i,j$, its selection probability times $R_*S_*$ is bounded by
$$
          {C\over L^s N^s}\,
           {\bf1}_{\{a-p\in LQ_i,\ x-q\in NP_j,\ u\in\operatorname{supp}\psi_i\}}.
$$
This integrates to $O(1)$ at each scale. The two offsets restrict the number of centers and $u$ restricts $t$ to bounded length. The integrated weight of samples using any forbidden pair is therefore $O(|Z|\log M)$, including all choices of $i,j$. Take $\gamma$ small compared with the positive lower bound in (10). A sample avoiding $Z$ exists. Disjoint supports give the asserted injectivity. $\square$
