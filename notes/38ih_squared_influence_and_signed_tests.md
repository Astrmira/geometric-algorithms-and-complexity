# 38ih　平方跨行影响与多列带符号检验

[38ig §4](38ig_unique_mixed_pairs_and_cross_row_mass.md) 使用了截断对数距离。这里先在**原来的行、原来的候选对**上把充分条件中的误差换成平方，再允许同一行用许多列相消。后者在 [38ii](38ii_anchor_coordinates_and_localized_cancellation.md) 中给出任意固定高阶的几何估计。

## 1　有限维的迹上界

令 \(V\) 为 \(r\ge1\) 维实内积空间。每个检验行 \(x\in Z\) 给定一个半正定二次型 \(K_x\)。每行可用任意非空紧集 \(\mathcal A_x\subset V\)，要求
\[
                         K_x[a]=1\qquad(a\in\mathcal A_x).
\]
记 \(N=|Z|>0\)，\(W(w)=\sum_{y\in Z}w_yK_y\)。对任意严格正的 \(w\)，
\[
         \sum_x\ \max_{a\in\mathcal A_x}\frac{w_x}{W(w)[a]}
                  \le \operatorname{rank}W(w)\le r.                \tag{1}
\]
事实上，所有 \(K_x\) 均消去 \(W(w)\) 的核。限制到核的正交补，分式不超过
\(W^{-1/2}w_x K_x W^{-1/2}\) 的最大特征值，再以迹控制。各项迹之和正好是该正交补的维数。还可以对每行选择非零半正定矩阵 \(T_x\)，以 \(\operatorname{tr}(K_y T_x)\) 为该检验在行 \(y\) 的能量，按本行能量归一。作谱分解或用同一迹比较就有 (1)。

**共同分布与谱半径。** 取 \(B_{xy}=K_y[a_x]\)（\(x\ne y\)），\(B_{xx}=0\)。有
\[
 \min_{a_x\in\mathcal A_x}\rho(B)
 =\max_{\mu\in\Delta_Z}\
    \min_{\substack{x:\ \mu_x>0\\a\in\mathcal A_x}}
          \frac{\sum_{y\ne x}\mu_yK_y[a]}{\mu_x}
 \ \ge\ \frac Nr-1 .                                               \tag{2}
\]
这里左端同时选每一行的检验。为核对无限候选的量词，设
\(F_x(w)=\min_{a\in\mathcal A_x}W(w)[a]\)。在概率单纯形上各函数连续，且 \(w_x\le F_x(w)\le C\)，上界由有限行和紧性给出。对 \(F+\epsilon\mathbf 1\) 归一后取不动点，得 \(w>0\)、\(F(w)+\epsilon\mathbf1=\lambda w\)。由 (1) 知 \(N/\lambda\le r\)。取达到各最小值的检验，则 \(Bw\le(\lambda-1)w\)。令 \(\epsilon\downarrow0\)，沿子列 \(w\to\mu,\lambda\to\lambda_*\)，有 \(F(\mu)=\lambda_*\mu\)。因此左端不超过 \(\lambda_*-1\)，右端至少为这个值。反向不等式由任意分布给出的逐项 \(B\mu\ge t\mu\) 得出。矩阵选择的最小值由紧性及谱半径连续性达到。没有使用不可约性。

特别地，若每行允许某个子空间 \(V_x\) 上的全部方向，且 \(K_x\) 在 \(V_x\) 上正定，取其单位椭球面作候选，则存在**同一份** \(\mu\) 满足
\[
        \left.\sum_{y\ne x}\mu_yK_y\right|_{V_x}
            \succeq (N/r-1)\mu_x\, K_x|_{V_x}\quad(x\in Z).        \tag{3}
\]
把右边系数 \(N/r-1\) 换成任意 \(t\ge0\)，这些线性矩阵不等式连同概率约束恰好检验 (2) 左端是否至少为 \(t\)。若允许全部非零能量方向而本行只有半正定，需另作核的处理，本文只用上述正定情形。

## 2　原混合对可以直接用平方

