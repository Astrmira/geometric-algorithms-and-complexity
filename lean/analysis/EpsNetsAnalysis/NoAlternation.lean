module

public import EpsNetsAnalysis.IntervalSweep
public import EpsNetsAnalysis.FatEllipsesUnconditional
public import Mathlib.Order.Prod.Lex.Basic

@[expose] public section

namespace EpsNets3D.Alternation
noncomputable section
open scoped Classical
open Finset

/-- 数据沿线序排列，任意两条迹的差集不能交替四次。 -/
def Forbidden {α β : Type} [LinearOrder α] (R : β → α → Prop) : Prop :=
  ∀ a b x y z w, x < y → y < z → z < w →
    R a x → ¬R b x → R b y → ¬R a y → R a z → ¬R b z → R b w → ¬R a w → False

variable {α β : Type} [LinearOrder α]
def core (t : ℕ) (S : Finset α) (x : α) :=
  2*t ≤ (S.filter fun y => y < x).card ∧ t ≤ (S.filter fun y => x < y).card

theorem core_conv {x y z : α} (h : x ≤ y) (k : y ≤ z) {S : Finset α} {t : ℕ}
    (hx : core t S x) (hz : core t S z) : core t S y :=
  ⟨hx.1.trans (card_le_card fun _ hr => mem_filter.mpr
    ⟨(mem_filter.mp hr).1,lt_of_lt_of_le (mem_filter.mp hr).2 h⟩),
   hz.2.trans (card_le_card fun _ hr => mem_filter.mpr
    ⟨(mem_filter.mp hr).1,lt_of_le_of_lt k (mem_filter.mp hr).2⟩)⟩

