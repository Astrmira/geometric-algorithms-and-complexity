module

public import EpsNetsAnalysis.Transversals.Remaining.Marked

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

abbrev Master (I : Type) := Bool × I
/-- 章节中的两种公式构造共用同一套校验和读出证明。 -/
abbrev Maps (I : Type) (ℓ : ℕ) := Fin ℓ → Perm I
abbrev Edge (I : Type) (ℓ : ℕ := 72) := Fin ℓ × I
abbrev Label (I : Type) (ℓ : ℕ := 72) := Master I ⊕ Edge I ℓ
abbrev Pattern := Bool × Bool
abbrev Clauses (I : Type) (ℓ : ℕ := 72) := Edge I ℓ × Pattern

variable {I : Type} {ℓ : ℕ}

def left (e : Edge I ℓ) : Master I := (false,e.2)
def right (F : Maps I ℓ) (e : Edge I ℓ) : Master I := (true,F e.1 e.2)

def inputs (F : Maps I ℓ) (e : Edge I ℓ) : Fin 3 → Label I ℓ :=
  ![.inl (left e),.inl (right F e),.inr e]

def tag (F : Maps I ℓ) (o : Occ (Clauses I ℓ)) : Label I ℓ := inputs F o.1.1 o.2

def odd (p : Pattern) : Fin 3 → Bool := ![p.1,p.2,!(xor p.1 p.2)]

def reject (o : Occ (Clauses I ℓ)) := odd o.1.2 o.2

variable {F : Maps I ℓ} (σ : Rotation (tag F))
def graph : Reduction (Clauses I ℓ) (Label I ℓ) := ⟨tag F,reject,σ⟩

theorem distinct (F : Maps I ℓ) (c : Clauses I ℓ) :
    Function.Injective (fun i => tag F (c,i)) := by
  intro i j
  fin_cases i <;> fin_cases j <;> simp [tag,inputs,left,right]

def complete (F : Maps I ℓ) (x : Master I → Bool) : Label I ℓ → Bool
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

theorem only_extensions {y : Label I ℓ → Bool} (s : Satisfies (graph σ) y) :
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

theorem clause_count [Fintype I] (ℓ : ℕ) : Fintype.card (Clauses I ℓ) = 4 * ℓ * Fintype.card I := by
  simp [Clauses,Edge,Pattern];ring

theorem m_count [Fintype I] : Fintype.card (Clauses I) = 288 * Fintype.card I := by
  simp [Clauses,Edge,Pattern]; omega

theorem optimum [Fintype I] (x : Master I → Bool) :
    ∃ J, Independent (graph σ) J ∧ J.card = 4*Fintype.card (Clauses I ℓ) ∧
      Codes (graph σ) J (complete F x) :=
  from_truth _ _ (extends_bits σ x)

end
end EpsNets3D.Transversals.CheckRows
