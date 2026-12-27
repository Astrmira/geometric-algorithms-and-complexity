# 1790　六个交叉对受限时，平移与拆法两种幂次的精确范围

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [两列计数](1515_a_product_bound_for_the_three_halves_obstruction.md#entropy) · [八个边缘](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#main) · [交叉对](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md#main) · [核验](../experiments/handbook_20261223/six_cross_pairs_and_mixed_multiplicities.py) · [English proof](#english)

<a id="main"></a>

在任意交换群中沿用 1789 的
$$
 \mathcal X=(A,X_1,X_2,X_3),\quad Y_i=X_i-V,\quad D=A-V,
 \quad F=\sum_i X_i-A,\qquad h=H(V\mid\mathcal X),\quad d=H(\mathcal X\mid F).
$$
对有限支撑的联合律写
$$
          \mathcal C=H(D)+\tfrac14\sum_{i\ne j}H(X_i,Y_j).
$$

**定理。** 在 $\beta,c\ge0$ 内，对所有这类联合律有 $H(F)+\beta h+cd\le\mathcal C$ 当且仅当
$$
            \boxed{\displaystyle \beta\le\tfrac32,\qquad
               c\le\tfrac23,\qquad \beta+3c\le3.}                   \tag{1}
$$
等价地，给定有限的允许对 $(\mathcal X,V)$，记每条记录的平移条数为 $m(\mathcal X)>0$，读数 $D$ 的值数为 $K_D$，交叉对 $(X_i,Y_j)$ 的值集为 $P_{ij}$。在且仅在 (1) 的范围，对所有这类表有
$$
     \sum_f\left(\sum_{\mathcal X:F=f}m(\mathcal X)^{\beta/c}\right)^c
                        \le K_D\prod_{i\ne j}|P_{ij}|^{1/4}.          \tag{2}
$$
$c=0$ 时对每个输出取最大的 $m^\beta$。特别地，另一端点给出
$$
                    \sum_f\sqrt{\sum_{\mathcal X:F=f}m(\mathcal X)^3}
                        \le K_D\prod_{i\ne j}|P_{ij}|^{1/4}.          \tag{3}
$$

## 1　保留交叉对以及平移对两列的条件熵

在 $i,j,k$ 的六种排列上取平均记为尖括号。令 $Z_k=X_i+Y_j=X_j+Y_i$。由共同读数及联合恢复，
$$
 \begin{aligned}
 H(X_i,Y_j)+H(X_j,Y_i)&\ge H(Z_k)+H(X_i,X_j,V),\\
 H(X_i,X_j)+H(X_i,Y_k)&\ge H(X_i)+H(X_i,X_j,Y_k).
 \end{aligned}
$$
相加，将 $H(X_i,X_j,V)$ 展开后消去一项。用 $F=Z_k+X_k-D=X_i+X_j+Y_k-D$，有
$$
 \begin{aligned}
 H(Z_k)+H(X_k,D)&\ge H(F,X_k,D),\\
 H(X_i,X_j,Y_k)+H(D\mid X_i,X_j,Y_k)&=H(F,X_i,X_j,D).
 \end{aligned}
$$
最后两个右侧相加至少为 $H(F,D)+H(\mathcal X,V)$，因为两份合起来恢复 $A=\sum X_i-F$ 以及 $V=A-D$。平均后 $H(X_k)$ 与 $H(X_i)$ 抵消。故实际得到
$$
 \begin{aligned}
 3\langle H(X_i,Y_j)\rangle+
   \langle H(D\mid X_k)+H(D\mid X_i,X_j,Y_k)\rangle
    \ \ge\ &2H(F)+d+3h+I(D;\mathcal X\mid F)\\
       &+\langle I(V;\mathcal X\mid X_i,X_j)\rangle .              \tag{4}
 \end{aligned}
$$
这里用了 $H(D\mid F)=h+I(D;\mathcal X\mid F)$。将两个条件熵放宽为 $H(D)$ 再除以二，即得 $(\beta,c)=(3/2,1/2)$。式 (4) 同时保留了平移由两正号槽预测时的损失。

由 1789 式 (6) 还有 $(1,2/3)$。两者插值，或减小任一系数，给出 (1) 的充分性。对给定表在每个输出内按 $m^{\beta/c}$ 权抽记录，再按外层各项作输出权，每条记录内均匀抽平移。左边的对数正好是 $H(F)+\beta h+cd$，故有 (2)。$c=0$ 时每处只留一个极大记录。

## 2　三条不可越过的边

* 固定 $X_i=0$，令 $A,V$ **各自独立**遍历 $[1,N]$。有 $N$ 个输出，各一条记录和 $N$ 个平移。右边是 $(2N-1)N^{3/2}$，所以 $\beta\le3/2$。
* 取 $V=A$，让四个原位各自遍历 $[1,N]$。有 $K_D=1$，右边 $O(N^3)$，中部 $\gtrsim N$ 个输出各有 $\gtrsim N^3$ 条记录，得 $c\le2/3$。
* 让四个原位及 $V$ 各自遍历 $[1,N]$。右边 $O(N^4)$，上述记录各有 $N$ 个平移，得 $\beta+3c\le3$。

这些例子已对 (2) 必要，因而对熵不等式也必要。若把右边的交叉对值数拆回两个边缘值数，式 (3) 给出 1515 的值数因子，且这里计入了全部拆法。对无交叉对信息、另计 $A$ 的模型，仍有 [1751](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#main) 的 $13/8$ 次矩界。$\square$

---

<a id="english"></a>

# 1790　A sharp two parameter region under six cross pair bounds

Let $\mathcal X=(A,X_1,X_2,X_3)$ and $V$ have a finitely supported joint law in an abelian group. Write $Y_i=X_i-V$, $D=A-V$, $F=\sum_i X_i-A$, $h=H(V\mid\mathcal X)$ and $d=H(\mathcal X\mid F)$. For nonnegative $\beta,c$ the universal inequality
$$
              H(F)+\beta h+cd\le H(D)+\tfrac14\sum_{i\ne j}H(X_i,Y_j)
$$
holds exactly when $\beta\le3/2,\ c\le2/3,\ \beta+3c\le3$. The same region is necessary and sufficient for
$$
     \sum_f\left(\sum_{\mathcal X:F=f}m(\mathcal X)^{\beta/c}\right)^c
                    \le K_D\prod_{i\ne j}|P_{ij}|^{1/4}
$$
for all finite tables of admissible pairs $(\mathcal X,V)$, with $m$ counting translations, $K_D$ counting negative translated values and $P_{ij}$ the cross pair images. Use the largest $m^\beta$ per output at $c=0$.

**Proof.** Average over permutations $i,j,k$. Put $Z_k=X_i+Y_j=X_j+Y_i$. Submodularity gives
$$
 \begin{aligned}
 H(X_i,Y_j)+H(X_j,Y_i)&\ge H(Z_k)+H(X_i,X_j,V),\\
 H(X_i,X_j)+H(X_i,Y_k)&\ge H(X_i)+H(X_i,X_j,Y_k).
 \end{aligned}
$$
Expand $H(X_i,X_j,V)$ and cancel the common term. Since $F=Z_k+X_k-D=X_i+X_j+Y_k-D$,
$$
 \begin{aligned}
 H(Z_k)+H(X_k,D)&\ge H(F,X_k,D),\\
 H(X_i,X_j,Y_k)+H(D\mid X_i,X_j,Y_k)&=H(F,X_i,X_j,D).
 \end{aligned}
$$
The right sides sum to at least $H(F,D)+H(\mathcal X,V)$ by recovery of $A,V$. Average to cancel $H(X_i)$ with $H(X_k)$, giving
$$
 \begin{aligned}
 3\langle H(X_i,Y_j)\rangle+
   \langle H(D\mid X_k)+H(D\mid X_i,X_j,Y_k)\rangle
    \ge {}&2H(F)+d+3h+I(D;\mathcal X\mid F)\\
       &+\langle I(V;\mathcal X\mid X_i,X_j)\rangle .
 \end{aligned}
$$
Bound both conditional entropies by $H(D)$ and divide by two. This gives $(3/2,1/2)$. Interpolate with $(1,2/3)$ from 1789, (6) and use monotonicity. Taking the outer summands as output weights, $m^{\beta/c}$ as conditional record weights and uniform translations gives the counting result, using maximizers at $c=0$.

For necessity let $X_i=0$ and let $A,V$ vary independently over $[1,N]$. The two sides of the counting inequality are $N^{1+\beta}$ and $(2N-1)N^{3/2}$, giving $\beta\le3/2$. Next take all original slots independently over $[1,N]$ with $V=A$. There are $\gtrsim N$ outputs each with $\gtrsim N^3$ records and the right side is $O(N^3)$, giving $c\le2/3$. Finally allow $V$ to vary independently over $[1,N]$, adding a factor $N^\beta$ to the left and $O(N)$ to the right, hence $\beta+3c\le3$. Necessity for the entropy inequality follows as well. $\square$
