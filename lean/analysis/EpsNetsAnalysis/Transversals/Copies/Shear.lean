module

public import EpsNetsAnalysis.Transversals.Copies.Rail

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable (A : Rail I) {a b p q D : ℝ}


/-- 块中心用实数 a 表示，p 是该块的竖直偏差。 -/
def shifted (a p : ℝ) (i : I) : Form V :=
  A.P i + a • A.w + (a^2+p+2*a*A.P i A.h) • A.v

theorem shifted_eval (a p : ℝ) (i : I) (x : V) :
    shifted A a p i x=A.P i x+a*A.w x+(a^2+p+2*a*A.P i A.h)*A.v x := rfl

@[simp] theorem shifted_unit (a p : ℝ) (i : I) : shifted A a p i c0=1 := by
  rw [shifted_eval,A.unit,A.w0,A.v0]
  ring

def pull (a : ℝ) (x : V) := x+(2*a*A.v x) • A.h

theorem pull_eval (a p : ℝ) (i : I) (x : V) :
    shifted A a p i x=A.P i (pull A a x)+(a*A.w x+(a^2+p)*A.v x) := by
  rw [shifted_eval,pull,map_add,map_smul,smul_eq_mul]
  ring

def restore (a p : ℝ) (x : V) :=
  x-(2*a*A.v x) • A.h-(a*A.w x+(p-a^2)*A.v x) • c0

@[simp] theorem restore_v (a p : ℝ) (x : V) : A.v (restore A a p x)=A.v x := by
  simp [restore,A.vh,A.v0]

theorem restore_w (a p : ℝ) (x : V) :
    A.w (restore A a p x)=A.w x-2*a*A.v x := by
  simp [restore,A.wh,A.w0]

theorem score (a b p q : ℝ) (i : I) (x : V) :
    shifted A b q i (restore A a p x) =
      A.P i x+(b-a)*(A.w x+2*A.P i A.h*A.v x)+((b-a)^2+q-p)*A.v x := by
  rw [shifted_eval,restore_v,restore_w]
  simp only [restore,map_sub,map_smul,smul_eq_mul,A.unit i]
  ring

@[simp] theorem local_score (a p : ℝ) (i : I) (x : V) :
    shifted A a p i (restore A a p x)=A.P i x := by
  rw [score]
  ring

def within (a p : ℝ) (x : V) := pull A a x+(a*A.w x+(a^2+p)*A.v x) • c0

theorem within_eval (a p : ℝ) (i : I) (x : V) :
    A.P i (within A a p x)=shifted A a p i x := by
  rw [pull_eval,within,map_add,map_smul,A.unit,smul_eq_mul,mul_one]

theorem back (a p : ℝ) (x : V) : restore A a p (within A a p x)=x := by
  have u : A.v (within A a p x)=A.v x := by simp [within,pull,A.vh,A.v0]
  have w : A.w (within A a p x)=A.w x+2*a*A.v x := by simp [within,pull,A.wh,A.w0]
  rw [restore,u,w]
  rw [show a*(A.w x+2*a*A.v x)+(p-a^2)*A.v x=a*A.w x+(a^2+p)*A.v x by ring]
  rw [within,pull]
  abel

end
end EpsNets3D.Transversals.Copies
