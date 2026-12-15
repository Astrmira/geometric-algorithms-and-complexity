module

public import EpsNetsAnalysis.Transversals.Proof19.CapDensity

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

def ratio (q g : ℝ) (m : ℕ) :=
  ((integral m:ℝ)+g)/(3^m/q+g)

theorem ratio_limit {q : ℝ} (h : q ≠ 0) (g : ℝ) :
    Tendsto (ratio q g) atTop (𝓝 q) := by
  have z : Tendsto (fun m : ℕ => g/3^m) atTop (𝓝 0) :=
    tendsto_const_nhds.div_atTop (tendsto_pow_atTop_atTop_of_one_lt (by norm_num))
  have a := (all_limit.add z).div
    ((tendsto_const_nhds (x:=(1:ℝ)/q)).add z) (by simp [h])
  rw [show ((1:ℝ)+0)/(1/q+0) = q by simp] at a
  convert a using 1
  ext m
  change ratio q g m = ((integral m:ℝ)/3^m+g/3^m)/(1/q+g/3^m)
  rw [ratio,←add_div,show (1:ℝ)/q+g/3^m = (3^m/q+g)/3^m by field_simp]
  rw [div_div_div_cancel_right₀ (by positivity)]

open Tower Build

def spaceSize (m : ℕ) := Fintype.card (Core (Site m) (Line m))

theorem models (h : 0 < m) :
    (∃ k ≤ 6 + 7001*bits (spaceSize m + 2), ∃ x : Core (Site m) (Line m) → Space k,
      Whole x (Build.cap (spaceSize m + 2) 43) ∧ Valid x ∧
      opt (Eucl x) = integral m ∧ LevelOne (Eucl x) (3^m/3) ∧
      ∃ E, Relax (Eucl x) 1 true E ∧ E cost = 3^m/2) ∧
    ∃ f : Sites (Site m) (Line m) → ℝ × Space 7,
      Hyp.Configuration f ∧ opt (tests f) = integral m + 1 ∧
      LevelOne (tests f) (3^m/3+1) ∧
      ∃ E, Relax (tests f) 1 true E ∧ E cost = 3^m/2 + 1 := by
  have : Nonempty (Line m) := ⟨axial h 0⟩
  have c : spaceSize m + 2 = Fintype.card (Node (Site m) (Line m) Unit) := by
    simp [spaceSize,Node,Block]
  have u (j : Line m) : (req through j).card ≤ 3 := by rw [row,length]
  have v : 3 ≤ spaceSize m + 2 := by
    have a : 0 < spaceSize m := Fintype.card_pos
    omega
  have r := common m (p:=1/2) (by norm_num) (by norm_num)
  have b := price (Site m) (1/2)
  rw [size,Nat.cast_pow,Nat.cast_ofNat] at b
  constructor
  · obtain ⟨d,z,x,y,w,a⟩ := (frequency c u v).1
    refine ⟨d,z,x,y,w,?_⟩
    rw [a]
    obtain ⟨o,t⟩ := euclidean_value h
    rw [size,Nat.cast_pow,Nat.cast_ofNat] at t
    obtain ⟨E,p,k⟩ := core_moment r
    exact ⟨o,t,E,p,k.trans (by rw [b];ring)⟩
  obtain ⟨f,e⟩ := Curve.hyperbolic u (rows_injective m)
  obtain ⟨o,t⟩ := hyperbolic_value h e
  rw [size,Nat.cast_pow,Nat.cast_ofNat] at t
  obtain ⟨_,E,p,k⟩ := carried (feasible m) e r
  exact ⟨f,e.toConfiguration,o,t,E,p,k.trans (by rw [b];ring)⟩

end
end EpsNets3D.Transversals.Hard.Affine
