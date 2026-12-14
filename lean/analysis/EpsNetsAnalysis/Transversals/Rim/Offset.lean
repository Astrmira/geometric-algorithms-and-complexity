module

public import EpsNetsAnalysis.Transversals.Shell.Interior

@[expose] public section

namespace EpsNets3D.Transversals.Rim
noncomputable section
open scoped Classical
open Finset

open Real Ladder Shell
variable {I J : Type} {X A S : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {σ τ : Bool}
  {g Y : I → ℝ} {p q : I} {f : I → ℕ} {K v : ℝ}


def depth (b : ℕ) := 2*b+7
def scale (b : ℕ) (ξ : ℤ) (x : ℝ) := index b ξ x-b-4
def parent (b : ℕ) (ξ : ℤ) (x : ℝ) := scale b ξ x + depth b
def mass (b : ℕ) (ξ : ℤ) (x : ℝ) := step (index b ξ x+b)
def count (b : ℕ) := 2^(depth b)
abbrev Offset (b : ℕ) := Bool × Fin (count b)

theorem count_pos (b : ℕ) : 0 < count b := by unfold count;positivity

theorem change (b : ℕ) (ξ : ℤ) (x : ℝ) : 16*step (scale b ξ x)=size b ξ x := by
  rw [size,show index b ξ x-b=scale b ξ x+4 by unfold scale;omega,add]
  norm_num [step]
  ring

theorem lift (b : ℕ) (ξ : ℤ) (x : ℝ) : step (parent b ξ x)=8*mass b ξ x := by
  rw [mass,show parent b ξ x=index b ξ x+b+3 by unfold parent scale depth;omega,add]
  norm_num [step]
  ring

def Gap (b : ℕ) (ξ : ℤ) (x a y : ℝ) :=
  size b ξ x < 16*(y-a) ∧ y-a ≤ mass b ξ x

def Same (b : ℕ) (ξ : ℤ) (σ : Bool) (x a y : ℝ) :=
  label σ (parent b ξ x) y=label σ (parent b ξ x) a

def Link (b : ℕ) (ξ : ℤ) (u : Offset b) (x a y : ℝ) :=
  label u.1 (scale b ξ x) y=label u.1 (scale b ξ x) a+(u.2.val:ℤ)+1

theorem Gap.high (h : Gap b ξ x a y) (σ : Bool) :
    label σ (scale b ξ x) a < label σ (scale b ξ x) y := by
  have u := h.1
  rw [←change] at u
  have r : a < y := by linarith only [u,Ladder.positive (scale b ξ x)]
  exact (increasing σ _ r.le).lt_of_ne fun e => by
    linarith only [u,distance e,neg_le_abs (a-y)]

theorem locate (h : Gap b ξ x a y) :
    ∃ u : Offset b,Same b ξ u.1 x a y ∧ Link b ξ u x a y := by
  have r : a < y := by linarith only [h.1,size_pos b ξ x]
  obtain ⟨σ,t⟩ := Ladder.choose r.le (i:=parent b ξ x) (by
    rw [lift];linarith only [r,h.2])
  obtain ⟨k,d⟩ := children σ (scale b ξ x) (label σ (parent b ξ x) a) (depth b)
  have v := (mem_Ico.mp (d y t.symm)).2
  have w := (mem_Ico.mp (d a rfl)).1
  have u := h.high σ
  let n := (label σ (scale b ξ x) y-label σ (scale b ξ x) a-1).toNat
  have e : n < count b := by
    have : (2:ℤ)^depth b=↑(count b) := by unfold count;push_cast;rfl
    unfold n
    omega
  refine ⟨(σ,⟨n,e⟩),t.symm,?_⟩
  change label σ _ y=label σ _ a+(n:ℤ)+1
  unfold n
  omega

end
end EpsNets3D.Transversals.Rim
