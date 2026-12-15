module

public import EpsNetsAnalysis.Transversals.Treetop.Levels

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


variable {I : Type}

theorem secmem {U V : Type} [Fintype V] {s : Finset (U × V)} {u : U} {v : V} :
    v ∈ sections s u ↔ (u,v) ∈ s := by simp [sections]

theorem occ {U V : Type} [Fintype U] (s : U → Finset V) (e : V × V) :
    ∃ w : Finset U, copies s e = w.card ∧ ∀ i ∈ w, e ∈ (s i).offDiag := by
  unfold copies
  rw [sum_boole,Nat.cast_id]
  exact ⟨_,rfl,fun i h => (mem_filter.mp h).2⟩

def Avoid (P : I → Pt) (s : Finset I) :=
  ∀ q, Delaunay P q → ¬∀ j, q j ∈ s

def Pattern (P : Sites k m t → Pt) :=
  ∀ i j e, Line i j e → Delaunay P (four i j e.val.1 e.val.2)

variable {P : Sites k m t → Pt} {s : Finset (Sites k m t)}

theorem pair_count (h : Pattern P) (a : Avoid P s) (e : Pair k) :
    m*copies (sections s) e.val ≤ Fintype.card (Leaf k m t) := by
  obtain ⟨w,c,d⟩ := occ (sections s) e.val
  rw [c]
  apply projection w e
  intro i hi j hj v
  have x := mem_offDiag.mp (d i hi)
  have y := mem_offDiag.mp (d j hj)
  have ia := secmem.mp x.1
  have ib := secmem.mp x.2.1
  have ja := secmem.mp y.1
  have jb := secmem.mp y.2.1
  apply a _ (h i j e v)
  intro l
  fin_cases l <;> first | exact ia | exact ib | exact ja | exact jb

theorem count_ordered (h : Pattern P) (a : Avoid P s) (e : Fin k × Fin k) :
    m*copies (sections s) e ≤ Fintype.card (Leaf k m t) := by
  rcases e with ⟨u,v⟩
  rcases lt_trichotomy u v with l|l|l
  · exact pair_count h a ⟨(u,v),l⟩
  · subst v
    simp [copies,mem_offDiag]
  have r : copies (sections s) (u,v) = copies (sections s) (v,u) := by
    unfold copies
    simp only [mem_offDiag]
    apply sum_congr rfl
    intro i _
    simp [and_comm, l.ne,Ne.symm l.ne]
  rw [r]
  exact pair_count h a ⟨(v,u),l⟩

/-- 对未选到四面体的集合，将每片叶子上的余量分摊到有序异标号对。 -/
theorem independence (h : Pattern P) (a : Avoid P s) :
    k*m*s.card ≤ (m+k^2)*Fintype.card (Sites k m t) := by
  have d : ∑ e, m*copies (sections s) e ≤ ∑ _ : Fin k × Fin k, Fintype.card (Leaf k m t) :=
    sum_le_sum fun e _ => count_ordered h a e
  rw [← mul_sum,incidence_sum,sum_const,card_univ,Fintype.card_prod,Fintype.card_fin,
    smul_eq_mul] at d
  have f (i : Leaf k m t) : (sections s i).card ≤ 1+(sections s i).offDiag.card := by
    rw [offDiag_card]
    have l : 2*(sections s i).card ≤ (sections s i).card*(sections s i).card+1 := by
      cases (sections s i).card with
      | zero => simp
      | succ n => nlinarith
    omega
  have g := sum_le_sum (s:=univ) (fun i _ => f i)
  rw [card_sections,sum_add_distrib,sum_const,card_univ,smul_eq_mul,mul_one] at g
  have u := Nat.mul_le_mul_left m g
  rw [mul_add] at u
  have w := u.trans (Nat.add_le_add_left d _)
  rw [Fintype.card_prod,Fintype.card_fin,mul_assoc]
  exact (Nat.mul_le_mul_left k w).trans_eq (by ring)

end Levels

end
end EpsNets3D.Transversals.Treetop
