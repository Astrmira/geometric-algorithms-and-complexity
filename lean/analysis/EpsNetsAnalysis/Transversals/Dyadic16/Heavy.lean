module

public import EpsNetsAnalysis.Transversals.Dyadic16.Paths

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

variable [Fintype I] {R : I → J → Prop} {N : ℕ}

def count (R : I → J → Prop) (j : J) :=
  (univ.filter (fun i => R i j)).card

abbrev Keep (R : I → J → Prop) (N : ℕ) :=
  {j : J // Fintype.card I ≤ N * count R j}

def ask (R : I → J → Prop) (N : ℕ) (i : I) (j : Keep R N) := R i j.val

theorem rich (h : 0 < Fintype.card I) (j : Keep R N) : 0 < count R j.val :=
  Nat.pos_of_mul_pos_left (h.trans_le j.property)

theorem possible (h : 0 < Fintype.card I) : Solvable (ask R N) := by
  intro j
  obtain ⟨i,m⟩ := card_pos.mp (rich h j)
  exact ⟨i,(mem_filter.mp m).2⟩

theorem budget (h : 0 < Fintype.card I) : lp (ask R N) ≤ N := by
  have a : 0 < (Fintype.card I:ℝ) := by exact_mod_cast h
  let w := fun _ : I => (N:ℝ)/Fintype.card I
  have f : Lim (ask R N) w := by
    intro j
    have b : (Fintype.card I:ℝ) ≤ (N:ℝ)*count R j.val := by exact_mod_cast j.property
    unfold load w
    rw [sum_const,nsmul_eq_mul,←mul_div_assoc,le_div_iff₀ a,one_mul,mul_comm]
    exact b
  refine (total_le (fun _ => by unfold w;positivity) f).trans_eq ?_
  simp [w]
  field_simp

theorem many [Fintype E] (S : Finset I) (x : E → J)
    (h : ∀ i,i ∉ S → ∃ e,R i (x e)) :
    Fintype.card I ≤ S.card + ∑ e,count R (x e) := by
  let T := fun e => univ.filter (fun i => R i (x e))
  have v : (univ : Finset I) ⊆ S ∪ univ.biUnion T := by
    intro i _
    by_cases p : i ∈ S
    · exact mem_union_left _ p
    obtain ⟨e,b⟩ := h i p
    exact mem_union_right _ (mem_biUnion.mpr ⟨e,mem_univ _,mem_filter.mpr ⟨mem_univ _,b⟩⟩)
  rw [←card_univ]
  exact ((card_le_card v).trans (card_union_le ..)).trans
    (Nat.add_le_add_left (card_biUnion_le ..) _)

abbrev Rows (h k : ℕ) := Fin h × Piece k false
abbrev Choices (h k : ℕ) := Fin h → Square k

def tests (h k : ℕ) (i : Rows h k) (j : Choices h k) := hit k (j i.1).val i.2.val

abbrev Queries (h k : ℕ) := Keep (tests h k) (2^k)
abbrev board (h k : ℕ) := ask (tests h k) (2^k)

theorem rows (h : ℕ) (p : 1 ≤ k) :
    4 * Fintype.card (Rows h k) = h*(k+3)*2^k := by
  rw [Fintype.card_prod,Fintype.card_fin,mul_left_comm,first_size p,mul_assoc]

theorem positive (m : 1 ≤ h) (p : 1 ≤ k) : 0 < Fintype.card (Rows h k) := by
  have a := rows h p
  have : 0 < h*(k+3)*2^k := by positivity
  omega

theorem escape (p : 1 ≤ k) (S : Finset (Rows h k)) (a : 2*S.card < Fintype.card (Rows h k)) :
    ∃ j : Queries h k,∀ i ∈ S, ¬board h k i j := by
  let f (i : Fin h) := fun r : Piece k false => (i,r) ∈ S
  let x : Start k → Choices h k := fun u i => avoid p (f i) u
  have l := many (R:=tests h k) S x (fun i b => (available p (f i.1) i.2).mpr b)
  have y : ∃ u,Fintype.card (Rows h k) ≤ 2^k * count (tests h k) (x u) := by
    by_contra! g
    have z := sum_le_sum (s:=univ) (fun u _ => (g u).le)
    rw [←mul_sum,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,←half p,mul_assoc,
      mul_left_comm] at z
    have b := Nat.le_of_mul_le_mul_left z (by positivity)
    omega
  obtain ⟨u,e⟩ := y
  exact ⟨⟨x u,e⟩,fun i b => misses p (f i.1) i.2 u b⟩

theorem exists_query (m : 1 ≤ h) (p : 1 ≤ k) : Nonempty (Queries h k) := by
  obtain ⟨j,_⟩ := escape (h:=h) p ∅ (by simpa using positive m p)
  exact ⟨j⟩

theorem lower (m : 1 ≤ h) (p : 1 ≤ k) :
    Fintype.card (Rows h k) ≤ 2 * opt (board h k) := by
  obtain ⟨S,g,e⟩ := (possible (R:=tests h k) (N:=2^k) (positive m p)).attains
  by_contra! w
  obtain ⟨j,u⟩ := escape p S (by rwa [e])
  obtain ⟨i,a,b⟩ := g j
  exact u i a b

end
end EpsNets3D.Transversals.Dyadic16
