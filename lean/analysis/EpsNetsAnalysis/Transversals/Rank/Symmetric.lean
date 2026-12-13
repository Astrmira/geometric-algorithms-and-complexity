module

public import EpsNetsAnalysis.Transversals.Rank.Level

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

abbrev Layer (I : Type) [Fintype I] (k : ℕ) :=
  {S : Finset I // S.card = Fintype.card I-k+1}

def sym (I : Type) [Fintype I] (k : ℕ) (i : I) (S : Layer I k) := i ∈ S.val

@[simp] theorem req_sym (S : Layer I k) : req (sym I k) S = S.val := by ext; simp [sym]

theorem sym_solves (I : Type) [Fintype I] (k : ℕ) : Solvable (sym I k) := by
  intro S
  obtain ⟨i,g⟩ := card_pos.mp (show 0 < S.val.card by rw [S.property];omega)
  exact ⟨i,g⟩

theorem sym_iff (_k₀ : 1 ≤ k) (k₁ : k ≤ Fintype.card I) :
    Cover (sym I k) S ↔ k ≤ S.card := by
  constructor
  · intro h
    by_contra! n
    have e : Fintype.card I-k+1 ≤ (univ\S).card := by
      rw [card_sdiff_of_subset (subset_univ _),card_univ]
      omega
    obtain ⟨T,u,v⟩ := exists_subset_card_eq e
    obtain ⟨i,s,a⟩ := h ⟨T,v⟩
    exact (mem_sdiff.mp (u a)).2 s
  intro t j
  have b : ¬Disjoint j.val S := by
    intro z
    have l := card_le_univ (j.val ∪ S)
    rw [card_union_of_disjoint z,j.property] at l
    omega
  obtain ⟨i,r,e⟩ := not_disjoint_iff.mp b
  exact ⟨i,e,r⟩

theorem sym_opt (I : Type) [Fintype I] (l : 1 ≤ k) (v : k ≤ Fintype.card I) :
    opt (sym I k)=k := by
  obtain ⟨S,u,t⟩ := (sym_solves I k).attains
  obtain ⟨A,_,g⟩ := exists_subset_card_eq (show k ≤ (univ:Finset I).card by simpa)
  exact le_antisymm (((sym_iff l v).mpr g.ge).opt_le.trans_eq g)
    (((sym_iff l v).mp u).trans_eq t)

theorem Relax.super (h : Relax R t c E) (u : req R j ⊆ S) :
    Local E t (demand S) ∧ (c=true → Clause E t S) := by
  constructor
  · intro f d l r
    have g := line_le h.toState u l r
    have a := h.cover j l r
    rw [demand,sub_mul] at a ⊢
    rw [map_sub] at a ⊢
    exact a.trans (sub_le_sub g le_rfl)
  intro a f d l r
  have z : miss S = miss (req R j) * miss (S\req R j) := by
    rw [miss_mul,union_comm,sdiff_union_of_subset u]
  rw [z,mul_assoc]
  apply h.clauses a j ((Low.miss _).mul l)
  rw [card_sdiff_of_subset u]
  have := card_le_card u
  omega

theorem Relax.symmetric (h : Relax R t c E) (l : 1 ≤ opt R) (s : Solvable R) :
    Relax (sym I (opt R)) t c E := by
  have n (S : Layer I (opt R)) : ∃ j,req R j ⊆ S.val := by
    have u : ¬Cover R (univ\S.val) := by
      intro g
      have a := g.opt_le
      rw [card_sdiff_of_subset (subset_univ _),card_univ,S.property] at a
      have := s.cap
      omega
    obtain ⟨j,t⟩ := misses.mp u
    exact ⟨j,fun i e => by by_contra a;exact disjoint_left.mp t e (mem_sdiff.mpr ⟨mem_univ _,a⟩)⟩
  choose j g using n
  refine ⟨h.toState,fun S => ?_,h.box,fun a S => ?_⟩
  · rw [req_sym];exact (h.super (g S)).1
  rw [req_sym];exact (h.super (g S)).2 a

theorem worst (l : 1 ≤ opt R) (s : Solvable R) (c : Bool) :
    level R c ≤ level (sym I (opt R)) c := by
  obtain ⟨a,e⟩ := level_spec (sym I (opt R)) c
  apply Exact.bound _ a
  intro E h
  simpa [sym_opt I l s.cap] using e E (h.symmetric l s)

end
end EpsNets3D.Transversals.Rank
