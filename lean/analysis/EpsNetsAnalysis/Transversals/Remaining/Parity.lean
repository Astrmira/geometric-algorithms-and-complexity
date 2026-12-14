module

public import EpsNetsAnalysis.Transversals.Remaining.Marked

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

abbrev Master (I : Type) := Bool × I
abbrev Edge (I : Type) := Fin 72 × I
abbrev Label (I : Type) := Master I ⊕ Edge I
abbrev Pattern := Bool × Bool
abbrev Clauses (I : Type) := Edge I × Pattern

variable {I : Type}

def left (e : Edge I) : Master I := (false,e.2)
def right (F : Table I) (e : Edge I) : Master I := (true,F e.1 e.2)

def inputs (F : Table I) (e : Edge I) : Fin 3 → Label I :=
  ![.inl (left e),.inl (right F e),.inr e]

def tag (F : Table I) (o : Occ (Clauses I)) : Label I := inputs F o.1.1 o.2

def odd (p : Pattern) : Fin 3 → Bool := ![p.1,p.2,!(xor p.1 p.2)]

def reject (o : Occ (Clauses I)) := odd o.1.2 o.2

variable {F : Table I} (σ : Rotation (tag F))
def graph : Reduction (Clauses I) (Label I) := ⟨tag F,reject,σ⟩

theorem distinct (F : Table I) (c : Clauses I) :
    Function.Injective (fun i => tag F (c,i)) := by
  intro i j
  fin_cases i <;> fin_cases j <;> simp [tag,inputs,left,right]

def complete (F : Table I) (x : Master I → Bool) : Label I → Bool
  | .inl p => x p
  | .inr e => xor (x (left e)) (x (right F e))

theorem extends_bits (x : Master I → Bool) :
    Satisfies (graph σ) (complete F x) := by
  rintro ⟨e,p⟩
  by_cases l : x (left e) = p.1
  · by_cases r : x (right F e) = p.2
    · exact ⟨2,by
        change xor (x (left e)) (x (right F e)) ≠ !(xor p.1 p.2)
        rw [l,r]; simp⟩
    · exact ⟨1,r⟩
  · exact ⟨0,l⟩

theorem only_extensions {y : Label I → Bool} (s : Satisfies (graph σ) y) :
    ∃ x, y = complete F x := by
  let x := fun i => y (.inl i)
  refine ⟨x,?_⟩
  funext v
  cases v with
  | inl => rfl
  | inr e =>
    obtain ⟨j,h⟩ := s (e,x (left e),x (right F e))
    fin_cases j
    · exact (h rfl).elim
    · exact (h rfl).elim
    · change y (.inr e) ≠ !(xor (x (left e)) (x (right F e))) at h
      change y (.inr e) = xor (x (left e)) (x (right F e))
      generalize y (.inr e) = a at h ⊢
      generalize xor (x (left e)) (x (right F e)) = b at h ⊢
      cases a <;> cases b <;> simp_all

theorem m_count [Fintype I] : Fintype.card (Clauses I) = 288 * Fintype.card I := by
  simp [Clauses,Edge,Pattern]; omega

theorem optimum [Fintype I] (x : Master I → Bool) :
    ∃ J, Independent (graph σ) J ∧ J.card = 4*Fintype.card (Clauses I) ∧
      Codes (graph σ) J (complete F x) :=
  from_truth _ _ (extends_bits σ x)

end
end EpsNets3D.Transversals.CheckRows
