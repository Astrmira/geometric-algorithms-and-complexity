module

public import EpsNetsAnalysis.Transversals.Fan.Parts
public import EpsNetsAnalysis.Transversals.Fan.Panel

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Service Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}


variable [Fintype I] [DecidableEq I]

def wingFee (c : Design) (m b n H : ℕ) (w u : ℝ) :=
  flatFee m c.L c.M (w*5) u +
    (frontFee c m n (w*5) u+Vander.price c m b n (w*5)*(H+1))

theorem wing (e : Vander.Thick b n) (p : 0 < b)
    (fit : Fit c n N (w*5*(b*b)*2)) (y : 1 ≤ w) (dim : 4 ≤ m)
    (a : U.card ≤ N) (u₀ : 0 ≤ u) (u₁ : (c.L:ℝ)+1 ≤ exp u)
    (t : 0 < B) (l : N ≤ B^H) (r : (H+1:ℝ)*B ≤ exp u)
    (g : Vander.Spread U V c.D) (Y : I → ℝ) :
    Rate P (Wing U V Y b) c.L c.M w (wingFee c m b n H w u*U.card) := by
  have y₀ : 1 ≤ w*5 := by linarith
  have z : 0 < w*5 := zero_lt_one.trans_le y₀
  rw [wingFee,add_mul,add_mul]
  refine Rate.reduce (P:=P) (L:=c.L) (M:=c.M) (T:=parts U V Y B H n b) (h:=5) ?_ (zero_lt_one.trans_le y)
    (fun _ _ => wings e.pad (a.trans l) t)
  exact (Service.flat dim (a.trans fit.labels) z u₀ u₁ V Y).union
    ((front e.pos dim (a.trans fit.labels) z u₀ r V Y).union
      (back e p fit y₀ dim a g Y B H))

def pieceFee (c : Design) (m b n H : ℕ) (w u : ℝ) :=
  flatFee m c.L c.M (w*3) u+
    (wingFee c m b n H (w*3) u+wingFee c m b n H (w*3) u)

/-- 一块双单调乘积区域内所有查询的总成本。每个查询使用自己的两个多项式与区间。 -/
theorem piece (e : Vander.Thick b n) (p : 0 < b)
    (fit : Fit c n N (w*3*5*(b*b)*2)) (y : 1 ≤ w) (dim : 4 ≤ m)
    (a : U.card ≤ N) (u₀ : 0 ≤ u) (u₁ : (c.L:ℝ)+1 ≤ exp u)
    (t : 0 < B) (l : N ≤ B^H) (r : (H+1:ℝ)*B ≤ exp u)
    (g : Vander.Spread U V c.D) (h : Vander.Spread U Y c.D) :
    Rate P (Piece U V Y b) c.L c.M w (pieceFee c m b n H w u*U.card) := by
  rw [pieceFee,add_mul,add_mul]
  refine Rate.reduce (P:=P) (L:=c.L) (M:=c.M) (T:=directions U V Y b) (h:=3) ?_ (zero_lt_one.trans_le y) (fun _ _ => branch)
  have w₀ : 1 ≤ w*3 := by linarith
  exact (Service.flat dim (a.trans fit.labels) (zero_lt_one.trans_le w₀) u₀ u₁ V Y).union
    ((wing e p fit w₀ dim a u₀ u₁ t l r g Y).union
      (wing e p fit w₀ dim a u₀ u₁ t l r h V))

end
end EpsNets3D.Transversals.Fan
