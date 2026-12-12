module

public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


variable {I : Type} [Fintype I]

/-- 在完全二部图两侧的所有星中，取最小的半数覆盖阈值。 -/
theorem threshold [Nonempty I] {J : Type} [Fintype J] [Nonempty J] (w : J → I → ℝ) :
    ∃ a i, Fintype.card I ≤ 2*(univ.filter fun j => w a j ≤ w a i).card ∧
      ∀ b, Fintype.card I ≤ 2*(univ.filter fun j => w a i ≤ w b j).card := by
  let ok := fun a i => Fintype.card I ≤ 2*(univ.filter fun j => w a j ≤ w a i).card
  let T := (univ : Finset (J × I)).filter fun x => ok x.1 x.2
  have t : T.Nonempty := by
    let a := Classical.arbitrary J
    obtain ⟨i,_,hi⟩ := exists_max_image univ (w a) univ_nonempty
    have e : (univ.filter fun j => w a j ≤ w a i) = univ := filter_true_of_mem hi
    exact ⟨(a,i),mem_filter.mpr ⟨mem_univ _,by change ok a i; simp [ok,e]; omega⟩⟩
  obtain ⟨⟨a,i⟩,h,m⟩ := exists_min_image T (fun x => w x.1 x.2) t
  refine ⟨a,i,(mem_filter.mp h).2,?_⟩
  intro b
  let U := univ.filter fun j => ¬ w a i ≤ w b j
  have e : (univ.filter fun j => w a i ≤ w b j).card + U.card = Fintype.card I :=
    (card_filter_add_card_filter_not _).trans card_univ
  by_contra! l
  have u : U.Nonempty := card_pos.mp (by omega)
  obtain ⟨j,hj,hm⟩ := exists_max_image U (w b) u
  have sub : U ⊆ univ.filter (fun x => w b x ≤ w b j) :=
    fun x hx => mem_filter.mpr ⟨mem_univ _,hm _ hx⟩
  have e' : ok b j := by unfold ok; have := card_le_card sub; omega
  exact (mem_filter.mp hj).2 (m (b,j) (mem_filter.mpr ⟨mem_univ _,e'⟩))

/-- 选定一侧为首端后，至少四分之一的有序边有一条较短的相邻边通到同一中心。 -/
theorem quarter {w : I → I → ℝ} {a i : I}
    (h : Fintype.card I ≤ 2*(univ.filter fun j => w a j ≤ w a i).card)
    (g : ∀ j, Fintype.card I ≤ 2*(univ.filter fun b => w a i ≤ w b j).card) :
    Fintype.card I ^ 2 ≤
      4 * (univ.filter (fun z : I × I => w a z.2 ≤ w a i ∧ w a i ≤ w z.1 z.2)).card := by
  let T := univ.filter fun j => w a j ≤ w a i
  let B := fun j => univ.filter fun b => w a i ≤ w b j
  let S := T.biUnion fun j => (B j).image (fun b => (b,j))
  have dis : Set.PairwiseDisjoint (↑T : Set I) (fun j => (B j).image (fun b => (b,j))) := by
    intro x _ y _ ne
    apply disjoint_left.mpr
    rintro z hx hy
    obtain ⟨u,_,rfl⟩ := mem_image.mp hx
    obtain ⟨v,_,e⟩ := mem_image.mp hy
    exact ne (Prod.mk.inj e).2.symm
  have c : S.card = ∑ j ∈ T, (B j).card := by
    unfold S
    rw [card_biUnion dis]
    exact sum_congr rfl fun _ _ => card_image_of_injective _ (fun _ _ e => (Prod.mk.inj e).1)
  have sub : S ⊆ univ.filter (fun z : I × I => w a z.2 ≤ w a i ∧ w a i ≤ w z.1 z.2) := by
    intro z hz
    obtain ⟨j,hj,e⟩ := mem_biUnion.mp hz
    obtain ⟨b,hb,rfl⟩ := mem_image.mp e
    exact mem_filter.mpr ⟨mem_univ _,(mem_filter.mp hj).2,(mem_filter.mp hb).2⟩
  refine le_trans ?_ (Nat.mul_le_mul_left 4 (card_le_card sub))
  rw [c]
  have e : (∑ _ ∈ T, Fintype.card I) ≤ ∑ j ∈ T, 2*(B j).card := sum_le_sum fun j _ => g j
  rw [← mul_sum,sum_const,smul_eq_mul] at e
  change Fintype.card I ≤ 2*T.card at h
  linarith only [e,Nat.mul_le_mul_right (Fintype.card I) h]

theorem fraction {α γ : Type} (A : Finset α) (B : Finset γ) (G : γ → α → Prop)
    (h : ∀ a ∈ A, ∃ b ∈ B, G b a) (pos : A.Nonempty) :
    ∃ b ∈ B, A.card ≤ B.card*(A.filter (G b)).card := by
  obtain ⟨a,ha⟩ := pos
  obtain ⟨b,hb,_⟩ := h a ha
  obtain ⟨c,hc,m⟩ := exists_max_image B (fun i => (A.filter (G i)).card) ⟨b,hb⟩
  have sub : A ⊆ B.biUnion (fun i => A.filter (G i)) := by
    intro x hx
    obtain ⟨i,hi,e⟩ := h x hx
    exact mem_biUnion.mpr ⟨i,hi,mem_filter.mpr ⟨hx,e⟩⟩
  refine ⟨c,hc,(card_le_card sub).trans (card_biUnion_le.trans ?_)⟩
  simpa only [sum_const,smul_eq_mul] using
    (sum_le_sum m : (∑ i ∈ B, (A.filter (G i)).card) ≤ ∑ _ ∈ B, (A.filter (G c)).card)

end
end EpsNets3D.DenseGrid
