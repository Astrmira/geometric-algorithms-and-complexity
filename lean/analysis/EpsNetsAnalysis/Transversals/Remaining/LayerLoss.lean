module

public import EpsNetsAnalysis.Transversals.Remaining.LayerWelzl
public import EpsNetsAnalysis.Transversals.Remaining.LayerSurvivors
public import EpsNetsAnalysis.Transversals.Remaining.LayerG7

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def loss (m : ℕ) (e : ℕ → ℝ) (r : ℕ) :=
  ∑ j ∈ range (r+1), ((cap m j:ℝ)-e j)

def factor2 (j : ℕ) : ℝ := 2 / (((j+1)*(j+2):ℕ):ℝ)
def charge2 (m : ℕ) (e : ℕ → ℝ) (r : ℕ) :=
  e r - cap m r + ∑ j ∈ range (r+1), factor2 j * loss m e j

theorem cap_real (m j : ℕ) (e : j+2 ≤ m) :
    (cap m j:ℝ) = 2*((j:ℝ)+1)*((m:ℝ)-j-2) := by
  rw [cap,Nat.cast_mul,Nat.cast_sub (by omega : 2 ≤ m-j),Nat.cast_sub (by omega : j ≤ m)]
  push_cast;rfl

theorem cap_minus {n : ℕ} (l : 2*r+4 ≤ n) (u : n ≤ m) :
    (∑ j ∈ range (r+1), (cap m j:ℝ)) - (∑ j ∈ range (r+1), (cap n j:ℝ)) =
    ((r:ℝ)+1)*(r+2)*((m:ℝ)-n) := by
  rw [← sum_sub_distrib]
  refine Eq.trans (b:=∑ j ∈ range (r+1), ((j:ℝ)+1)*(2*((m:ℝ)-n))) ?_ ?_
  · refine sum_congr rfl fun j e => ?_
    have h := mem_range.mp e
    rw [cap_real m j (by omega),cap_real n j (by omega)]
    ring
  rw [← sum_mul,triangle_total]
  push_cast;ring

theorem Welzl3.loss_le (wel : Welzl3) (g : General v univ) (b : Selector v)
    (l : 2*r+4 ≤ Fintype.card A) :
    ((r:ℝ)+1)*(r+2)*((Fintype.card A:ℝ)-(visible v r).card) ≤
    loss (Fintype.card A) (facets b id) r := by
  have h := enough_visible g l
  have z := (trim_layers g b r).trans (wel v g b _ r h)
  rw [← cap_minus h (card_le_univ _),loss,sum_sub_distrib]
  exact sub_le_sub_left z _

theorem Welzl3.loss_nn (wel : Welzl3) (g : General v univ) (b : Selector v)
    (l : 2*r+4 ≤ Fintype.card A) : 0 ≤ loss (Fintype.card A) (facets b id) r :=
  le_trans (mul_nonneg (by positivity)
    (sub_nonneg.mpr (Nat.cast_le.mpr (card_le_univ _)))) (wel.loss_le g b l)

theorem Welzl3.weight_bound (wel : Welzl3) (g : General v univ) (b : Selector v)
    (l : 2*r+4 ≤ Fintype.card A) :
    2*((Fintype.card A:ℝ)-(visible v r).card) ≤
    factor2 r * loss (Fintype.card A) (facets b id) r := by
  apply le_trans _ (mul_le_mul_of_nonneg_left (wel.loss_le g b l)
    (show 0 ≤ factor2 r by unfold factor2;positivity))
  apply le_of_eq
  unfold factor2
  push_cast
  field_simp

theorem Welzl3.charge_nn (wel : Welzl3) (g : General v univ) (b : Selector v)
    (l : 2*r+4 ≤ Fintype.card A) : 0 ≤ charge2 (Fintype.card A) (facets b id) r := by
  have y := sum_le_sum (s:=range (r+1)) fun j m =>
    wel.weight_bound g b (r:=j) (by have := mem_range.mp m;omega)
  rw [← mul_sum,sum_sub_distrib,sum_const,card_range,nsmul_eq_mul] at y
  push_cast at y
  have e := G7 g b r l
  rw [charge2,cap_real _ r (by omega)]
  linarith

end
end EpsNets3D.Transversals.Records
