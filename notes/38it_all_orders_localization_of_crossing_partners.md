# 38it　三类列序共同满足的交错伙伴定位

这一节不取幅度单调子列。目标 \(j\) 的保留间隙记为 \((x,y)\)，取该隙**任一非末尾**晚参考弦 \(G=(p_w,q_w)\)，同一个间隙也可取多条，所有弦不重复。保留 [38if (5)](38if_repeated_late_references_force_large_cross_losses.md) 的固定余量。写
\[
 L=L_j^0,\qquad
 \alpha=L+u,\quad \beta=L+t,\quad \chi=L+b
\]
为 \(j,w\) 的三根。用 [38io (3)](38io_right_end_order_and_curvature_amplitudes.md) 的 \(A=A_w,\ V=V_w\asymp At\)，
\[
 L\le x\le L+u/2<\alpha<L_w^0\le P_w\le p_w<\beta<y\le R_j^0<\chi<q_w,
 \qquad y-L\ge 4t,\qquad t\le\theta b .                            \tag{1}
\]
\(y-L\ge4t\) 可直接在 [38id §1](38id_three_derivatives_and_reusable_reference_forests.md) 的原弦之间留出所需的固定倍率。以下所有 \(S\) 中参考在 \(x,y\) 处为假。

## 1　单个外来伙伴

取一枚左伙伴 \(a\)，即 \(p_a<p_w<q_a<q_w\)。考察该名的**全部同色晚参考标记**，首末记 \(P_a,Q_a^*\)。令
\[
       \lambda_a^*=\theta d_a,\qquad
       K_{aw}=|C_w-C_a|\Psi_w(\rho_3(a,w)-L_w^0).
\]
这里 \(\lambda_a^*\) 是横向长度。由 [38ir §1](38ir_linear_tails_for_private_height_margins.md)，
\[
  P_a\le p_a<p_w<q_a\le Q_a^*,\quad Q_a^*-P_a\le\lambda_a^*,\quad
  \lambda_a^*\le\delta(\rho_3(a,w)-L_w^0),\qquad
                   \delta=\theta/(1-\theta).
\]

**定理 1。** 存在绝对常数 \(c>0\)，使得若
\[
                \lambda_a^*<c b,\qquad
                 K_{aw}\lambda_a^*<cV,                            \tag{2}
\]
就同时有
\[
 \boxed{\begin{split}
   &[P_a,Q_a^*]\subset(x,y),\qquad f_a>f_j\text{ 于 }[P_a,Q_a^*],\\
   &\alpha<\rho_1(a,w)<L_w^0\le P_w\le p_w<\rho_2(a,w)<\beta .
 \end{split}}                                                     \tag{3}
\]
在 \([P_a,Q_a^*]\) 内，目标 \(j\) 在**原表**至多有一枚真行。若有，它也是 \(a\) 的真行。特别地 \((p_a,q_a)\) 内没有任何 \(j\) 的原真行。

