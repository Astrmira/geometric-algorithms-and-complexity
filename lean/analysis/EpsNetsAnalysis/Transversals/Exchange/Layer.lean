module

public import EpsNetsAnalysis.Transversals.Exchange.Connect

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A : Type} [Fintype A]

def count (z : A → Bool) : ℝ := ∑ i, obs (z i)

theorem count_pos (z : A → Bool) : 0 ≤ count z :=
  sum_nonneg (fun _ _ => by unfold obs;split <;> norm_num)

theorem count_card (z : A → Bool) : count z = (#{i | z i = true}:ℕ) := by
  unfold count obs
  rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one]

def fault (Z : Zone n l) (z : Layer H n → Bool) : ℝ :=
  if fails Z z then 4*(l:ℝ)*H^2 else 0

theorem fault_pos (Z : Zone n l) (z : Layer H n → Bool) :
    0 ≤ fault Z z := by unfold fault;split <;> positivity

theorem one_zone (Z : Zone n l) (c : Ink H n) (s : Scores H n) (k : ℕ)
    (h : ∀ i, rich (active c) i) (w : stocked Z (active c) k) :
    (4*(l:ℝ)*H^2)*k ≤ k*fault Z (flag c) +
      64*H*(∑ j ∈ Z.span, sliceCost c s k j) := by
  unfold fault
  split
  · have v : 0 ≤ ∑ j ∈ Z.span, sliceCost c s k j := sum_nonneg fun _ _ => slice_pos ..
    linarith only [mul_nonneg (Nat.cast_nonneg (α:=ℝ) H) v]
  next u =>
    linarith only [mul_le_mul_of_nonneg_left (zone_cost Z c s h w u)
      (Nat.cast_nonneg (α:=ℝ) H)]

theorem total_fee (c : Ink H n) (s : Scores H n) (k : ℕ) :
    ∑ j, sliceCost c s k j = k*count (flag c) + (slide H n).earned c s := by
  have a : ∑ j, sliceCost c s k j = ∑ x, fee c s k x := by
    simp only [sliceCost,Fintype.sum_prod_type]
    exact sum_comm
  rw [a,count,Chip.earned,mul_sum,←sum_add_distrib]
  apply sum_congr rfl
  intro x _
  cases e : c x <;> simp [fee,obs,flag,e]

def layerLoss (e : m*(4*l)=n) (y : Layer H n → Bool) :=
  ∑ i, fault (boxes e i) y

theorem layer_cost (e : m*(4*l)=n) (c : Ink H n) (s : Scores H n) (k : ℕ)
    (h : ∀ i, rich (active c) i) (w : ∀ j,stocked (boxes e j) (active c) k) :
    (k:ℝ)*Fintype.card (Layer H n) ≤ k * layerLoss e (flag c) +
      64*H*(k*count (flag c) + (slide H n).earned c s) := by
  have a := sum_le_sum (s:=univ) fun i _ => one_zone (boxes e i) c s k h (w i)
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,sum_add_distrib,←mul_sum,←mul_sum] at a
  have b := sum_disjoint (J:=univ) (S:=fun i => (boxes e i).span) (boxes_disjoint e)
    (fun _ => subset_univ _) (f:=sliceCost c s k) (fun _ => slice_pos ..)
  rw [total_fee] at b
  have eq : (k:ℝ)*Fintype.card (Layer H n) = m*(4*(l:ℝ)*H^2*k) := by
    simp only [Layer,Fintype.card_prod,Fintype.card_fin,←e]
    push_cast
    ring
  rw [eq]
  exact a.trans (add_le_add le_rfl (mul_le_mul_of_nonneg_left b (by positivity)))

end
end EpsNets3D.Transversals.Exchange
