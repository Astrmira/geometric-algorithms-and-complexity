module

public import EpsNetsAnalysis.Transversals.GridLift.Separate

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

/-- 原问题使用格点诱导子图的闭邻域，包含所选点本身。 -/
def dominates (P : Fin n → ℤ × ℤ) (S : Finset (Fin n)) :=
  ∀ j, ∃ i ∈ S, sq (P i) (P j) ≤ 1

def Domination (P : Fin n → ℤ × ℤ) (k : ℕ) :=
  ∃ S, dominates P S ∧ S.card ≤ k

theorem row_iff (h : Box P B) (S : Finset (Fin n)) :
    Row (hyp P B) none (S.image some) ↔ dominates P S := by
  constructor
  · intro a j
    obtain ⟨v,m,p⟩ := a.2 (some j) (by simp)
    obtain ⟨i,b,rfl⟩ := mem_image.mp m
    exact ⟨i,b,(target h i j).mp p⟩
  intro d
  refine ⟨by simp,?_⟩
  rintro (_|j) ne
  · exact (ne rfl).elim
  obtain ⟨i,b,a⟩ := d j
  exact ⟨some i,mem_image_of_mem _ b,(target h i j).mpr a⟩

theorem source (h : Box P B) (k : ℕ) :
    Domination P k ↔ SingleYes (hyp P B) none k := by
  constructor
  · rintro ⟨S,a,t⟩
    exact ⟨S.image some,(row_iff h _).mpr a,card_image_le.trans t⟩
  rintro ⟨T,t,a⟩
  let S := univ.filter fun i => some i ∈ T
  have v : S.image some = T := by
    ext j
    cases j with
    | none => simp [t.1]
    | some j => simp [S]
  have g := card_image_of_injective S (show Function.Injective (@some (Fin n)) by
    intro x y e;exact Option.some.inj e)
  rw [v] at g
  exact ⟨S,(row_iff h _).mp (by rw [v];exact t),g.symm.le.trans a⟩

end
end EpsNets3D.Transversals.GridLift
