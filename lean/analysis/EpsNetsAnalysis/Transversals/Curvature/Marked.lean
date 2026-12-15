module

public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Alternation

theorem paired {β : Type} [LinearOrder β] (S : Finset β) (R C : β → Prop) (H : Finset (β × β)) (inc : adj S ⊆ H)
    (up : ∀ a ∈ S, ∀ b ∈ S, a < b → R a → C b) :
    (S.filter R).card ≤ 1+(H.filter (fun e => R e.1 ∧ C e.2)).card := by
  let T := S.filter R
  rcases T.eq_empty_or_nonempty with h|h
  · change T.card ≤ _; simp [h]
  let m := T.max' h
  have sub : T.erase m ⊆ (H.filter (fun e => R e.1 ∧ C e.2)).image Prod.fst := by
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

variable {α β : Type} [LinearOrder α] {R C : β → α → Prop} {P : Finset α} {S : Finset β} {t : ℕ}

/-- 每个私有标记必须排除对手的整条迹，允许各列只标记任意一部分出现。 -/
def NoFour (R C : β → α → Prop) : Prop :=
  ∀ a b x y z w, x < y → y < z → z < w →
    R a x → ¬C b x → R b y → ¬C a y → R a z → ¬C b z → R b w → ¬C a w → False

theorem private_row {U V : Finset α} (h : (U ∩ V).card < t) {A : Finset α}
    (ha : A ⊆ U) (hc : t ≤ A.card) : ∃ x ∈ A, x ∉ V := by
  by_contra! e
  have sub : A ⊆ U ∩ V := fun x hx => mem_inter.mpr ⟨ha hx,e x hx⟩
  exact h.not_ge (hc.trans (card_le_card sub))

theorem later_full (no : NoFour R C) {a b : β}
    (h : ((P.filter (R a)) ∩ (P.filter (C b))).card < t)
    (h' : ((P.filter (R b)) ∩ (P.filter (C a))).card < t)
    {i j x : α} (le : i ≤ j)
    (ha : ((P.filter (R a)).filter fun z => z ≤ i).card = t)
    (hb : ((P.filter (R b)).filter fun z => z ≤ j).card = t)
    (c : core t (P.filter (R b)) x) (ra : R a x) : C b x := by
  by_contra miss
  obtain ⟨u,hu,out⟩ := private_row h (filter_subset _ _) ha.ge
  obtain ⟨pu,ui⟩ := mem_filter.mp hu
  have bu : ¬ C b u := fun rb => out (mem_filter.mpr ⟨(mem_filter.mp pu).1,rb⟩)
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
  obtain ⟨v,hv,nv⟩ := private_row h' (filter_subset _ _) hM
  obtain ⟨pv,jv,vx⟩ := mem_filter.mp hv
  obtain ⟨w,hw,nw⟩ := private_row h' (filter_subset _ _) c.2
  obtain ⟨pw,xw⟩ := mem_filter.mp hw
  exact no a b u v x w ((ui.trans le).trans_lt jv) vx xw (mem_filter.mp pu).2 bu
    (mem_filter.mp pv).2 (fun r => nv (mem_filter.mpr ⟨(mem_filter.mp pv).1,r⟩)) ra miss
    (mem_filter.mp pw).2 (fun r => nw (mem_filter.mpr ⟨(mem_filter.mp pw).1,r⟩))

/-- 先删去每条迹的两端，再按第 t 个点的次序扫描活动区间。 -/
theorem marked (no : NoFour R C) (ht : 0 < t)
    (free : ∀ a ∈ S, ∀ b ∈ S, a ≠ b → (P.filter (fun x => R a x ∧ C b x)).card < t) :
    (∑ a ∈ S, (P.filter (R a)).card) ≤ P.card + (6*t-3)*S.card := by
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
      (U a ∩ P.filter (C b)).card < t := by
    have e : U a ∩ P.filter (C b) = P.filter (fun x => R a x ∧ C b x) := by
      ext; simp [U]; tauto
    rw [e]
    exact free _ ha _ hb ne
  let D := fun x => (L x).filter fun a => R a x
  let K := fun x => H.filter (fun e => R e.1 x ∧ C e.2 x)
  have hx (x : α) (px : x ∈ P) : (D x).card ≤ 1+(K x).card := by
    apply paired (L x) (fun a => R a x) (fun a => C a x) H (fun _ h => mem_biUnion.mpr ⟨x,px,h⟩)
    intro a ha b hb lt r
    obtain ⟨ha,ca⟩ := mem_filter.mp ha
    obtain ⟨hb,cb⟩ := mem_filter.mp hb
    exact later_full no (pair _ _ ha hb lt.ne) (pair _ _ hb ha lt.ne') (ordered lt.le)
      (spec a (ca.2.trans (card_filter_le _ _))) (spec b (cb.2.trans (card_filter_le _ _))) cb r
  have he (e : β × β) (pe : e ∈ H) :
      (P.filter (fun x => R e.1 x ∧ C e.2 x)).card ≤ t-1 := by
    obtain ⟨x,_,h⟩ := mem_biUnion.mp pe
    obtain ⟨a,b,ne,_⟩ := adj_mem.mp h
    have bnd := free _ (mem_filter.mp a).1 _ (mem_filter.mp b).1 ne.ne
    omega
  have ke : (∑ x ∈ P, (K x).card) ≤ H.card*(t-1) := by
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
  rw [show 6*t-3 = 3*t + 3*(t-1) by omega]
  linarith only [h,hs,ke,Nat.mul_le_mul_right (t-1) small]

end
end EpsNets3D.Transversals.Curvature
