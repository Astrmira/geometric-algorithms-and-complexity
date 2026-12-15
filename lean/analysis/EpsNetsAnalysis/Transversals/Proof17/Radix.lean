module

public import EpsNetsAnalysis.Transversals.Proof17.Arms

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem cell_data (l : 0 ≤ x) (r : x ≤ 1) (i : ℕ) :
    (leadCode i).val x = lead (((i:ℝ)+x)/80) ∧ (restCode i).val x = rest (((i:ℝ)+x)/80) := by
  obtain ⟨a,b⟩ := panel_values (L:=row0) (by decide) l r i 10000
  obtain ⟨c,d⟩ := panel_values (L:=row1) (by decide) l r i 10001
  obtain ⟨e,g⟩ := panel_values (L:=row2) (by decide) l r i 10000
  simp only [leadCode,restCode,val_add,val_sub,val_mul,val_frac,val_const,val_pow,
    val_tail,val_direct,val_c,val_d,Nat.cast_ofNat,Nat.cast_one,a,b,c,d,e,g,lead,rest,f0,f1,f2]
  exact ⟨by ring,trivial⟩

theorem poly_val (p : Piece) (n : ℕ) (x : ℝ) :
    (polyExp p n).val x = ∑ j ∈ range n, (p.val x)^j/(j.factorial:ℝ) := by
  induction n with
  | zero => simp [polyExp]
  | succ n h =>
    rw [polyExp,val_add,val_mul,val_frac,val_pow,h,sum_range_succ,Nat.cast_one]
    ring

theorem lower_exp (p : Piece) (a : 0 ≤ p.val x) :
    (loCode p).val x ≤ exp (splitL*p.val x) := by
  rw [loCode,poly_val,val_mul,val_d]
  exact sum_le_exp_of_nonneg (by unfold splitL;positivity) _

theorem upper_exp (p : Piece) (a : 0 ≤ p.val x) (b : p.val x ≤ 2) :
    exp ((splitL-startL)*p.val x) ≤ (hiCode p).val x := by
  let u := 3/10*p.val x
  have w : (splitL-startL)*p.val x = (4:ℕ)*u := by unfold splitL startL u;push_cast;ring
  rw [w,exp_nat_mul,hiCode,val_pow,val_add,poly_val,val_mul x (_^9) _,val_pow,val_frac x 10]
  have k : (frac 3 10 * p).val x = u := by simp [u]
  rw [k,Nat.cast_mul]
  apply pow_le_pow_left₀ (exp_pos u).le
  refine (exp_bound' (x:=u) (by unfold u;positivity) (by unfold u;linarith) (by decide : 0 < 9)).trans_eq ?_
  push_cast
  ring

end
end EpsNets3D.Transversals.Records.Large
