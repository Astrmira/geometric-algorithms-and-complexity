module

public import EpsNetsAnalysis.Transversals.Fan.Hull
public import EpsNetsAnalysis.Transversals.Vander.Origin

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

open Vander
variable {o s : ℝ}


theorem corner (h : Solid F) (a : V p ∈ Set.Icc F.L F.R) (d : Y q ∈ Set.Icc F.C F.D)
    (g : ¬far F (V p)) (j : ¬far F.turn (Y q)) : F.P.eval (V p)+F.Q.eval (Y q)<0 := by
  have x := show V p < F.L+fraction b*(F.R-F.L) from not_le.mp g
  have e := (front_growth F.dp F.first).corner (sub_nonneg.mpr h.hor)
    (sub_nonneg.mpr a.1) (by linarith only [x])
  have u : Y q < F.C+fraction b*(F.D-F.C) := not_le.mp j
  have r := (front_growth F.dq F.second).corner (sub_nonneg.mpr h.ver)
    (sub_nonneg.mpr d.1) (by linarith only [u])
  rw [front_eval,front_eval,show F.L+(V p-F.L)=V p by ring,show F.L+(F.R-F.L)=F.R by ring] at e
  rw [front_eval,front_eval,show F.C+(Y q-F.C)=Y q by ring,show F.C+(F.D-F.C)=F.D by ring] at r
  have t : F.P.eval F.L ≤ F.P.eval F.R :=
    F.first.monotoneOn ⟨le_rfl,h.hor⟩ ⟨h.hor,le_rfl⟩ h.hor
  linarith only [h.right,h.top,r,e,t]

theorem root {y₀ : ℝ} (h : Solid F) (m : o ∈ Set.Icc F.L F.R) (u : y₀ ∈ Set.Icc F.C F.D)
    (e : 0 < F.P.eval o+F.Q.eval y₀) : ∃ s,Origin F o s := by
  have l : F.P.eval o ≤ F.P.eval F.R :=
    F.first.monotoneOn m ⟨h.hor,le_rfl⟩ m.2
  have w : F.P.eval o+F.Q.eval F.C < 0 := by linarith only [l,h.right]
  have c : Continuous (fun x => F.P.eval o+F.Q.eval x) :=
    continuous_const.add F.Q.differentiable.continuous
  obtain ⟨s,v,z⟩ := intermediate_value_Icc u.1 c.continuousOn
    (show (0:ℝ) ∈ Set.Icc _ _ from ⟨w.le,e.le⟩)
  exact ⟨s,m,⟨v.1,v.2.trans u.2⟩,z⟩

end
end EpsNets3D.Transversals.Fan
