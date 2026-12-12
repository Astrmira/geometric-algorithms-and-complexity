# 38il　共同独占点给出的秩五矩阵与横区间定位

[38ii](38ii_anchor_coordinates_and_localized_cancellation.md) 在每个目标自己的左锚读取三个量。[38ij](38ij_shared_references_and_geodesic_transport.md) 给出一种纯图上的延伸。这里另走一步，所有目标改用**同一张真实的非负矩阵**。每个入选间隙可以同时指定任意多枚前置参考，且与任一前置参考同名的其他间隙在横轴上自动避开它。

## 1　每枚晚参考只固定一个全局独占点

在 38ii §1 的同一颜色中作证。写 \(S_0\subseteq S\) 为用过的晚参考，\(L_j=L_j^0\)。仍记
\[
       u_{jv}=\rho_{jv,1}-L_j,\qquad t_{jv}=\rho_{jv,2}-L_j
\]
为用途 \((j,v)\) 的前两根相对左锚的距离。同一目标的位置按横序排列，要求相邻位置 \(u_{\rm next}\ge M t_{\rm prev}\)。所有名单、私标和原锚保留。

对 \(v\in S_0\)，令 \(P_v\) 为其全部晚用途原弦的左端横标中最小的一个，\(Y_v=f_v(P_v)\)。[38ht §§1、5](38ht_private_reference_alternations_between_retained_rows.md) 保证该标记处 \(v\) 在 \(F\cup S\) 中严格独占最高。这里把数据点沿纵线升到它的上弧。对**每一次**使用 \(v\) 的 \(j\)，由 [38hr (1)](38hr_nested_empty_gaps_with_two_sided_branching.md)
\[
       \rho_{jv,1}<L_v^0\le P_v\le p_{v,j}<\rho_{jv,2}.           \tag{1}
\]
\(p_{v,j}\) 是那次使用的私弦左端。故 \(z_v=P_v-L_j\in(u_{jv},t_{jv})\)。\(z_v\) 可依赖 \(j\)，\(P_v,Y_v\) 不依赖。不同参考的 \(P_v\) 互异，因同一横标只有一位严格最高者。

定义方阵
\[
   D_{vw}=Q_w(P_v,Y_v)=Y_v^2+\gamma_w P_v^2+B_wP_v+C_wY_v+J_w,
                         \qquad v,w\in S_0 .                       \tag{2}
\]
其秩至多 5，对角为零，非对角严格正。秩来自五个行特征，正性来自严格独占及取的是上弧。以下不要求 \(D\) 对称。两种读法 \(D_{wv},D_{vw}\) 对可变名字 \(v\) 分别是
\[
            \xi_v=(\gamma_v,B_v,C_v,J_v),\qquad
            \zeta_v=(P_v^2,P_v,Y_v,Y_v^2)
\]
的仿射函数。可先固定整张 \(D\) 再删目标、删位置，固定的独占标记不随之改变。

## 2　任一间隙都能由一批共同前置参考读取

给定整数 \(h,k\ge1\)、误差 \(0<\epsilon<1/4\) 和倍率 \(R>9\)。在每个间隙取至少 \((h+k-1)^2+1\) 个原位置。下文 \(H_j,V_j,A_j\) 均用 38ii (1) 的隐式读数。每隙有一条长 \(h+k\) 的 \(V_j\) 单调子列。确实，若最长弱增、严格减子列都不足 \(h+k\)，给每个位置记下以它结尾的两种最长长度，两两不同却只有 \((h+k-1)^2\) 种可能。

