module

public import EpsNetsAnalysis.BinaryGrid

@[expose] public section

namespace EpsNets3D.Alternation
noncomputable section
open scoped Classical
open Finset

variable {β : Type} [LinearOrder β]

def adj (S : Finset β) := (S ×ˢ S).filter fun e =>
  e.1 < e.2 ∧ ∀ b ∈ S, ¬ (e.1 < b ∧ b < e.2)

theorem adj_mem {S : Finset β} {e : β × β} :
    e ∈ adj S ↔ e.1 ∈ S ∧ e.2 ∈ S ∧ e.1 < e.2 ∧ ∀ b ∈ S, ¬ (e.1 < b ∧ b < e.2) := by
  simp [adj,and_assoc]

theorem adj_unique {S : Finset β} {e f : β × β} (he : e ∈ adj S) (hf : f ∈ adj S)
    {b : β} (h : e.1 ≤ b ∧ b < e.2) (k : f.1 ≤ b ∧ b < f.2) : e = f := by
  obtain ⟨ha,hb,_,hc⟩ := adj_mem.mp he
  obtain ⟨hd,hu,_,hv⟩ := adj_mem.mp hf
  apply Prod.ext
  · exact le_antisymm (le_of_not_gt fun g => hv _ ha ⟨g,h.1.trans_lt k.2⟩)
      (le_of_not_gt fun g => hc _ hd ⟨g,k.1.trans_lt h.2⟩)
  · exact le_antisymm (le_of_not_gt fun g => hc _ hu ⟨h.1.trans_lt k.2,g⟩)
      (le_of_not_gt fun g => hv _ hb ⟨k.1.trans_lt h.2,g⟩)

