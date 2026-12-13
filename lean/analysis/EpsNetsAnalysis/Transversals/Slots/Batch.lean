module

public import EpsNetsAnalysis.Transversals.Rank.Push
public import EpsNetsAnalysis.Transversals.Rank.Threshold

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

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}

/-- 每个槽是一批互不重复的选择。所有槽两两不交，允许有额外的选择不在任何槽内。 -/
structure Slots (R : I → J → Prop) [Fintype I] (m M D : ℕ) where
  batch : Fin m → Finset I
  disj : ∀ i j,i ≠ j → Disjoint (batch i) (batch j)
  size : ∀ i,(batch i).card=M
  rich : ∀ i j,D ≤ (req R j ∩ batch i).card

variable (L : Slots R m M D)

def Slots.take (L : Slots R m M D) (S : Finset (Fin m)) := S.biUnion L.batch

@[simp] theorem Slots.empty : L.take ∅=∅ := by simp [take]

theorem Slots.card (S : Finset (Fin m)) : (L.take S).card = M*S.card := by
  rw [take,card_biUnion (fun i _ j _ g => L.disj i j g)]
  simp [L.size,Nat.mul_comm]

theorem Slots.meets (S : Finset (Fin m)) (j : J) :
    D*S.card ≤ (req R j ∩ L.take S).card := by
  have l : req R j ∩ L.take S=S.biUnion (fun i => req R j ∩ L.batch i) := by
    ext;simp [take];grind
  rw [l,card_biUnion (fun i _ k _ g => (L.disj i k g).mono inter_subset_right inter_subset_right)]
  exact (show D*S.card=∑ _i ∈ S,D by simp [Nat.mul_comm]).le.trans
    (sum_le_sum fun i _ => L.rich i j)

include L in
theorem Slots.width (j : J) : D*m ≤ (req R j).card := by
  have v := L.meets univ j
  rw [card_univ,Fintype.card_fin] at v
  exact v.trans (card_le_card inter_subset_left)

theorem Slots.linear (i : I) : Low 1 (fun S => bit i (L.take S)) := by
  by_cases h : ∃ u,i ∈ L.batch u
  · obtain ⟨u,l⟩ := h
    have e (S : Finset (Fin m)) : i ∈ L.take S ↔ u ∈ S := by
      constructor
      · intro g
        obtain ⟨v,y,r⟩ := mem_biUnion.mp g
        have z : u=v := by
          by_contra b
          exact disjoint_left.mp (L.disj u v b) l r
        rwa [z]
      intro b
      exact mem_biUnion.mpr ⟨u,b,l⟩
    have c : (fun S => bit i (L.take S)) = bit u := by ext;simp [e]
    rw [c];exact .bit _
  push Not at h
  have c : (fun S => bit i (L.take S)) = 0 := by ext;simp [take,h]
  rw [c];exact .zero _

theorem Slots.low (u : Low d f) : Low d (fun S => f (L.take S)) := by
  induction u with
  | monoX T l =>
    have p : (fun S => X T (L.take S)) = ∏ i ∈ T, (fun S => bit i (L.take S)) := by
      ext S
      have a : (∏ i ∈ T, (fun V => bit i (L.take V))) S = ∏ i ∈ T,bit i (L.take S) :=
        map_prod (Pi.evalRingHom (fun _ : Finset (Fin m) => ℝ) S) _ T
      rw [a,X]
      split
      next b => exact (prod_eq_one fun i g => by rw [bit_apply,ite_eq_left (b g)]).symm
      next b =>
        obtain ⟨i,g,e⟩ := not_subset.mp b
        exact (prod_eq_zero g (by rw [bit_apply,ite_eq_right e])).symm
    rw [p]
    exact (Low.prod fun i _ => L.linear i).raise l
  | add _ _ v w => exact v.add w
  | smul x _ v => exact v.smul x

end
end EpsNets3D.Transversals.Rank