取该子列的前 \(h\) 名为 \(W_x\)，后 \(k\) 名为 \(E_x\)。以下两个结论至少成立一个，每个结论对**全部** \(w\in W_x,v\in E_x\) 同时成立。保留较多的一类，仍有至少 \((I-4m)/8\) 个间隙。记其集合为 \(X'\)。

* 若 \(V_j\) 弱增，\(D_{wv}=(1\pm\epsilon)H_j(v)\)。固定任意 \(w\)，读第 \(w\) 行，随 \(v\) 推进每步增长至少 \(R\) 倍。
* 若 \(V_j\) 严格减，\(D_{vw}=(1\pm\epsilon)A_j(w)z_v^2\)。固定任意 \(w\)，读第 \(w\) 列，随 \(v\) 推进每步增长至少 \(R\) 倍。

**证明。** 省略 \(j\) 下标。对任一用途 \(a\)，由 38ii (2) 及 \(N_a''\asymp A_a\)，
\[
   0<f_a(P_a)-f_j(P_a)\ \lesssim\ V_a z_a.                       \tag{3}
\]
这是因为 \(0>N_a(z_a)\ge H_a-V_a z_a\)，且下弧因子一致有正下界。故在 \((P_a,f_j(P_a))\) 将纵坐标升到 \(Y_a\)，任一 \(Q_b\) 的变化量至多为 \(C V_a z_a\)。

弱增时，在 \(z_w\) 计算 \(N_v\)，用 \(z_w\le t_w\le u_v/M\) 得
\[
 |D_{wv}-H_v|
   \lesssim V_w z_w+V_v z_w+A_v z_w^2
   \lesssim H_v\, z_w/u_v .
\]
另一方面 \(H_v\asymp V_v u_v\)，故后一个 \(H\) 至少是前一个的 \(cM\) 倍。

严格减时，由 [38hi (2)](38hi_shape_secants_for_separated_real_ellipse_returns.md) 及 [38hr §3](38hr_nested_empty_gaps_with_two_sided_branching.md)，在整个目标端窗
\[
       N_w''(z)=2A_w(1+O(\theta)).
\]
具体地，误差来自 \((C_w-C_j)(\kappa_j(L_j+z)-\kappa_j(L_j))\)，曲率差至多 \(C\theta d_j(|L_j-h_j|+d_j)\)，而 \(A_w\gtrsim |C_w-C_j|d_j(|L_j-h_j|+d_j)\)。故
\[
 \begin{split}
  |D_{vw}-A_wz_v^2|
      &\lesssim V_v z_v+H_w+V_w z_v+\theta A_w z_v^2\\
      &\lesssim A_w z_v^2(t_w/z_v+\theta).
 \end{split}                                                       \tag{4}
\]
这里 \(t_w/z_v\le1/M\)，且相邻 \(z_v\) 至少增长 \(M\) 倍。先取 \(\theta\) 充分小，再取 \(M\) 充分大，原度最后取大，即得两种结论。第一种读数在不同前置参考上近乎相同，第二种除以各自的 \(A_j(w)\) 后近乎相同。没有把第二种中的未知 \(z_v\) 当成只依赖 \(v\) 的坐标。

## 3　同一前置参考上的区间互斥

设 \(x\) 的原保留间隙为 \((a_x,b_x)\)，取
\[
   I_x=[\min_{v\in E_x}P_v,\ \max_{v\in E_x}P_v]\subset(a_x,b_x).
\]
对任意 \(w\in W_x\)，有
\[
      I_x\subset
       (\rho_{jw,2},\rho_{jw,3})\subset(p_{w,j},q_{w,j}).          \tag{5}
\]
第一处包含的左端用 \(v\) 排在 \(w\) 之后和 (1)，右端用 \(b_x\le R_j^0<\rho_{jw,3}\)。第二处由原三交位置得到。因此以下每一族的闭区间都两两不交。

1. 固定目标 \(j\) 的全部间隙。
2. 具有同一前置参考 \(w\) 的全部间隙。这里使用同名原弦开区间不交，不同间隙可以有不同目标。

特别地，任一横标处的覆盖深度至多 \(|S_0|/h\)，因为覆盖它的前置名单两两不交。仅凭此界仍允许深度随表增大。

## 4　联合定位与高阶误差

在保留的一类中记 \(d_w(v)=D_{wv}\) 或 \(D_{vw}\)。任取 \(0\le d\in\mathbb Z\)，令 \(k\ge2\binom{d+4}4\)。在 \(E_x\) 上消去 \(\xi\) 或 \(\zeta\) 的全部次数至多 \(d\) 的多项式，依读取方向选取。投影和维数仍记作 \(\Pi_x,r_x\)。对接收间隙 \(y\) 取向量
\[
 Z_y(v)=\frac{\mathbf1_{\{P_v\in I_y\}}}{\sqrt h}
   \left(\phi\!\left(\frac{d_w(v)}{d_w(l)}\right)
                     \right)_{w\in W_y,\, l\in E_y},
 \qquad
 \phi(t)=[1-4(t-1)^2]_+^{d+1}.                                    \tag{6}
\]
这只读共同矩阵和全局横序。每个固定 \(w\) 至多一个分量非零，故 \(\|Z_y(v)\|\le1\)。本批上是等距嵌入。对任意非空 \(Y\subseteq X'\) 定义
\[
  B_{xy}=\|(Z_y|_{E_x})\Pi_x\|_F^2/r_x\quad(x\ne y),\qquad
  B_{xx}=0.
\]
[38ih §1](38ih_squared_influence_and_signed_tests.md) 和 (5) 给出
\[
 \begin{split}
  \rho(B)&\ge |Y|/(|S_0|-1)-1,\\
  B_{xy}&=0\quad\text{若 } I_x\cap I_y=\varnothing,\
     \text{或 }j(x)=j(y),\ \text{或 }W_x\cap W_y\ne\varnothing,\\
  \sum_{y:\,w\in W_y} B_{xy}&\le2\quad(w\in S_0).
 \end{split}                                                       \tag{7}
\]
最后一行按 \(E_x\) 的各成员至多落入一个这样的 \(I_y\) 求和。固定接收目标亦有同一上界。

写 \(n_{xy}=|\{v\in E_x:P_v\in I_y\}|\)。总有 \(B_{xy}\le n_{xy}/r_x\)。若 \(I_x\subseteq I_y\) 且 \(x\ne y\)，则区间指示量在供给批上恒为 1，还可用
\[
 B_{xy}\le\frac1{h r_x}\sum_{w\in W_y,l\in E_y}
    \min\left\{n_{x,wl},\ k C_d^2
       \left(\frac{\max_{v\in E_x}d_w(v)-\min_{v\in E_x}d_w(v)}
                        {d_w(l)}\right)^{2d+2}\right\},             \tag{8}
\]
其中 \(n_{x,wl}\) 为 \(E_x\) 内该分量的非零数。证明是 38ii §4 的一元 Taylor 余项。若 \(0<n_{xy}<k\)，不可跳过横区间截断直接套 (8)。

**精确的剩余问题。** 对任一正比例子表，若能取正权使每行的以下两笔代价之和有绝对上界，便与 (7) 矛盾。

* 部分进入的 \(y\) 按 \((w_y/w_x)n_{xy}/r_x\) 收费，可进一步只计实际非零分量。
* 完整包含的异行按 \(w_y/w_x\) 乘 (8) 收费。

同一目标、同一前置参考的复用已同时排除。**后批 \(E_x,E_y\) 仍可能共用名字**，其共同独占横标会自动落进两个区间，且该名在两行均有单位范数。这里不能直接套 38ij 的图上延伸，否则会改变 (6) 的实际读数。尚未证明上述两个总量统一有界。

## 5　部分进入也可以获得高阶估计

(6) 的硬截断有一个可以消掉的技术损失。每隙再留一个未读出的末尾位置，取 \(M\ge 8\)。令
\[
    r_{yl}=P_l-L_{j(y)},\quad
    J_{yl}=(P_l-r_{yl}/2,P_l+r_{yl}/2),\qquad
    J_y=\operatorname{conv}\bigcup_{l\in E_y}J_{yl}.
\]
各 \(J_{yl}\) 在同一间隙内两两不交。最前一名 \(l\) 的 \(r_{yl}\) 至少是最后一名前置参考的 \(t\) 的 \(M\) 倍，最后一名后面还留有一个更大 \(M\) 倍的原位置。因此
\[
 J_y\subset (a_y,b_y)\cap\bigcap_{w\in W_y}
                    (\rho_{j(y)w,2},\rho_{j(y)w,3}).
\]
还可指定任意一批处于末尾保留位置之后的早参考。它们的原私弦左端在 \(L_{j(y)}\) 之前，右端在末尾保留位置的晚参考左标记以后，故也包含 \(J_y\)。由 38ht 的原弦不复用，同名出现在这些前置或后置参考中时，两个 \(J\) 仍然不交，包括两次的角色不同。

改用以下分量，逐项可选 \(0\le\lambda_{ywl}\le1\)，选定后在全部供给批次使用同一值。
\[
 \widetilde Z_y(v)_{wl}=
  h^{-1/2}\,
  \phi\!\left(1+\frac{P_v-P_l}{r_{yl}}\right)
  \phi\!\left(1+\lambda_{ywl}\left(\frac{d_w(v)}{d_w(l)}-1\right)\right).
                                                                    \tag{9}
\]
令 \(k\ge2\binom{d+5}5\)，在供给侧使用 \((P_v,\xi_v)\) 或 \((P_v,\zeta_v)\) 的全部 \(d\) 次以内多项式定义投影。可在抽样之前按此数选 \(k\)。本行仍然等距，且任意一列范数至多为 1。故 (7) 对新矩阵成立，区间不交改用 \(J_x,J_y\)，附加的后置参考也能用于互斥。

记 \(m_{x,ywl}\) 为 \(E_x\) 内 (9) 对应分量的非零数，\(\operatorname{osc}_{E_x}\) 表示最大值减最小值。现在对**所有** \(x\ne y\)，包括只有一名落入时，都有
\[
 \boxed{\quad
 \widetilde B_{xy}\le
 \frac1{h r_x}\sum_{w\in W_y,l\in E_y}
 \min\left\{m_{x,ywl},\ k C_d^2
 \left(
 \frac{|I_x|}{r_{yl}}+
 \lambda_{ywl}\frac{\operatorname{osc}_{E_x}d_w}{d_w(l)}
 \right)^{2d+2}\right\}.\quad}                                    \tag{10}
\]
确实 (9) 是作用于两个仿射读数的固定二元函数，\(d\) 阶导数全局 Lipschitz。沿线段展开到 \(d\) 阶，包括跨过支撑边界的线段，低阶项均被消去。另一上界仍为分量的非零数。取 \(\lambda=0\) 只用横向位置，取正值还可让远离真实读数的外来列不付费。

所以现在可把 §4 的两种相交情形统一成 (10) 的一次求和。尚未控制的是**不同目标且前后参考均不共用时**，多少接收窗口能同时读到供给批，却不能由横向跨度及矩阵读数振幅的高次幂支付。两批后部被读取的名字仍可重合。\(M,h,k,d\) 可在抽样前任意固定，不可在看到最终表规模以后再令它们随规模增长。