仍用 38ig 的 \(S^+,P_x,\delta_v(x)>0\)，令 \(V=\mathbf1^\perp\subset\mathbb R^{S^+}\)，\(r=s_+-1\)。对每行设
\[
 G_y(u,v)=\frac{4\delta_u(y)\delta_v(y)}
                  {(\delta_u(y)+\delta_v(y))^2},
 \qquad
 b_y(u,v)=1-G_y(u,v)
       =\left(\frac{\delta_u(y)-\delta_v(y)}
                    {\delta_u(y)+\delta_v(y)}\right)^2 .
\]
\(G_y\) 是单位向量的 Gram 矩阵。正数 \(a\) 对应 \(L^2(0,\infty;dt)\) 中的 \(2a\sqrt t\,e^{-at}\)，直接积分即得。取 \(K_y=G_y|_V\)，一对列 \(e=(u,v)\) 对应
\[
       a_{x,e}=\frac{\mathbf e_u-\mathbf e_v}{\sqrt{2b_x(e)}} .
\]
由 38ig (1)，\(b_x(e)\ge\beta_R=(R/(2+R))^2\) 对 \(e\in P_x\) 成立，且 \(K_y[a_{x,e}]=b_y(e)/b_x(e)\)。故同一份分布满足
\[
   \sum_{y\ne x}\mu_y b_y(e)
          \ge (N/r-1)\mu_x b_x(e) \qquad(x\in Z,\ e\in P_x).        \tag{4}
\]
当 \(N>r\) 时，\(\max\mu_x\le [1+\beta_R(N/r-1)]^{-1}\)。

写 \(L=\log(1+R)\)、\(d_y(e)=\min(1,|\log(\delta_u(y)/\delta_v(y))|/L)\)。
因为 \(b_y(e)=\tanh^2(|\log(\delta_u(y)/\delta_v(y))|/2)\)，
\[
         \beta_R d_y(e)^2\le b_y(e)\le
                    \max(1,L^2/4)d_y(e)^2 .                       \tag{5}
\]
下界用 \(\tanh\) 在正半轴上的凹性，上界用 \(\tanh z\le\min(1,z)\)。因此若完整 2b 失败，在 38ig 的任意非空 \(Z\) 上，逐行任意选对后的零对角矩阵都满足
\[
 \boxed{\quad
 \rho\big((\mathbf1_{x\ne y}d_y(e_x)^2)_{x,y}\big)
       \ge \frac{\beta_R}{\max(1,L^2/4)}
                    \left(\frac{N}{s_+-1}-1\right).\quad}           \tag{6}
\]
这是逐项平方，不能用原矩阵的矩阵平方代替。平方函数不保三角不等式，(6) 的依据是 (1)。[38ig §4](38ig_unique_mixed_pairs_and_cross_row_mass.md) 的单行充分条件因而只需控制平方和。对 \(N-1\) 项全取 \(N^{-1/2}\) 的抽象非对角矩阵，逐项平方使谱半径由 \((N-1)/\sqrt N\) 降到 \((N-1)/N\)。这个例子只比较两种要求。

## 3　允许联合消去

同一套行特征上，还可令 \(V_x\) 由一批候选列上的零和向量组成。若该批在 \(x\) 上有互异的正余量，则 \(K_x|_{V_x}\) 正定。确实，不同衰减率的指数函数线性独立，按最小衰减率依次取无穷远极限即可。由 (3)，对所有这类向量同时有
\[
  \sum_{y\ne x}\mu_y
      \left\|\sum_v a_v\,2\delta_v(y)\sqrt t\,e^{-\delta_v(y)t}
               \right\|_2^2
  \ \ge\ (N/r-1)\mu_x
      \left\|\sum_v a_v\,2\delta_v(x)\sqrt t\,e^{-\delta_v(x)t}
               \right\|_2^2 .
\]
即便没有互异性，也可只选任意具有正本行能量的有限批方向。每次扩大候选或改变整套特征后，保证存在的分布可以变化。给定特征后才可对同一分布任意选方向。

下一篇换用真实椭圆隐式式在同一左锚的值和导数，令任意多列在本行有可量化的分离，并给出可在所有外行同时消去的多项式空间。这里只得到更宽的充分条件，尚无 (6) 左端的普遍常数上界。