theorem adj_unique_right {S : Finset β} {e f : β × β} (he : e ∈ adj S) (hf : f ∈ adj S)
    (eq : e.2 = f.2) : e = f := by
  obtain ⟨ha,_,he',hc⟩ := adj_mem.mp he
  obtain ⟨hd,_,hf',hv⟩ := adj_mem.mp hf
  exact Prod.ext (le_antisymm (le_of_not_gt fun g => hv _ ha ⟨g,he'.trans_eq eq⟩)
    (le_of_not_gt fun g => hc _ hd ⟨g,hf'.trans_eq eq.symm⟩)) eq

/-- 扫描经过一个坐标时，新增端点至多产生两条边，消失端点至多产生一条边。 -/
theorem change [Nonempty β] (S T : Finset β) :
    (adj T \ adj S).card ≤ 2*(T \ S).card + (S \ T).card := by
  let A := (adj T).filter (fun e => e.1 ∉ S)
  let B := (adj T).filter (fun e => e.2 ∉ S)
  let C := (adj T \ adj S).filter (fun e => e.1 ∈ S ∧ e.2 ∈ S)
  have a : A.card ≤ (T \ S).card := by
    apply card_le_card_of_injOn Prod.fst
    · exact fun e he => mem_sdiff.mpr ⟨(adj_mem.mp (mem_filter.mp he).1).1,(mem_filter.mp he).2⟩
    intro e he f hf eq
    have h := (mem_filter.mp he).1
    have k := (mem_filter.mp hf).1
    exact adj_unique h k (b := e.1) ⟨le_rfl,(adj_mem.mp h).2.2.1⟩
      ⟨eq.ge,eq.trans_lt (adj_mem.mp k).2.2.1⟩
  have b : B.card ≤ (T \ S).card := by
    apply card_le_card_of_injOn Prod.snd
    · exact fun e he => mem_sdiff.mpr ⟨(adj_mem.mp (mem_filter.mp he).1).2.1,(mem_filter.mp he).2⟩
    exact fun _ he _ hf => adj_unique_right (mem_filter.mp he).1 (mem_filter.mp hf).1
  have c : C.card ≤ (S \ T).card := by
    have witness : ∀ e ∈ C, ∃ x ∈ S \ T, e.1 < x ∧ x < e.2 := by
      intro e he
      obtain ⟨h,ha,hb⟩ := mem_filter.mp he
      obtain ⟨h,k⟩ := mem_sdiff.mp h
      have u := adj_mem.mp h
      by_contra! hn
      apply k
      refine adj_mem.mpr ⟨ha,hb,u.2.2.1,?_⟩
      intro x hx p
      have out : x ∉ T := fun ht => u.2.2.2 _ ht p
      exact (hn x (mem_sdiff.mpr ⟨hx,out⟩) p.1).not_gt p.2
    choose! f hf h using witness
    apply card_le_card_of_injOn f hf
    intro e he g hg eq
    have ek := h e he
    rw [eq] at ek
    exact adj_unique (mem_sdiff.mp (mem_filter.mp he).1).1 (mem_sdiff.mp (mem_filter.mp hg).1).1
      ⟨ek.1.le,ek.2⟩ ⟨(h g hg).1.le,(h g hg).2⟩
  have sub : adj T \ adj S ⊆ A ∪ B ∪ C := by
    intro e he
    have ht := (mem_sdiff.mp he).1
    by_cases x : e.1 ∈ S
    · by_cases y : e.2 ∈ S
      · exact mem_union_right _ (mem_filter.mpr ⟨he,x,y⟩)
      exact mem_union_left _ (mem_union_right _ (mem_filter.mpr ⟨ht,y⟩))
    exact mem_union_left _ (mem_union_left _ (mem_filter.mpr ⟨ht,x⟩))
  have le := (card_le_card sub).trans (card_union_le _ _)
  have le' := card_union_le A B
  omega

variable {α : Type} [LinearOrder α]

theorem sweep [Nonempty β] (L : α → Finset β)
    (conv : ∀ x y z, x ≤ y → y ≤ z → ∀ b ∈ L x, b ∈ L z → b ∈ L y)
    (P : Finset α) :
    (P.biUnion fun x => adj (L x)).card ≤ 3*(P.biUnion L).card := by
  suffices (P.biUnion fun x => adj (L x)).card +
      (if h : P.Nonempty then (L (P.max' h)).card else 0) ≤ 3*(P.biUnion L).card by omega
  induction P using Finset.strongInductionOn
  · rename_i P ih
    rcases P.eq_empty_or_nonempty with e|hp
    · simp [e]
    let z := P.max' hp
    let Q := P.erase z
    let T := L z
    let S := if h : Q.Nonempty then L (Q.max' h) else ∅
    let E := Q.biUnion fun x => adj (L x)
    have sub : adj S ⊆ E := by
      unfold S
      split
      · rename_i h
        exact fun e he => mem_biUnion.mpr ⟨_,max'_mem Q h,he⟩
      · simp [adj]
    have fresh : T \ S ⊆ T \ Q.biUnion L := by
      intro b hb
      obtain ⟨ht,hs⟩ := mem_sdiff.mp hb
      apply mem_sdiff.mpr
      refine ⟨ht,?_⟩
      intro prev
      obtain ⟨x,hx,hb⟩ := mem_biUnion.mp prev
      have hq : Q.Nonempty := ⟨_,hx⟩
      apply hs
      unfold S
      rw [dite_eq_left hq]
      exact conv x _ z (le_max' _ _ hx)
        (le_max' P _ (mem_of_mem_erase (max'_mem Q hq))) b hb ht
    have h0 := ih Q (erase_ssubset (max'_mem P hp))
    have hind : E.card + S.card ≤ 3*(Q.biUnion L).card := by
      unfold S E
      split <;> rename_i h <;> simpa [h] using h0
    have hnew : (P.biUnion fun x => adj (L x)) ⊆ E ∪ (adj T \ adj S) := by
      intro e he
      obtain ⟨x,hx,ha⟩ := mem_biUnion.mp he
      by_cases eq : x = z
      · subst x
        by_cases h : e ∈ adj S
        · exact mem_union_left _ (sub h)
        exact mem_union_right _ (mem_sdiff.mpr ⟨ha,h⟩)
      exact mem_union_left _ (mem_biUnion.mpr ⟨x,mem_erase.mpr ⟨eq,hx⟩,ha⟩)
    have hle := (card_le_card hnew).trans (card_union_le _ _)
    have h1 := change S T
    have h2 := card_le_card fresh
    have h3 := card_sdiff_add_card_inter T S
    have h4 := card_sdiff_add_card_inter S T
    rw [inter_comm] at h4
    have e : P.biUnion L = (T \ Q.biUnion L) ∪ Q.biUnion L := by
      rw [sdiff_union_self_eq_union]
      symm
      exact (biUnion_insert (s := Q) (a := z) (t := L)).symm.trans
        (by unfold Q; rw [insert_erase (max'_mem P hp)])
    rw [dite_eq_left hp,e,card_union_of_disjoint sdiff_disjoint]
    change _ + T.card ≤ _
    omega

/-- 在有序活动区间中，若命中者形成后缀，则除末项外每个命中者都给出一条相邻边。 -/
theorem suffix (S : Finset β) (R : β → Prop) (H : Finset (β × β)) (inc : adj S ⊆ H)
    (up : ∀ a ∈ S, ∀ b ∈ S, a < b → R a → R b) :
    (S.filter R).card ≤ 1+(H.filter (fun e => R e.1 ∧ R e.2)).card := by
  let T := S.filter R
  rcases T.eq_empty_or_nonempty with h|h
  · change T.card ≤ _; simp [h]
  let m := T.max' h
  have sub : T.erase m ⊆ (H.filter (fun e => R e.1 ∧ R e.2)).image Prod.fst := by
    intro a ha
    obtain ⟨ne,ha⟩ := mem_erase.mp ha
    have lt : a < m := lt_of_le_of_ne (le_max' T a ha) ne
    obtain ⟨ha,ra⟩ := mem_filter.mp ha
    let U := S.filter (fun b => a < b)
    have hu : U.Nonempty := ⟨m,mem_filter.mpr ⟨(mem_filter.mp (max'_mem T h)).1,lt⟩⟩
    let b := U.min' hu
    obtain ⟨hb,ab⟩ := mem_filter.mp (min'_mem U hu)
    have e : (a,b) ∈ adj S := by
      refine adj_mem.mpr ⟨ha,hb,ab,?_⟩
      exact fun c hc g => g.2.not_ge (min'_le U c (mem_filter.mpr ⟨hc,g.1⟩))
    exact mem_image.mpr ⟨(a,b),mem_filter.mpr ⟨inc e,ra,up _ ha _ hb ab ra⟩,rfl⟩
  have le := (card_le_card sub).trans card_image_le
  rw [card_erase_of_mem (max'_mem T h)] at le
  change T.card ≤ _
  omega

end
end EpsNets3D.Alternation