**两个连续估计。** 写 \(g=f_j-f_w,\ h=f_a-f_w\)。在 \(|X-L|\le c_0 b\) 有
\[
                        g''\asymp A>0 .                           \tag{4}
\]
为此取小的绝对 \(c_0\) 并使 \(\theta\ll c_0\)。[38hi (2)](38hi_shape_secants_for_separated_real_ellipse_returns.md) 给出
\(A\asymp |C_w-C_j|\Psi_j(b)\)。因此 \(N=(Q_w-Q_j)(X,f_j(X))\) 满足
\(N''=2A+O(c_0 A)\)，因为即使 \(X<L\)，曲率变化绝对值也至多为
\(C|X-L|(|L-h_j|+|X-L|)\)。由 \(\alpha,\beta\) 两零点，
\(|N'|\lesssim c_0 b A,\ |N|\lesssim c_0^2 b^2 A\)。除以 \(f_j-f_w^-\) 后求导两次即得 (4)。取 \(c<c_0/2\)，则 (2) 和 (1) 保证 \([P_a,Q_a^*]\) 在这个窗口内。

在 \([P_a,Q_a^*]\) 上同样有
\[
              h''\asymp K_{aw},\qquad |h'|\lesssim K_{aw}\lambda_a^* .
                                                                    \tag{5}
\]
确实这段在 \(L_w^0\) 两侧距离均至多 \(\lambda_a^*\)，且包含 \(a,w\) 的前两根。应用 [38is (4)](38is_comparing_private_slopes_at_foreign_crossings.md) 的二阶导数证明，只使用三根位置与曲率，无需该篇的逆序假设。第二式由两零点之间的导数零点给出。

**排除左越界。** 若 \(P_a\le x\)，则严格有 \(P_a<x\)，因为保留行上 \(a\) 为假。由独占和保留行真假，
\[
              h(P_a)>g(P_a),\qquad g(x)>h(x) .
\]
(4) 与 \(g(\alpha)=g(\beta)=0\) 给
\[
 \frac{g(P_a)-g(x)}{x-P_a}\gtrsim \alpha+\beta-P_a-x.
\]
这里用 (1) 的左端余量 \(x-L\le u/2\)，便有
\(\alpha+\beta-P_a-x\ge t\)。这一余量与 (1) 一样，只需让保留左端至首个所选中心弦之间有固定数目的未用中心弦，详见下段。于是 \(V\lesssim K_{aw}\lambda_a^*\)，与 (2) 矛盾。

**左端余量。** 在 [38ht §2](38ht_private_reference_alternations_between_retained_rows.md) 的编号中，保留行是原中心弦的左端，两个同色保留行的编号相距超过 \(4H\)。选两者之间的完整 \(H\) 块，避开包含左端的块，且在使用的块前再留至少一条完整中心弦。也可只在块内用各子块中间的一半。每条预留中心弦到 \(L\) 的距离至少乘 \((1-\theta)/\theta\)，只需 \(\theta<1/3\)。若 \(x=L\)，所需不等式自动成立。

**排除右越界。** 若 \(Q_a^*\ge y\)，则 \(Z=Q_a^*>y\)，有 \(h(Z)>g(Z)\)。由 (4)、(1) 及两根插值，
\[
 g(Z)\gtrsim A(Z-L)^2.
\]
另一方面 \(h(p_w)<0\)，由 (5) 得
\(h(Z)\lesssim K_{aw}\lambda_a^*(Z-p_w)\)。
因此 \(K_{aw}\lambda_a^*\gtrsim A(Z-L)\gtrsim V\)，也与 (2) 矛盾。

**整段与根。** 在 \(x,P_a,Q_a^*,y\) 处，\(f_a-f_j\) 的符号为 \(-,+,+,-\)。中间若有非正点，就有至少四个按重数计的根。把隐式差限制在 \(j\) 上，因为整个 \([x,y]\) 都在 \(j\) 的同一侧，三阶导数严格定号或差是至多二次的非零多项式。所以上述四根不可能。于是 \(f_a>f_j\) 贯穿整段。在 \(a,w\) 的前两根处 \(f_w=f_a>f_j\)，这两根均在 \([P_a,Q_a^*]\) 内，由 (4) 必在 \((\alpha,\beta)\) 内。原表中这段的任何 \(j\) 真行必也属于 \(a\)，由无四圈至多一枚。因 \(a\) 在本次原开弦内没有自己的真行，最后一句也成立。

## 2　直接定位到目标的原相邻真行间隙

记本次 \(w\) 的来源为 \(j\) 的原中心弦 \((p_j,q_j)\)。这是含有 \(p_w\) 的两枚相邻原真行之间的唯一间隙。由定理 1，两条含 \(p_w\) 的开区间满足
\[
            p_j<p_a<p_w<q_a<q_j.                                 \tag{6}
\]
确实 \((p_a,q_a)\) 无 \(j\) 真行，两端又是 \(a\) 独占。这里的 \((p_j,q_j)\) 通常只占保留间隙 \((x,y)\) 的一部分。若 \(a\) 本来是另一目标 \(k\) 的晚参考，则
\[
           [y_k,R_k^0]\subset(p_a,q_a)\subset(p_j,q_j)            \tag{7}
\]
其中 \(y_k\) 是 \(k\) 此次保留间隙的右端。也就是说，另一目标这一次的**全部后缀**进入了同一个原间隙。

若还同时有 \(r\) 条从左交错、两两内交的伙伴 \(a_1,\ldots,a_r\) 满足 (2)，按左端依次排列，则所有 (7) 对同一个原间隙成立。并且 \(R_{a_i}^0<q_{a_{i+1}}<q_j\) 对 \(i<r\) 成立。各段 \([y_{k_i},R_{k_i}^0]\) 不一定不交，不能把长度或真行数不加处理地相加。

## 3　带权总界与任意固定次的继续嵌套

令 \(\ell_G=q_w-p_w\)，\(D_G=\max_{a}K_{aw}\)，只对当前所选弦族中的左伙伴取最大值。定义
\[
      \mu_G=\frac{1}{\ell_G}\min\{b,V/D_G\}.
\]
没有左伙伴时第二项取无穷。由 \(p_w-L<t\le\theta b\) 与 \(q_w>L+b\)，有 \(0<\mu_G<1/(1-\theta)\)。

对固定 \(r\) 和弦族 \(\mathcal U\)，记 \(\mathcal B_r(\mathcal U)\) 为在该族内找不到 \(r\) 条两两内交的左伙伴同时满足 (2) 的那些弦。对任意整数 \(h\ge1\)，
\[
   \#\{G\in\mathcal B_r(\mathcal U):\ \mu_G\ge\delta^h/c\}
                        \le (4h+4r-2)s .                         \tag{8}
\]
若其中有 \(h+r\) 条两两内交，对最后一条取前 \(r\) 条。如 [38is §3](38is_comparing_private_slopes_at_foreign_crossings.md) 的长度递推，每个 \(\lambda_a^*<\delta^h\ell_G\le c\min(b,V/D_G)\)。这给出 (2)，矛盾。对这一子族使用 [38in (1)](38in_projecting_private_gaps_and_regrouping_references.md) 即证。可以预先在更大的原族中算 \(D_G\) 并固定，删弦时不必重算。(8) 按几何档求和给出每个固定 \(p>0\) 的
\[
                \sum_{G\in\mathcal B_r(\mathcal U)}\mu_G^p
                          =O_{p,r,\theta,c}(s).                   \tag{9}
\]

**迭代。** 对固定 \(\mu_0>0\)，先只保留 \(\mu_G\ge\mu_0\) 的弦。每轮同时删去剩余子族中的 \(\mathcal B_r\)，每轮损失 \(O_{r,\theta,\mu_0,c}(s)\)。故经过任意固定轮数 \(d\) 后，若还有一条弦，它可逐层向下选 \(r\) 个满足定理 1 的伙伴，深达 \(d\) 层。每步都有 (3)、(6)、(7)，以及
\[
         [\rho_1(a,w),\rho_2(a,w)]\subset(\alpha,\beta),\qquad
                      \ell_H<\delta\ell_G .
\]
这里的根包含发生在**当前节点的同一参考 \(w\) 上**。下一步比较的是 \(a\) 与它自己的目标、左伙伴，不能把两步根包含直接串起来。同一条路径上弦严格缩短，原目标的右锚也严格递减，因为 \(R_k^0<q_j\le R_j^0\)。不同分支可能汇合。

因此若完整 2b 失败，抽样后就有如下两种可能。其一，在某个固定正阈值以上仍有相对 \(s\) 任意多的弦，从而任意固定 \(r,d\) 的上述结构都必须能出现。其二，每个固定阈值以上的弦都只有 \(O_{\mu_0}(s)\) 条，此时在比值趋于无穷的表上绝大多数 \(\mu_G\) 趋零。**(9) 没有给出总弦数界**。前一种情形还要排除跨层的一致实现，后一种情形还要处理第三根相对整弦很靠前或斜率相对其他交错者很小的情形。两者都没有用到幅度次序的筛选。

## 4　同一参考的所有借用者，以及整组同时定位

固定一枚晚参考 \(a\)。在本色中，令
\[
 \mathcal S_a=\bigcup_{k\ \text{借用}\ a}[y_{k,a},R_k^0],
        \qquad W_a=[P_a,Q_a^*] .
\]
这里计入全部原来选定的晚用途，包含后来未参加分组的用途。由 [38hw (1)](38hw_fixed_reference_anchors_and_all_gap_pairs.md)，每个闭段在各自的 \(a\) 原开弦内，这些闭段两两不交，且都在 \(W_a\) 内。

若当前 \(G\) 和 \(a\) 满足定理 1，则
\[
     \mathcal S_a\subset W_a\subset(x,y),\qquad
     f_k>f_a>f_j
          \quad\text{于每个 }[y_{k,a},R_k^0]\text{ 上}.           \tag{10}
\]
第一重严格不等式来自 \(k,a\) 的第二根在 \(y_{k,a}\) 之前，第三根在 \(R_k^0\) 之后。第二重是 (3)。而且 \(\mathcal S_a\) 仅需至多两个相邻的 \(j\) 原真行开间隙就能容纳。这是因为 \(W_a\) 至多含一枚 \(j\) 原真行，若有则也是 \(a\) 的真行，故不属于任何 \(a\) 原开弦。由此，若 \(a\) 有 \(d\) 次用途，至少 \(\lceil d/2\rceil\) 个借用者的完整后缀落在**同一个**原间隙中。这里不能断言这个多数间隙一定是 (6) 指定的那一个。

**整组版本。** 固定阈值 \(\mu_0>0\)、整数 \(r\ge2\)。选 \(h\ge1\) 使 \(\delta^h\le c\mu_0\)，置 \(T=1+(r-1)h\)。若 \(\mu_G\ge\mu_0\) 的弦超过 \((4T-2)s\)，则可以取 \(r\) 条两两内交弦 \(G_i=(p_i,q_i)\)，参考名为 \(w_i\)，来源目标为 \(j_i\)，使 (2) 对每一对 \(i<l\) 同时成立。证明是先取 \(T\) 条两两内交弦，再取名次 \(1,1+h,\ldots,1+(r-1)h\)。每对中较早一名的 \(\theta d_{w_i}<\delta^h\ell_{G_l}\)，故两项条件均有保证。

于是对每个 \(i<l\)，用 \(x_l,y_l\) 记后者的保留间隙，有
\[
 \begin{split}
   &W_{w_i}\subset(x_l,y_l),\qquad
       R_{j_i}^0<q_i<y_l\le R_{j_l}^0,\\
   &f_{j_i}> f_{w_i}> f_{j_l}\quad
                        \text{于整个 }[y_i,R_{j_i}^0]\text{ 上}.
 \end{split}                                                       \tag{11}
\]
因此目标全异。第 \(l\) 个目标同一个原空隙容纳全部 \(i<l\) 的当前后缀。还可要求每个 \(w_i\) 各有至少 \(d\) 次晚用途，只需在起步时先删除少于 \(d\) 次的名字所带的至多 \((d-1)s\) 条弦，仍在原名单上读 \(W,\mu\)。对 \(w_i\) 的所有用途，(10) 同时适用于每个 \(l>i\)。把这些后缀从左至右排列，每个后来的目标至多引入一个分界点，故有一段至少含 \(\lceil d/(r-i+1)\rceil\) 个后缀，落在每个后来目标各自的同一原空隙内。分界点不在后缀内部，这里无需按目标数逐次减半。

**剩余限制。** (10)–(11) 是全表同名复用约束，只比较这批借用者在指定后缀和相应较晚目标上的高度。不同组的后缀仍可重合，同一批高出关系也可以重复成立。没有从这些不等式推出任意正比例子表的谱半径常数上界。
