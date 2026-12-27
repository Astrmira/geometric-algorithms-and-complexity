# 1795　两对交叉读数给出的临界权界和变列修正项

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [固定权](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [已知位置](1752_sequential_translation_tables_with_one_position_known_at_each_step.md#main) · [六对](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md#main) · [三组联合读数](1796_the_exact_ambiguity_exponent_for_three_joint_projections.md#main) · [核验](../experiments/handbook_20261223/two_cross_pairs_and_three_joint_projections.py) · [English proof](#english)

<a id="main"></a>

在任意交换群中取有限支撑的联合律。记
$$
 \mathcal X=(A,X_1,X_2,X_3),\quad D=A-V,\quad Y_i=X_i-V,
 \quad F=\sum_i X_i-A,\quad J=H(\mathcal X,V),
$$
$$
 C_r=(1-2r)H(A)+2rH(D)+r\sum H(X_i)+(1-r)\sum H(Y_i).
$$
若任一 $Y_k$ 固定，则
$$
 \boxed{\displaystyle
     3C_{1/3}\ \ge\ 2J+H(F,V).}                                    \tag{1}
$$
特别地，对有限的允许行 $(\mathcal X,V)$，设 $K_E$ 为读数 $E$ 的值数，$n_{fv}$ 为给定 $(F,V)=(f,v)$ 的行数。当 $Y_k$ 固定时
$$
 \boxed{\displaystyle
       \sum_{f,v} n_{fv}^{2/3}
       \le \left(K_A K_D^2\prod_{i=1}^3 K_{X_i}K_{Y_i}^2\right)^{1/3}.}       \tag{2}
$$
这里先区分平移，再计同一平移下的全部拆法。指数 $2/3$ 最大。取 $A,V,X_i,X_j$ 独立遍历 $[1,N]$，其中 $\{i,j,k\}=\{1,2,3\}$，$X_k=V$。对中段 $\gtrsim N^2$ 个 $(f,v)$ 各有 $\gtrsim N^2$ 行，右侧为 $O(N^{10/3})$。

## 1　保留允许三列都变化时的差额

写
$$
 Y=(Y_1,Y_2,Y_3),\quad T=(V,Y),\quad W=V+\sum_iY_i,\quad
 L=W-A=\sum_iY_i-D,\qquad Z_k=W-Y_k=X_i+Y_j=X_j+Y_i.
$$
对一个列表 $B$ 记 $\mathrm{TC}(B)=\sum_{b\in B}H(b)-H(B)$，各位置分别计。令
$$
 \begin{aligned}
 e_k={}&I(X_i;Y_j)+I(X_j;Y_i)+I(X_i,Y_j;X_j,Y_i\mid Z_k),\\
 E_0={}&I(W;A)+I(T;D)+\mathrm{TC}(D,Y_1,Y_2,Y_3)
                         +I(A;D,Y\mid L)+I(V;L).
 \end{aligned}
$$
三种 $k$ 分别都有精确恒等式
$$
 \begin{aligned}
 3C_{1/3}-2J-H(F,V)={}& E_0+e_k+I(Y_k;Y_i,Y_j\mid V)+I(Y_k;Z_k)\\
                   &+I(Y_k;X_k)-I(Y_k;W).                          \tag{3}
 \end{aligned}
$$

**证明。** 两个交叉对有共同读数 $Z_k$，合起来恢复 $(V,Y_i,Y_j)$。因此
$$
 H(X_i)+H(Y_j)+H(X_j)+H(Y_i)=H(Z_k)+H(V,Y_i,Y_j)+e_k .
$$
再加 $H(Y_k)+H(X_k)$。将 $H(Z_k,Y_k)$ 写作 $H(W)+H(Y_k\mid W)$，并用
$$
 \begin{aligned}
 H(V,Y_i,Y_j)+H(X_k)&=H(T)+I(X_k;V,Y_i,Y_j),\\
 I(X_k;V,Y_i,Y_j)&=H(V)-H(Y_k\mid X_k)+I(Y_k;Y_i,Y_j\mid V).
 \end{aligned}
$$
由此得到六个正号边缘之和。还需加 $H(A)+2H(D)+\sum H(Y_i)$。将 $H(W)$ 和 $H(A)$ 配对，$H(T)$ 和 $H(D)$ 配对，剩下四项提出总相关。因为 $(W,A)$ 与 $(D,Y)$ 都给出 $L$，合起来恢复整行，
$$
 H(W,A)+H(D,Y)=H(L)+J+I(A;D,Y\mid L).
$$
最后用 $F=L+2V$，有 $H(V,L)=H(F,V)$。这就得到 (3)，没有除以二的步骤。$Y_k$ 固定时最后负项为零，证得 (1)。按 $n_{fv}^{2/3}$ 的比例选 $(f,v)$，条件下均匀抽行即得 (2)。$\square$

## 2　临界权重所要求的相关性

对任意三列，若有一个 $k$ 满足
$$
                   I(Y_k;W)\le I(Y_k;X_k)+I(Y_k;Z_k),                \tag{4}
$$
则 (1) 同样成立。(4) 也可写作 $H(W)-H(Z_k)\le I(Y_k;X_k)$。写 $h=H(V\mid\mathcal X),\ d=H(\mathcal X\mid F)$。取 $1/3\le r\le1/2$，用权 $3(1-2r)$ 取 (1)，余下取 [1789 式 (6)](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md#main)，得
$$
 \begin{aligned}
 C_r\ge{}&H(F)+h+\tfrac23d\\
          &+(1-2r)I(V;\mathcal X\mid F)
                       +(2r-\tfrac23)I(D;\mathcal X\mid F).         \tag{5}
 \end{aligned}
$$
这里用了 $H(F,V)=H(F)+h+I(V;\mathcal X\mid F)$。另在 $D$ 固定时，1789 式 (4) 直接给出 $C_r\ge H(F)+(1-2r/3)d$。

于是对 $r=1-\beta_G/3$，即 1743 中 $x=\beta_G,\ y=2$ 的费用，任何 $h=0,\ H(F)>C_r$ 的补充律必须让四个移后位置都变化，且三种 $k$ 都严格违反 (4)。更精确的必要差额可直接从 (3) 读出。这仅限制此组权及单平移补充律。它没有给一般四列表证明 $\beta_G$ 次矩界。

---

<a id="english"></a>

# Two cross pairs at the endpoint and a correction for a variable translated slot

Let $(\mathcal X,V)$ be finitely supported in an abelian group, with $\mathcal X=(A,X_1,X_2,X_3)$. Write
$$
 D=A-V,\quad Y_i=X_i-V,\quad F=\sum_i X_i-A,\quad J=H(\mathcal X,V),
 \qquad C_r=(1-2r)H(A)+2rH(D)+r\sum H(X_i)+(1-r)\sum H(Y_i).
$$
If any $Y_k$ is fixed, then
$$
                   3C_{1/3}\ge 2J+H(F,V).
$$
Consequently, for a finite set of allowed rows with $Y_k$ fixed, writing $K_E$ for the number of values of $E$ and $n_{fv}$ for the number of rows at $(F,V)=(f,v)$, we have
$$
          \sum_{f,v} n_{fv}^{2/3}
           \le \left(K_A K_D^2\prod_{i=1}^3 K_{X_i}K_{Y_i}^2\right)^{1/3}.
$$
Take probabilities proportional to $n_{fv}^{2/3}$ and sample rows uniformly within a class. The exponent is sharp. For $X_k=V$ and $A,V,X_i,X_j$ ranging independently through $[1,N]$, there are $\gtrsim N^2$ pairs $(f,v)$ with $\gtrsim N^2$ rows each. The right side is $O(N^{10/3})$.

To see the exact correction for general rows, put
$$
 Y=(Y_1,Y_2,Y_3),\quad T=(V,Y),\quad W=V+\sum_i Y_i,\quad
 L=W-A=\sum_iY_i-D,\quad Z_k=W-Y_k=X_i+Y_j=X_j+Y_i .
$$
Here $i,j,k$ are distinct. Write $\mathrm{TC}$ for the sum of the marginal entropies less the joint entropy. Define
$$
 \begin{aligned}
 e_k&=I(X_i;Y_j)+I(X_j;Y_i)+I(X_i,Y_j;X_j,Y_i\mid Z_k),\\
 E_0&=I(W;A)+I(T;D)+\mathrm{TC}(D,Y_1,Y_2,Y_3)
                              +I(A;D,Y\mid L)+I(V;L).
 \end{aligned}
$$
Then
$$
 \begin{aligned}
 3C_{1/3}-2J-H(F,V)
  =E_0+e_k+I(Y_k;Y_i,Y_j\mid V)+I(Y_k;Z_k)+I(Y_k;X_k)-I(Y_k;W).
 \end{aligned}
$$

Indeed the two cross pairs share $Z_k$ and jointly recover $(V,Y_i,Y_j)$. The sum of their four marginal entropies is $H(Z_k)+H(V,Y_i,Y_j)+e_k$. Add $H(Y_k)+H(X_k)$, use $H(Z_k,Y_k)=H(W)+H(Y_k\mid W)$ and write
$$
 H(V,Y_i,Y_j)+H(X_k)=H(T)+H(V)-H(Y_k\mid X_k)+I(Y_k;Y_i,Y_j\mid V).
$$
The remaining terms of $3C_{1/3}$ are $H(A)+2H(D)+\sum H(Y_i)$. Pair $W$ with $A$ and $T$ with $D$, extracting the total correlation of the other four slots. Since both $(W,A)$ and $(D,Y)$ give $L$ and jointly give the whole row,
$$
 H(W,A)+H(D,Y)=H(L)+J+I(A;D,Y\mid L).
$$
Use $F=L+2V$ to replace $H(V,L)$ by $H(F,V)$. This proves the identity even in groups with torsion.

In particular the endpoint bound holds whenever one $k$ satisfies
$$
                I(Y_k;W)\le I(Y_k;X_k)+I(Y_k;Z_k),
$$
or equivalently $H(W)-H(Z_k)\le I(Y_k;X_k)$. Put $h=H(V\mid\mathcal X)$ and $d=H(\mathcal X\mid F)$. Taking the endpoint with weight $3(1-2r)$ and [1789 (6)](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md#english) with the remaining weight gives, for $1/3\le r\le1/2$,
$$
 C_r\ge H(F)+h+\tfrac23d+(1-2r)I(V;\mathcal X\mid F)
                               +(2r-\tfrac23)I(D;\mathcal X\mid F).
$$
If $D$ is fixed, 1789 (4) separately gives $C_r\ge H(F)+(1-2r/3)d$. Thus a law with $h=0$ and $H(F)>C_r$ at $r=1-\beta_G/3$ must vary all four translated slots and strictly reverse the displayed mutual information test for every $k$. This is a necessary condition for improving the specific weights $x=\beta_G,y=2$ in 1743 by a single-translation block. The general four-column moment remains open.
