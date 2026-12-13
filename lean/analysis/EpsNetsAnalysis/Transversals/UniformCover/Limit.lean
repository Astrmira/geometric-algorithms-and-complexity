module

public import EpsNetsAnalysis.Transversals.UniformCover.Edge

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

open Filter Topology

theorem shifted_limit (x y z : ℝ) :
    Tendsto (fun n : ℕ => z * (n+x) / (n+y)) atTop (𝓝 z) := by
  have f : Tendsto (fun n : ℕ => (n:ℝ)+y) atTop atTop :=
    tendsto_atTop.2 fun b => by
      filter_upwards [(tendsto_natCast_atTop_atTop (R:=ℝ)).eventually
        (eventually_ge_atTop (b-y))] with n h
      exact sub_le_iff_le_add.mp h
  have e : Tendsto (fun n : ℕ => z + z*(x-y) / (n+y)) atTop (𝓝 z) := by
    simpa using (tendsto_const_nhds (x:=z)).add (f.const_div_atTop (z*(x-y)))
  refine e.congr' ?_
  filter_upwards [f.eventually (eventually_gt_atTop (0:ℝ))] with n h
  have l : (n:ℝ)+y ≠ 0 := ne_of_gt h
  field_simp
  ring

theorem gap_limit (a : 2 ≤ k) :
    Tendsto (fun n => sGap (Complete (Fin n) k)) atTop (𝓝 ((k:ℝ)-1)) := by
  refine (shifted_limit (1-(k:ℝ)) (-1) (k-1)).congr' ?_
  filter_upwards [eventually_gt_atTop k,
    (tendsto_natCast_atTop_atTop (R:=ℝ)).eventually (eventually_gt_atTop (crossing k))] with n b c
  obtain ⟨o,_,_,g⟩ := piecewise a (I:=Fin n) (by rwa [Fintype.card_fin])
  rw [sGap,o,g,Fintype.card_fin,ite_eq_right (not_le.mpr c),Nat.cast_add,Nat.cast_one,
    Nat.cast_sub b.le,div_div_eq_mul_div]
  ring

end
end EpsNets3D.Transversals.Uniform
