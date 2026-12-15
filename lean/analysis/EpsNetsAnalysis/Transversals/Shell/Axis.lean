module

public import EpsNetsAnalysis.Transversals.Shell.Height
public import EpsNetsAnalysis.Transversals.Ladder.Frequency

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}


def start (b : ℕ) (l : ℤ) (i : ℕ) := l-width b i
def rough (b : ℕ) (l : ℤ) (i : ℕ) := l-8*width b i
def deep (b : ℕ) (l : ℤ) (i : ℕ) := l-512*width b i

theorem stretch (b i : ℕ) : 0 ≤ width b i := by unfold width;positivity

theorem growing (b : ℕ) : Monotone (width b) := by
  intro i j e
  exact mul_le_mul_of_nonneg_left (pow_le_pow_right₀ (by norm_num) e) (Int.natCast_nonneg b)

theorem double (b i j : ℕ) : width b (i+j) = 2^j*width b i := by
  unfold width;rw [pow_add];ring

theorem clock (b : ℕ) (l : ℤ) : Shift (rough b l) (deep b l) 6 := by
  intro i j e
  have g := growing b e
  rw [double] at g
  unfold rough deep
  norm_num at g
  omega

theorem short (b : ℕ) (l : ℤ) : Shift (start b l) (deep b l) 9 := by
  intro i j e
  have g := growing b e
  rw [double] at g
  unfold start deep
  norm_num at g
  omega

theorem mesh (X : Finset I) (Y g : I → ℝ) (σ τ : Bool) (b : ℕ) (l : ℤ) :
    Cross.Mesh X (row σ (rough b l) Y) (col τ g) (row σ (deep b l) Y) (thin τ g) := by
  apply Ladder.mesh
  · intro i j e
    unfold rough
    have q := growing b e
    omega
  intro i
  unfold rough deep
  have q := stretch b i
  omega

def index (b : ℕ) (ξ : ℤ) (t : ℝ) := ξ-height b t

def close (b : ℕ) (ξ : ℤ) (t : ℝ) (i : ℕ) (ι : ℤ) :=
  start b (index b ξ t) i ≤ ι ∧ ι ≤ index b ξ t

def size (b : ℕ) (ξ : ℤ) (x : ℝ) := step (index b ξ x-b)

theorem fine (p : 0 < b) (u : Wide t i x) (r : ι ≤ index b ξ t) :
    16*step (deep b ι i) ≤ size b ξ x := by
  have a := bounds p u
  have v := large b i
  have q : deep b ι i+4 ≤ index b ξ x-b := by
    unfold deep index at *
    omega
  rw [show 16*step (deep b ι i)=step (deep b ι i+4) by
    rw [add];norm_num [step];ring]
  exact moves q

theorem distant (p : 0 < b) (u : Wide t i x)
    (r : start b (index b ξ t) i ≤ ι) :
    4*step (index b ξ x+b) ≤ step (rough b ι i) := by
  have a := bounds p u
  have v := large b i
  have q : index b ξ x+b+2 ≤ rough b ι i := by
    unfold start at r
    unfold rough
    unfold index at *
    omega
  rw [show 4*step (index b ξ x+b)=step (index b ξ x+b+2) by
    rw [add _ 2];norm_num [step];ring]
  exact moves q

end
end EpsNets3D.Transversals.Shell
