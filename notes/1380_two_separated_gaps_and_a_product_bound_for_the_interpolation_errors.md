# 1380　两个内缺口之间的内插误差有乘积上界

2026-12-24 UTC · 手册第 2 问 · [此前完整证明](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有序子式](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#main) · [English proof](#english)

<a id="main"></a>

## 1　取同一组锚点，同时观察两个缺口

沿用 1379 的前五节。全维正坐标按序排列，可见行 $F_0,\ldots,F_{m-1}$ 都有 $u_i\asymp F_i$，其中已把常数单位吸入全维行。分离倍数 $H$ 可任意预定。两行 $g,h$ 缺失，这次它们分处两个**内部**缺口。记
$$
     0\le L<K\le m-2,\qquad U=L+1 .
$$
$g$ 在 $L,U$ 间，$h$ 在 $K,K+1$ 间。允许 $U=K$。每个可见行各取一个锚组 $A_j$，在 $A_L,A_U$ 间留第一批工作组，在 $A_K,A_{K+1}$ 间留第二批工作组。各批可以任意长，只要长度是预定常数。1379 第 5 节的曲线构造只用了两行缺失，未用相邻性，故仍给出同一份预选数据
$$
 \begin{gathered}
 a_j,\quad C_j,\quad a=\sum_j\lambda_j(a)a_j,\qquad
 y=\Lambda a+p g+q h,\\
 C_j(\zeta_j)=0,\qquad \zeta_j=\Lambda a_j+p\alpha_j+q\gamma_j,\\
 |\alpha_j|\le G_j=u_j(a_j)\max_{x\in A_j} g(x)/u_j(x),\qquad
 |\gamma_j|\le T_j=u_j(a_j)\max_{x\in A_j} h(x)/u_j(x).
 \end{gathered}                                                     \tag{1}
$$
各个 $C_j$ 是已知的非零平面多项式。$a_j$ 是预选投影代表，不要求属于所选子表。$u,\lambda$ 作用在完整标号上时只用其投影。两批工作标号分别记作 $v,w$。以下常数只依赖维数。

设
$$
       E(v)=h(v)+\sum_j|\lambda_j(v)|T_j,\quad
       D(w)=g(w)+\sum_j|\lambda_j(w)|G_j .
$$
这是两批中各自**另一行**的粗界。两个误差都不必相对各自的真值小。关键是以下估计同时成立：
$$
 \begin{split}
  \sum_j|\lambda_j(v)|G_j&=O(g(v)/H),\qquad
  \sum_j|\lambda_j(w)|T_j=O(h(w)/H),\\
  E(v)D(w)&=O(g(v)h(w)/H),\\
  |\lambda_i(w)|E(v)&=O(|\lambda_i(v)|h(w)/H)
                       \qquad (i=L,U).
 \end{split}                                                       \tag{2}
$$

<a id="product"></a>

## 2　把大项配给反方向的小项

按 1379 式 (12)，分子列落在其对应缺口时，对应真行有式 (2) 第一行。置 $S_j=u_j/u_{j-1}$ 及 $R_j=|\lambda_j(w)/\lambda_j(v)|$。以 $1+O_m(1/H)$ 的相对误差，
$$
       R_j=\frac{u_K(w)}{u_L(v)}
                    \prod_{k=L+1}^K S_k(a_k)^{-1}
                       \qquad(j\le L),
$$
$$
       R_U=\frac{u_K(w)}{u_U(v)}
                    \prod_{k=U+1}^K S_k(a_k)^{-1}.
$$
相邻之比 $R_{j+1}/R_j$ 在 $L\le j\le K$ 依次为
$$
      \frac{S_U(a_U)}{S_U(v)},\qquad
      \frac{S_{j+1}(a_{j+1})}{S_{j+1}(a_j)}\ (U\le j<K),\qquad
      \frac{S_{K+1}(w)}{S_{K+1}(a_K)} .
$$
其余相邻之比近于一。故 $i\le j$ 时 $R_i\le 2R_j$。另由同一锚组内 $g/h$ 的上下界可得
$$
       \min_{A_j}g/h\le G_j/T_j\le\max_{A_j}g/h .
$$

展开 $D(w)E(v)$。一项 $|\lambda_i(w)|G_i|\lambda_j(v)|T_j$ 在 $i\le j$ 时交换两列的取值位置，至多为 $2|\lambda_i(v)|G_i|\lambda_j(w)|T_j$。在 $i>j$ 时则用 $G_i T_j\le T_i G_j/H$，直接交换两份行界。两种都由 (2) 第一行控制。

再看 $|\lambda_i(w)|G_i h(v)$。若 $i>L$，直接用 $G_i/T_i\le g(v)/(Hh(v))$。若 $i\le L$，用 $R_i h(v)\le O(h(w)/H)$，因为 $R_i\le 2R_U$ 且
$$
                   R_U\le 2u_K(w)/u_K(v).
$$
同理 $g(w)|\lambda_j(v)|T_j$ 在 $j\le K$ 时用 $T_j/G_j\le h(w)/(H g(w))$，在 $j>K$ 时用
$$
              R_j\ \ge\ R_K/2\ \ge\ u_U(w)/(4u_U(v)).
$$
后一式由 $R_K$ 的乘积中 $S_k(a_{k-1})\le S_k(w)$ 直接得到。由于 $g/u_U$ 递减，$g(w)/R_j\le 5g(v)/H$。最后 $g(w)h(v)\le g(v)h(w)/H$。这证明乘积界。

对 (2) 最后一行，$j\ge i$ 的项由 $R_i\le2R_j$ 给出。$j<i$ 的项有 $j\le L$，故 $|\lambda_j(v)|T_j=O(h(v)/H)$，只需再次用 $R_i h(v)=O(h(w)/H)$。这里对 $j\le L$ 估计 $T_j$ 与估计 $G_j$ 的推导相同，因为 $h$ 也在 $L$ 之后。$\square$

<a id="english"></a>

## English proof

Take two distinct internal gaps in the notation of 1379. Write $g$ for the row between visible rows $L,U=L+1$, and $h$ for that between $K,K+1$, with $L<K$. Use one anchor group per visible row, with long working batches in the two gaps. The anchor construction in Section 5 of 1379 does not use adjacency. Use its projected representatives, polynomial curves and unknown points as in (1). Write $v,w$ for any working labels in the first and second gaps.

Define $E(v)=h(v)+\sum_j|\lambda_j(v)|T_j$ and $D(w)=g(w)+\sum_j|\lambda_j(w)|G_j$. We claim all the estimates in (2). The first line follows from the Cramer estimate (12) of 1379 for the respective row in its own gap. Put $R_j=|\lambda_j(w)/\lambda_j(v)|$ and $S_j=u_j/u_{j-1}$. By that estimate, up to relative error $O_m(1/H)$, the ratios $R_{j+1}/R_j$ equal one outside $L\le j\le K$. At $j=L$ the ratio is $S_U(a_U)/S_U(v)$, in $U\le j<K$ it is $S_{j+1}(a_{j+1})/S_{j+1}(a_j)$, and at $j=K$ it is $S_{K+1}(w)/S_{K+1}(a_K)$. Thus $R_i\le 2R_j$ for $i\le j$. Also
$$
   R_U\le 2u_K(w)/u_K(v),\qquad R_K\ge u_U(w)/(2u_U(v))
$$
by comparing the intermediate ratios in the products with their values at $v,w$ respectively. Finally $G_j/T_j$ lies between the extreme values of $g/h$ in $A_j$.

In $D(w)E(v)$ each term $|\lambda_i(w)|G_i|\lambda_j(v)|T_j$ is controlled by the first line of (2). For $i\le j$ use $R_i\le 2R_j$ to interchange the evaluation labels. For $i>j$ use $G_iT_j\le T_iG_j/H$ to interchange the two row bounds. For $|\lambda_i(w)|G_i h(v)$ use $G_i/T_i\le g(v)/(Hh(v))$ if $i>L$, and $R_i h(v)=O(h(w)/H)$ otherwise, since $h/u_K$ increases. For $g(w)|\lambda_j(v)|T_j$ use $T_j/G_j\le h(w)/(H g(w))$ if $j\le K$, and $g(w)/R_j=O(g(v)/H)$ otherwise, since $g/u_U$ decreases. The product of the two unmodified rows is immediate.

For $i=L,U$ we have $R_i h(v)=O(h(w)/H)$. In $R_i E(v)$ each term $j\ge i$ uses $R_i\le2R_j$. For $j<i$ use $|\lambda_j(v)|T_j=O(h(v)/H)$ by the left Cramer estimate since $j\le L$ and $h$ follows $L$. This proves (2). $\square$
