module

public import EpsNetsAnalysis.Transversals.Exchange.Prism
public import EpsNetsAnalysis.Transversals.Exchange.Transfer
public import EpsNetsAnalysis.Transversals.Exchange.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


abbrev Sheet (H : ℕ) := Layer H (lengthB H)
abbrev Cube (H : ℕ) := Fin (width H) × Sheet H
abbrev Turns (H : ℕ) := Wheels (Sheet H) (width H)

def thin (z : Cube H → Bool) :=
  ∀ i, count (row z i) ≤ 4*density H*width H

def rate (z : Cube H → Bool) (i : Sheet H) := 2*count (row z i)/width H

theorem rate_eq (g : 0 < H) (z : Cube H → Bool) (i : Sheet H) :
    (width H:ℝ)*rate z i = 2*count (row z i) := by
  have := width_pos g
  unfold rate
  field_simp

theorem rate_half (g : Scale H t) {z : Cube H → Bool} (h : thin z) (i : Sheet H) :
    rate z i ≤ 1/2 := by
  have a := g.nz
  have b := width_pos a
  rw [rate,div_le_iff₀ (by positivity)]
  have u : density H ≤ 1/16 := by
    rw [density, div_le_iff₀ (by positivity)]
    have r : (65536:ℝ) ≤ H := by exact_mod_cast g.big
    linarith only [r]
  linarith only [h i, mul_le_mul_of_nonneg_right u (Nat.cast_nonneg (α:=ℝ) (width H))]

theorem rate_ok (g : Scale H t) {z : Cube H → Bool} (h : thin z) (i : Sheet H) :
    0 ≤ rate z i ∧ rate z i ≤ 1 :=
  ⟨div_nonneg (mul_nonneg (by norm_num) (count_pos _)) (by positivity),
    (rate_half g h i).trans (by norm_num)⟩

variable {A B : Type} [Fintype A] [Fintype B]

theorem count_rows (z : A × B → Bool) : ∑ i,count (row z i) = count z := by
  simp only [count,row,Fintype.sum_prod_type]
  exact sum_comm

theorem rate_total (g : 0 < H) (z : Cube H → Bool) :
    (width H:ℝ)*(∑ i,rate z i) = 2*count z := by
  rw [mul_sum]
  simp only [rate_eq g,←mul_sum,count_rows]

def cost (k : ℕ) (π : Turns H) (z : Cube H → Bool) :=
  if h : Keys H k ∧ thin z then damage h.1.boxes_eq (spin π (row z)) else 0

theorem cost_pos (k : ℕ) (π : Turns H) (z : Cube H → Bool) : 0 ≤ cost k π z := by
  unfold cost
  split
  · exact sum_nonneg fun _ _ => sum_nonneg fun _ _ => fault_pos ..
  exact le_rfl

theorem volume_eq (H : ℕ) : Fintype.card (Cube H) = width H * Fintype.card (Sheet H) := by
  exact (Fintype.card_prod (Fin (width H)) (Sheet H)).trans
    (congrArg (fun v => v * Fintype.card (Sheet H)) (Fintype.card_fin _))

theorem volume (H : ℕ) : Fintype.card (Cube H) = 4*H^8 := by
  rw [volume_eq]
  change width H * Fintype.card (Fin H × Fin (lengthB H) × Fin H) = _
  rw [Fintype.card_prod,Fintype.card_prod,Fintype.card_fin,Fintype.card_fin]
  unfold width lengthB
  ring

theorem absorb_rate (g : Scale H t) (h : Keys H k) (z : Cube H → Bool) :
    (width H:ℝ)^Fintype.card (Sheet H) *
      exp (width H * (temp H k t * ((Fintype.card (Sheet H):ℝ)/16 +
        tax H k t * ∑ i,rate z i))) ≤
      exp (temp H k t * (Fintype.card (Cube H)/8 + 2*tax H k t * count z)) := by
  have l : 0 < (width H:ℝ) := by exact_mod_cast width_pos g.nz
  have a : log (width H) ≤ temp H k t * width H/16 := by
    rw [width,Nat.cast_pow]
    exact g.absorb h.1 h.2.1
  rw [←exp_log l,←exp_nat_mul,exp_log l,←exp_add,exp_le_exp]
  rw [volume_eq,Nat.cast_mul]
  linarith only [mul_le_mul_of_nonneg_left a (Nat.cast_nonneg (α:=ℝ) (Fintype.card (Sheet H))),
    congrArg (fun x => temp H k t * tax H k t * x) (rate_total g.nz z)]

def allowance (H k : ℕ) (t n r : ℝ) := n/8 + 2*tax H k t*r

theorem cost_avg (g : Scale H t) (h : Keys H k) (z : Cube H → Bool) :
    (Law.uniform (Turns H)).avg (fun π => exp (temp H k t * cost k π z)) ≤
      exp (temp H k t * allowance H k t (Fintype.card (Cube H)) (count z)) := by
  by_cases u : thin z
  · simp only [cost,dite_eq_left (And.intro h u)]
    apply le_trans (transfer (width_pos g.nz) (rate_ok g u) (row z)
      (rate_eq g.nz z) (hot_damage h.boxes_eq (temp_pos g.nz h.1 t).le)
      (fun _ => (exp_pos _).le))
    exact (mul_le_mul_of_nonneg_left
      (damage_avg h.boxes_eq (rate_ok g u) (rate_half g u) g.light h.1 g.pos _)
      (by positivity)).trans (absorb_rate g h z)
  simp only [cost,u,and_false,dite_false,mul_zero,exp_zero,Law.avg_const]
  apply one_le_exp_iff.mpr
  exact mul_nonneg (temp_pos g.nz h.1 _).le (add_nonneg (by positivity)
    (mul_nonneg (mul_nonneg (by norm_num) (tax_pos _ _ g.pos)) (count_pos _)))

end
end EpsNets3D.Transversals.Exchange
