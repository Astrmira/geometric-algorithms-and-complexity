module

public import EpsNetsAnalysis.Transversals.LiftFive.Six
public import Mathlib.Tactic.FunProp

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}


open Filter Topology

def plane (a b : ℝ) : V := ![b^2,2*a*b,a^2,-2*b,-2*a,1]

theorem plane_dot (x y a b t : ℝ) :
    lift t x y ⬝ᵥ plane a b = (y-(a*x+b))^2+2*t*Real.sqrt x*(y-(a*x+b)) := by
  rw [lift_dot]
  simp [plane]
  ring

def Contact (P : I → V) (s : Finset I) (v : V) :=
  ∀ i,0 ≤ P i ⬝ᵥ v ∧ (P i ⬝ᵥ v=0 ↔ i ∈ s)

def Retain (X Y : I → ℝ) (t : ℝ) (s : Finset I) :=
  CommonLine X Y s → ∃ v : V,v 5=1 ∧ Contact (fun i => lift t (X i) (Y i)) s v

theorem one_site {x y a b : ℝ} :
    ∀ᶠ t : ℝ in 𝓝 0, 0 ≤ lift t x y ⬝ᵥ plane a b ∧
      (lift t x y ⬝ᵥ plane a b=0 ↔ y=a*x+b) := by
  by_cases g : y=a*x+b
  · exact Eventually.of_forall (fun t => by simp [plane_dot,g])
  have h : ContinuousAt (fun t : ℝ => (y-(a*x+b))^2+2*t*Real.sqrt x*(y-(a*x+b))) 0 :=
    by fun_prop
  have j := continuousAt_const.eventually_lt h
    (show 0 < (y-(a*x+b))^2+2*(0:ℝ)*Real.sqrt x*(y-(a*x+b)) by
      simpa using sq_pos_of_ne_zero (sub_ne_zero.mpr g))
  filter_upwards [j] with t z
  rw [plane_dot]
  exact ⟨z.le,iff_of_false z.ne' g⟩

theorem supports [Fintype I] (X Y : I → ℝ) (K : Subfield ℝ) :
    ∃ t ∈ K,0 < t ∧ ∀ s,Retain X Y t s := by
  have e : ∀ᶠ t in 𝓝 0,∀ s,Retain X Y t s := by
    apply eventually_all.mpr
    intro s
    by_cases m : CommonLine X Y s
    · obtain ⟨a,b,g⟩ := m
      have z := eventually_all.mpr (fun i => one_site (x:=X i) (y:=Y i) (a:=a) (b:=b))
      filter_upwards [z] with t p
      exact fun _ => ⟨plane a b,rfl,fun i => ⟨(p i).1,(p i).2.trans (g i).symm⟩⟩
    exact Eventually.of_forall fun _ v => (m v).elim
  obtain ⟨η,u,h⟩ := Metric.eventually_nhds_iff.mp e
  obtain ⟨q,a,b⟩ := exists_rat_btwn u
  exact ⟨q,SubfieldClass.ratCast_mem _ _,a,h (by rw [Real.dist_eq,sub_zero,abs_of_pos a];exact b)⟩

end
end EpsNets3D.Transversals.LiftFive
