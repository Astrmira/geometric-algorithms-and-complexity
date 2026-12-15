module

public import EpsNetsAnalysis.Transversals.Proof17.ChoiceMatrix

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {A B : Matrix} {k : ℕ}

theorem split_rows (d : e ∉ L) :
    Matches (e::L) (paste e A B) f k ↔
    (f e = false ∧ Matches L A f k) ∨
    (f e = true ∧ ∃ j, Matches L B f j ∧ k = A.rows+j) := by
  have ne : ∀ a ∈ L, a ≠ e := by rintro _ t rfl; exact d t
  constructor
  · rintro ⟨t,h⟩
    change k < A.rows+B.rows at t
    by_cases x : k < A.rows
    · left
      refine ⟨?_,x,fun a u => ?_⟩
      · simpa [first x] using (h e (by simp)).symm
      simpa [first x,ne a u] using h a (List.mem_cons_of_mem e u)
    obtain ⟨j,rfl⟩ := Nat.exists_eq_add_of_le (le_of_not_gt x)
    have y : j < B.rows := by omega
    right
    refine ⟨?_,j,⟨y,fun a u => ?_⟩,rfl⟩
    · simpa [last y] using (h e (by simp)).symm
    simpa [last y,ne a u] using h a (List.mem_cons_of_mem e u)
  rintro (⟨z,t,h⟩|⟨z,j,⟨t,h⟩,rfl⟩)
  · refine ⟨by change k < A.rows+B.rows;omega,fun a u => ?_⟩
    rw [first t];obtain rfl|p := List.mem_cons.mp u
    · simp [z]
    simp [ne a p,h a p]
  refine ⟨by change A.rows+j < A.rows+B.rows;omega,fun a u => ?_⟩
  rw [last t];obtain rfl|p := List.mem_cons.mp u
  · simp [z]
  simp [ne a p,h a p]

def ExactRows (L : List Arc) (A : Matrix) (f : Choice) (P : Prop) :=
  (∀ k, Matches L A f k → P) ∧ (P → ∃! k, Matches L A f k)

theorem paste_exact (d : e ∉ L) {P Q : Prop}
    (x : ExactRows L A f P) (y : ExactRows L B f Q) :
    ExactRows (e::L) (paste e A B) f (if f e then Q else P) := by
  constructor
  · intro k t
    obtain ⟨b,h⟩|⟨b,j,h,_⟩ := (split_rows d).mp t
    · simpa [b] using x.1 k h
    simpa [b] using y.1 j h
  intro h
  cases z : f e
  · obtain ⟨k,t,r⟩ := x.2 (by simpa [z] using h)
    refine ⟨k,(split_rows d).mpr (.inl ⟨z,t⟩),fun a l => r a ?_⟩
    simpa [z] using (split_rows d).mp l
  obtain ⟨k,t,r⟩ := y.2 (by simpa [z] using h)
  refine ⟨A.rows+k,(split_rows d).mpr (.inr ⟨z,k,t,rfl⟩),fun a l => ?_⟩
  obtain ⟨b,_⟩|⟨_,j,u,rfl⟩ := (split_rows d).mp l
  · simp [z] at b
  rw [r j u]

end
end EpsNets3D.Transversals.Records.Assign
