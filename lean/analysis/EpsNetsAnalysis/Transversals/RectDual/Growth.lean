module

public import EpsNetsAnalysis.Transversals.RectDual.Rectangle

@[expose] public section

namespace EpsNets3D.Transversals.RectDual
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Multi Real
variable {α ρ : Type} {R : ρ → α → Prop} {N r m n d k : ℕ} {t : ℝ}


open Filter Topology
variable {a b η : ℝ}

theorem growth (l : 0 < a) (g : a < b) (h : b < 1) (u : 0 < η) (v : η < 1) :
    Tendsto (fun N : ℕ => log (count a b η N)/log (log N)) atTop (𝓝 1) := by
  obtain ⟨c,d,e⟩ := rectangle l g h u v
  let A := 1+1/log (1/η)
  have j := log_price u v
  have a0 : 0 < A := by unfold A;positivity
  have m : Tendsto (fun N : ℕ => log (log N)) atTop atTop :=
    tendsto_log_atTop.comp Switch.large_log
  have t : Tendsto (fun x : ℝ => log x / x) atTop (𝓝 0) :=
    isLittleO_log_id_atTop.tendsto_div_nhds_zero
  have r := (((tendsto_const_nhds (x:=log c)).div_atTop m).add_const (1:ℝ)).sub
    ((t.comp m).const_mul (2:ℝ))
  have s := ((tendsto_const_nhds (x:=log A)).div_atTop m).add_const (1:ℝ)
  rw [zero_add,mul_zero,sub_zero] at r
  rw [zero_add] at s
  apply tendsto_of_tendsto_of_tendsto_of_le_of_le' r s
  · filter_upwards [e,regular l g h] with N x y
    have w : 0 < log N := by linarith [y.large]
    have z : 0 < log (log N) := by linarith [y.twice]
    have q := log_le_log (by positivity) x.1
    rw [log_mul d.ne' (by positivity),log_div w.ne' (by positivity),log_pow,Nat.cast_ofNat] at q
    simp only [Function.comp_apply]
    apply le_trans _ (div_le_div_of_nonneg_right q z.le)
    apply le_of_eq
    field_simp
    ring
  filter_upwards [e,regular l g h] with N x y
  have w : 0 < log N := by linarith [y.large]
  have z : 0 < log (log N) := by linarith [y.twice]
  have k : (0:ℝ) < count a b η N := lt_of_lt_of_le (by positivity) x.1
  have bnd : (count a b η N:ℝ) ≤ A*log N :=
    (Nat.cast_le.mpr x.2).trans (level_bound u v y.large)
  have q := log_le_log k bnd
  rw [log_mul a0.ne' w.ne'] at q
  apply (div_le_div_of_nonneg_right q z.le).trans_eq
  rw [add_div,div_self z.ne']

end
end EpsNets3D.Transversals.RectDual