private theorem left_count (S : Finset α) (k : ℕ) :
    (S.filter fun x => (S.filter fun y => y < x).card < k).card ≤ k := by
  let U := S.filter fun x => (S.filter fun y => y < x).card < k
  change U.card ≤ k
  rcases U.eq_empty_or_nonempty with h|h
  · simp [h]
  let z := U.max' h
  have sub : U.erase z ⊆ S.filter (fun y => y < z) := by
    intro x hx
    obtain ⟨ne,hx⟩ := mem_erase.mp hx
    exact mem_filter.mpr ⟨(mem_filter.mp hx).1,lt_of_le_of_ne (le_max' U _ hx) ne⟩
  have e := (card_le_card sub).trans_lt (mem_filter.mp (max'_mem U h)).2
  rw [card_erase_of_mem (max'_mem U h)] at e
  omega

theorem core_loss (S : Finset α) (t : ℕ) :
    S.card ≤ (S.filter (core t S)).card + 3*t := by
  let U := S.filter (fun x => (S.filter fun y => y < x).card < 2*t)
  let V := S.filter (fun x => (S.filter fun y => x < y).card < t)
  have hl : U.card ≤ 2*t := left_count S _
  have hr : V.card ≤ t := left_count (α := αᵒᵈ) S _
  have sub : S ⊆ S.filter (core t S) ∪ (U ∪ V) := by
    intro x hx
    by_cases h : core t S x
    · exact mem_union_left _ (mem_filter.mpr ⟨hx,h⟩)
    simp only [core,not_and,not_le] at h
    apply mem_union_right
    by_cases e : 2*t ≤ (S.filter fun y => y < x).card
    · exact mem_union_right _ (mem_filter.mpr ⟨hx,h e⟩)
    exact mem_union_left _ (mem_filter.mpr ⟨hx,lt_of_not_ge e⟩)
  have h := (card_le_card sub).trans (card_union_le _ _)
  have := card_union_le U V
  omega

theorem cutoff (S : Finset α) {t : ℕ} (ht : 0 < t) (hs : t ≤ S.card) :
    ∃ a : α, (S.filter fun x => x ≤ a).card = t := by
  let U := S.filter fun a => t ≤ (S.filter fun x => x ≤ a).card
  have h : S.Nonempty := card_pos.mp (ht.trans_le hs)
  have he : U.Nonempty := by
    have e : S.filter (fun x => x ≤ S.max' h) = S := filter_true_of_mem (fun x hx => le_max' S x hx)
    exact ⟨_,mem_filter.mpr ⟨max'_mem S h,by rwa [e]⟩⟩
  let a := U.min' he
  let V := S.filter fun x => x ≤ a
  have lower : t ≤ V.card := (mem_filter.mp (min'_mem U he)).2
  refine ⟨a,le_antisymm ?_ lower⟩
  have va : a ∈ V := mem_filter.mpr ⟨(mem_filter.mp (min'_mem U he)).1,le_rfl⟩
  by_contra! hh
  change t < V.card at hh
  have hs' : t ≤ (V.erase a).card := by rw [card_erase_of_mem va]; omega
  have ne := card_pos.mp (ht.trans_le hs')
  let b := (V.erase a).max' ne
  obtain ⟨notEq,vb⟩ := mem_erase.mp (max'_mem (V.erase a) ne)
  obtain ⟨sb,le⟩ := mem_filter.mp vb
  have sub : V.erase a ⊆ S.filter (fun x => x ≤ b) := fun x hx => mem_filter.mpr
    ⟨(mem_filter.mp (mem_of_mem_erase hx)).1,le_max' _ _ hx⟩
  exact notEq (le_antisymm le (min'_le U b (mem_filter.mpr ⟨sb,hs'.trans (card_le_card sub)⟩)))

theorem key_order {α β : Type} [LinearOrder α] (f : β → α) :
    ∃ o : LinearOrder β, @Monotone β α o.toPreorder _ f := by
  let _ : LinearOrder β := linearOrderOfSTO WellOrderingRel
  let g := fun i => toLex (f i,i)
  have step : ∀ i j, g i ≤ g j → f i ≤ f j := by
    intro i j h
    rcases Prod.Lex.toLex_le_toLex.mp h with h|h
    · exact h.le
    · exact h.1.le
  let o : LinearOrder β := LinearOrder.lift' g (fun _ _ e => (Prod.mk.inj (toLex.injective e)).2)
  exact ⟨o,fun {i j} => step i j⟩

variable {R : β → α → Prop} {P : Finset α} {S : Finset β} {t : ℕ}

private theorem one_sided {U V : Finset α} (h : (U ∩ V).card < t) {A : Finset α}
    (ha : A ⊆ U) (hc : t ≤ A.card) : ∃ x ∈ A, x ∉ V := by
  by_contra! e
  have sub : A ⊆ U ∩ V := fun x hx => mem_inter.mpr ⟨ha hx,e x hx⟩
  exact h.not_ge (hc.trans (card_le_card sub))

theorem later_hits (no : Forbidden R) {a b : β}
    (h : ((P.filter (R a)) ∩ (P.filter (R b))).card < t)
    {i j x : α} (le : i ≤ j)
    (ha : ((P.filter (R a)).filter fun z => z ≤ i).card = t)
    (hb : ((P.filter (R b)).filter fun z => z ≤ j).card = t)
    (c : core t (P.filter (R b)) x) (ra : R a x) : R b x := by
  by_contra miss
  obtain ⟨u,hu,out⟩ := one_sided h (filter_subset _ _) ha.ge
  obtain ⟨pu,ui⟩ := mem_filter.mp hu
  have bu : ¬ R b u := fun rb => out (mem_filter.mpr ⟨(mem_filter.mp pu).1,rb⟩)
  have h' := h
  rw [inter_comm] at h'
  let V := P.filter (R b)
  let L := V.filter fun z => z < x
  let M := V.filter fun z => j < z ∧ z < x
  have hM : t ≤ M.card := by
    have sub : L ⊆ (V.filter fun z => z ≤ j) ∪ M := by
      intro y hy
      obtain ⟨hy,lt⟩ := mem_filter.mp hy
      rcases le_or_gt y j with e|e
      · exact mem_union_left _ (mem_filter.mpr ⟨hy,e⟩)
      exact mem_union_right _ (mem_filter.mpr ⟨hy,e,lt⟩)
    have bound : 2*t ≤ (V.filter fun z => z ≤ j).card + M.card :=
      c.1.trans ((card_le_card sub).trans (card_union_le _ _))
    rw [show (V.filter fun z => z ≤ j).card = t from hb] at bound
    omega
  obtain ⟨v,hv,nv⟩ := one_sided h' (filter_subset _ _) hM
  obtain ⟨pv,jv,vx⟩ := mem_filter.mp hv
  obtain ⟨w,hw,nw⟩ := one_sided h' (filter_subset _ _) c.2
  obtain ⟨pw,xw⟩ := mem_filter.mp hw
  exact no a b u v x w ((ui.trans le).trans_lt jv) vx xw (mem_filter.mp pu).2 bu
    (mem_filter.mp pv).2 (fun r => nv (mem_filter.mpr ⟨(mem_filter.mp pv).1,r⟩)) ra miss
    (mem_filter.mp pw).2 (fun r => nw (mem_filter.mpr ⟨(mem_filter.mp pw).1,r⟩))

/-- 先删去每条迹的两端，再按第 t 个点的次序扫描活动区间。 -/
theorem incidence (no : Forbidden R) (ht : 0 < t) (free : IsKt2FreeOn R P t S) :
    (∑ a ∈ S, (P.filter (R a)).card) ≤ P.card + 6*t*S.card := by
  rcases P.eq_empty_or_nonempty with e|⟨x₀,h₀⟩
  · simp [e]
  rcases S.eq_empty_or_nonempty with e|⟨b₀,hb₀⟩
  · simp [e]
  let _ : Nonempty β := ⟨b₀⟩
  let U := fun a => P.filter (R a)
  have cut (a : β) : ∃ i, t ≤ (U a).card → ((U a).filter fun z => z ≤ i).card = t := by
    by_cases h : t ≤ (U a).card
    · obtain ⟨i,e⟩ := cutoff _ ht h
      exact ⟨i,fun _ => e⟩
    exact ⟨x₀,fun e => (h e).elim⟩
  choose key spec using cut
  obtain ⟨o,ordered⟩ := key_order key
  let _ : LinearOrder β := o
  let L := fun x => S.filter (fun a => core t (U a) x)
  let H := P.biUnion fun x => adj (L x)
  have small : H.card ≤ 3*S.card := by
    apply (sweep L _ P).trans
    · apply Nat.mul_le_mul_left
      apply card_le_card
      intro a ha
      obtain ⟨x,_,h⟩ := mem_biUnion.mp ha
      exact (mem_filter.mp h).1
    · intro x y z h k a hx hz
      exact mem_filter.mpr ⟨(mem_filter.mp hx).1,core_conv h k (mem_filter.mp hx).2 (mem_filter.mp hz).2⟩
  have pair (a b : β) (ha : a ∈ S) (hb : b ∈ S) (ne : a ≠ b) :
      (U a ∩ U b).card < t := by
    have e : U a ∩ U b = P.filter (fun x => R a x ∧ R b x) := by
      ext; simp [U]; tauto
    rw [e]
    exact free _ ha _ hb ne
  let D := fun x => (L x).filter fun a => R a x
  let K := fun x => H.filter (fun e => R e.1 x ∧ R e.2 x)
  have hx (x : α) (px : x ∈ P) : (D x).card ≤ 1+(K x).card := by
    apply suffix _ _ _ (fun _ h => mem_biUnion.mpr ⟨x,px,h⟩)
    intro a ha b hb lt r
    obtain ⟨ha,ca⟩ := mem_filter.mp ha
    obtain ⟨hb,cb⟩ := mem_filter.mp hb
    exact later_hits no (pair _ _ ha hb lt.ne) (ordered lt.le)
      (spec a (ca.2.trans (card_filter_le _ _))) (spec b (cb.2.trans (card_filter_le _ _))) cb r
  have he (e : β × β) (pe : e ∈ H) :
      (P.filter (fun x => R e.1 x ∧ R e.2 x)).card ≤ t := by
    obtain ⟨x,_,h⟩ := mem_biUnion.mp pe
    obtain ⟨a,b,ne,_⟩ := adj_mem.mp h
    exact (free _ (mem_filter.mp a).1 _ (mem_filter.mp b).1 ne.ne).le
  have ke : (∑ x ∈ P, (K x).card) ≤ H.card*t := by
    have e := sum_le_sum he
    rw [sum_const,smul_eq_mul] at e
    simp only [K,card_filter] at e ⊢
    rw [sum_comm]
    exact e
  have de : (∑ a ∈ S, ((U a).filter (core t (U a))).card) = ∑ x ∈ P, (D x).card := by
    have eq (a : β) : (U a).filter (core t (U a)) =
        P.filter (fun x => core t (U a) x ∧ R a x) := by ext; simp [U,and_left_comm,and_comm,and_assoc]
    simp only [eq,D,L,filter_filter,card_filter]
    rw [sum_comm]
  have hs := sum_le_sum hx
  rw [sum_add_distrib,sum_const,smul_eq_mul,mul_one] at hs
  have h := sum_le_sum (s := S) (fun a _ => core_loss (U a) t)
  rw [sum_add_distrib,de,sum_const,smul_eq_mul] at h
  change (∑ a ∈ S, (U a).card) ≤ _
  linarith only [h,hs,ke,Nat.mul_le_mul_right t small]

end
end EpsNets3D.Alternation
