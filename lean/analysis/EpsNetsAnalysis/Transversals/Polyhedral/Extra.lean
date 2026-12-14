module

public import EpsNetsAnalysis.Transversals.Polyhedral.Fit

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]

variable {P : I → Form E} {s u : Finset I} {i : I} {x y c : E} {d : ℕ}


def joint (P : I → Form E) (Z : I → Form F) : I → Form (E × F) :=
  fun i => (P i).coprod (Z i)

@[simp] theorem joint_eval (Z : I → Form F) (a : E × F) :
    joint P Z i a=P i a.1+Z i a.2 := rfl

abbrev Aux (r : ℕ) := Fin r → ℝ

def tail (r : ℕ) : Aux (r+1) →ₗ[ℝ] Aux r :=
  LinearMap.pi fun i => LinearMap.proj i.succ

/-- 所有标号共享同一组新坐标。每加一列，允许任意插值的点数上升一。 -/
theorem columns [Fintype I] (a : Spread P d) (r : ℕ) :
    ∃ Z : I → Form (Aux r),Spread (joint P Z) (d+r) := by
  induction r with
  | zero =>
    refine ⟨0,fun s h y => ?_⟩
    obtain ⟨x,g⟩ := a s h y
    exact ⟨(x,0),fun i t => by simp [g i t]⟩
  | succ r ih =>
    obtain ⟨Z,p⟩ := ih
    obtain ⟨z,b⟩ := augment p
    let W (i : I) : Form (Aux (r+1)) :=
      (Z i).comp (tail r) + z i • LinearMap.proj 0
    refine ⟨W,fun s h y => ?_⟩
    obtain ⟨⟨⟨x,u⟩,v⟩,g⟩ := b s h y
    let w : Aux (r+1) := Fin.cons v u
    have t : tail r w = u := by
      funext i
      change (Fin.cons v u : Aux (r+1)) i.succ = u i
      simp
    refine ⟨(x,w),fun i l => ?_⟩
    change P i x+(Z i (tail r w)+z i*w 0)=y i
    rw [t,← add_assoc]
    exact g i l

end
end EpsNets3D.Transversals.Polyhedral
