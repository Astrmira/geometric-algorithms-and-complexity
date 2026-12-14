module

public import EpsNetsAnalysis.Transversals.Wire.Chain
public import EpsNetsAnalysis.Transversals.Switch.Guarantee

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

/-- 只传递分数的置换位。沿原标签的出口前进时没有额外命中。 -/
def shuffle (π : Equiv.Perm (Fin q)) : Chip (Fin q) where
  move := π
  hit x y := univ.filter fun z => x < z ∧ π z = y
  skips := by simp
  flow _ s y := s (π.symm y)
  stay := by intro _ _ _; simp
  route := by
    intro c s y
    refine ⟨π.symm y,?_,by omega⟩
    intro i h
    obtain ⟨_,v,w⟩ := mem_filter.mp h
    rw [← w,π.symm_apply_apply] at v
    exact (lt_irrefl _ v).elim

theorem shuffle_perm (π : Equiv.Perm (Fin q)) (x y z : Fin q) :
    z ∈ (shuffle π).hit x y ↔ x < z ∧ (shuffle π).move z = y := by simp [shuffle]

abbrev Layer (H n : ℕ) := Fin H × Fin n × Fin H

def plane (H n : ℕ) := chain (fun _ : Fin H => sweep n) (fun _ => sweep H)

def slide (H n : ℕ) :=
  chain (fun _ : Fin n × Fin H => sweep H) (fun _ => plane H n)

theorem legal_slide (H n : ℕ) : (slide H n).legal :=
  ⟨_,(Wired.digit H).join ((Wired.digit n).join (.digit H)),_,_,
    fun _ => .inl rfl,fun _ => ⟨_,_,fun _ => .inl rfl,fun _ => .inl rfl,rfl⟩,rfl⟩

abbrev Shuffle (H n q : ℕ) := Layer H n → Equiv.Perm (Fin q)

def circuit (π : Shuffle H n q) :=
  chain (fun i => shuffle (π i)) (fun _ => slide H n)

theorem legal_circuit (H n q : ℕ) :
    ∃ P, Wired P ∧ ∀ π : Shuffle H n q, P (circuit π) := by
  obtain ⟨P,h,v⟩ := legal_slide H n
  exact ⟨_,(Wired.permute q).join h,fun π =>
    ⟨_,_,fun _ => shuffle_perm _,fun _ => v,rfl⟩⟩

abbrev Ink (H n : ℕ) := Layer H n → Mark
abbrev Scores (H n : ℕ) := Layer H n → ℕ

def cleanA (c : Ink H n) (b : Fin n) (z : Fin H) := ∀ a, c (a,b,z) ≠ red
def cleanC (c : Ink H n) (b : Fin n) (a : Fin H) := ∀ z, c (a,b,z) ≠ red

def cleanB (c : Ink H n) (a z : Fin H) (b b' : Fin n) :=
  Clear (fun j => c (a,j,z)) (Ioc b b')

def safe (c : Ink H n) (b : Fin n) (a z : Fin H) :=
  c (a,b,z)=green ∧ cleanA c b z ∧ cleanC c b a

variable {a₀ a₁ z₀ z₁ : Fin H} {b₀ b₁ : Fin n} {c : Ink H n}

theorem path (s : Scores H n) (a : cleanA c b₀ z₀) (b : cleanB c a₁ z₀ b₀ b₁)
    (g : cleanC c b₁ a₁) :
    s (a₀,b₀,z₀) + gain (fun j => c (a₁,j,z₀)) (Ioc b₀ b₁) ≤
      (slide H n).flow c s (a₁,b₁,z₁) := by
  let S := fun j z => extendScore (fun i => c (i,j,z)) (fun i => s (i,j,z)) a₁
  let R := fun z => extendScore (fun j => c (a₁,j,z)) (fun j => S j z) b₁
  have x : s (a₀,b₀,z₀) ≤ S b₀ z₀ := by
    exact (Nat.le_add_right _ _).trans (interval_score (fun i => s (i,b₀,z₀)) (show
      Clear (fun i => c (i,b₀,z₀)) (Ioc a₀ a₁) from fun i _ => a i))
  have y : S b₀ z₀ + gain (fun j => c (a₁,j,z₀)) (Ioc b₀ b₁) ≤ R z₀ :=
    interval_score (fun j => S j z₀) b
  have w : R z₀ ≤ extendScore (fun i => c (a₁,b₁,i)) R z₁ :=
    (Nat.le_add_right _ _).trans (interval_score R (show
      Clear (fun i => c (a₁,b₁,i)) (Ioc z₀ z₁) from fun i _ => g i))
  exact (Nat.add_le_add_right x _).trans (y.trans w)

theorem exchange (s : Scores H n) (p : safe c b₀ a₀ z₀) (v : safe c b₁ a₁ z₁)
    (h : b₀ < b₁) (e : cleanB c a₁ z₀ b₀ b₁) :
    (gain (fun j => c (a₁,j,z₀)) (Ioc b₀ b₁) : ℝ) ≤
      (slide H n).plus c s (a₀,b₀,z₀) + (slide H n).plus c s (a₁,b₁,z₁) := by
  have f := path (a₀:=a₀) (z₁:=z₁) s p.2.1 e v.2.2
  have r : cleanB c a₀ z₁ b₁ b₀ := by simp [cleanB,Ioc_eq_empty_of_le h.le]
  have g := path (a₀:=a₁) (z₁:=z₀) s v.2.1 r p.2.2
  have h₁ := Nat.cast_le (α:=ℝ) |>.mpr f
  have h₂ := Nat.cast_le (α:=ℝ) |>.mpr g
  push_cast at h₁ h₂
  unfold Chip.plus
  change _ ≤ ((↑((slide H n).flow c s (a₀,b₀,z₀)):ℝ)-_) +
    ((↑((slide H n).flow c s (a₁,b₁,z₁)):ℝ)-_)
  linarith only [h₁,h₂,Nat.cast_nonneg (α:=ℝ) (gain (fun j => c (a₀,j,z₁)) (Ioc b₁ b₀))]

end
end EpsNets3D.Transversals.Exchange
