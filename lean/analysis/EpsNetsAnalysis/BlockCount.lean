module

public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.BlockCount
noncomputable section
open scoped Classical
open Finset




variable {α β : Type} [LinearOrder α] {R : β → α → Prop} {P L U : Finset α}
  {S : Finset β} {a b : β} {s p : ℕ}

/-- 每行最多取一次，允许一行同时含两个符号。 -/
def Alt (R : β → α → Prop) (P : Finset α) (a b : β) (s : ℕ) :=
  ∃ f : ℕ → α, (∀ i < s, f i ∈ P ∧ R (if i%2 = 0 then a else b) (f i)) ∧
    ∀ i j, i < j → j < s → f i < f j

def Free (R : β → α → Prop) (P : Finset α) (S : Finset β) (s : ℕ) :=
  ∀ a ∈ S, ∀ b ∈ S, a ≠ b → ¬ Alt R P a b s

def wt (R : β → α → Prop) (P : Finset α) (S : Finset β) :=
  ∑ a ∈ S, (P.filter (R a)).card

def live (R : β → α → Prop) (L : Finset α) (S : Finset β) :=
  S.filter fun a => ∃ x ∈ L, R a x

theorem Alt.last (lt : ∀ x ∈ L, ∀ y ∈ U, x < y) (h : Alt R L a b s)
    (ha : a ∈ live R U S) (hb : b ∈ live R U S) : Alt R (L ∪ U) a b (s+1) := by
  obtain ⟨f,hf,mono⟩ := h
  have hh : (if s%2 = 0 then a else b) ∈ live R U S := by split <;> assumption
  obtain ⟨y,hy,ry⟩ := (mem_filter.mp hh).2
  refine ⟨fun i => if i = s then y else f i,?_,?_⟩
  · intro i hi
    by_cases e : i = s
    · subst i
      exact ⟨by simpa using mem_union_right L hy,by simpa using ry⟩
    simp only [ite_eq_right e]
    exact ⟨mem_union_left _ (hf i (by omega)).1,(hf i (by omega)).2⟩
  intro i j hij hj
  simp only [ite_eq_right (show i ≠ s by omega)]
  split
  · exact lt _ (hf i (by omega)).1 _ hy
  · exact mono i j hij (by omega)

theorem Alt.first (lt : ∀ x ∈ L, ∀ y ∈ U, x < y) (h : Alt R U a b s)
    (hb : b ∈ live R L S) : Alt R (L ∪ U) b a (s+1) := by
  obtain ⟨f,hf,mono⟩ := h
  obtain ⟨x,hx,rx⟩ := (mem_filter.mp hb).2
  refine ⟨fun i => if i = 0 then x else f (i-1),?_,?_⟩
  · rintro (_|i) hi
    · simp [hx,rx]
    obtain ⟨hu,hr⟩ := hf i (by omega)
    simp only [Nat.succ_ne_zero,ite_false,Nat.add_sub_cancel]
    refine ⟨mem_union_right _ hu,?_⟩
    rwa [show (if (i+1)%2 = 0 then b else a) = (if i%2 = 0 then a else b) by
      split_ifs <;> first | rfl | omega]
  intro i j hij hj
  simp only [ite_eq_right (show j ≠ 0 by omega)]
  split
  · exact lt _ hx _ (hf _ (by omega)).1
  · exact mono _ _ (by omega) (by omega)

theorem halves (P : Finset α) (hp : P.card ≤ 2^(p+1)) :
    ∃ L U : Finset α, P = L ∪ U ∧ L.card + U.card = P.card ∧
      L.card ≤ 2^p ∧ U.card ≤ 2^p ∧ ∀ x ∈ L, ∀ y ∈ U, x < y := by
  by_cases h : P.card ≤ 2^p
  · exact ⟨P,∅,by simp [h]⟩
  obtain ⟨t,ht⟩ := Alternation.cutoff P (show 0 < 2^p by positivity) (by omega)
  let L := P.filter fun x => x ≤ t
  let U := P.filter fun x => ¬ x ≤ t
  have e : L.card + U.card = P.card := card_filter_add_card_filter_not _
  rw [pow_succ] at hp
  refine ⟨L,U,(filter_union_filter_not_eq ..).symm,e,ht.le,?_,?_⟩
  · change L.card = 2^p at ht
    omega
  exact fun _ hx _ hy => (mem_filter.mp hx).2.trans_lt (not_le.mp (mem_filter.mp hy).2)

omit [LinearOrder α] in
theorem wt_live : wt R P S = wt R P (live R P S) := by
  symm
  apply sum_subset (filter_subset _ _)
  intro a ha hh
  exact card_eq_zero.mpr (eq_empty_of_forall_notMem fun x hx =>
    hh (mem_filter.mpr ⟨ha,x,mem_filter.mp hx⟩))

omit [LinearOrder α] in
theorem wt_parts {T : Finset β} (sub : T ⊆ S) :
    wt R P S = wt R P (S \ T) + wt R P T := (sum_sdiff sub).symm

theorem wt_split (lt : ∀ x ∈ L, ∀ y ∈ U, x < y) :
    wt R (L ∪ U) S = wt R L S + wt R U S := by
  unfold wt
  rw [← sum_add_distrib]
  refine sum_congr rfl fun i _ => ?_
  rw [filter_union,card_union_of_disjoint]
  exact disjoint_left.mpr fun _ hx hy => (lt _ (mem_filter.mp hx).1 _ (mem_filter.mp hy).1).false


theorem Free.sub {T : Finset β} (h : Free R P S s) (u : L ⊆ P) (v : T ⊆ S) :
    Free R L T s := by
  rintro a ha b hb e ⟨f,hf,m⟩
  exact h a (v ha) b (v hb) e ⟨f,fun i hi => ⟨u (hf i hi).1,(hf i hi).2⟩,m⟩

theorem bound [Nonempty α] (hp : P.card ≤ 2^p) (hf : Free R P S s) :
    wt R P S ≤ 2^s*S.card + (p+1)^s*P.card := by
  induction p generalizing P S s with
  | zero =>
    have le : wt R P S ≤ ∑ _ ∈ S, 1 :=
      sum_le_sum fun _ _ => (card_filter_le ..).trans (by simpa using hp)
    simp only [sum_const,smul_eq_mul,mul_one] at le
    exact le.trans ((Nat.le_mul_of_pos_left _ (by positivity : 0 < 2^s)).trans
      (Nat.le_add_right _ _))
  | succ p ih =>
    cases s with
    | zero =>
      have one : S.card ≤ 1 := card_le_one.mpr fun a ha b hb => by
        by_contra ne
        exact hf a ha b hb ne ⟨fun _ => Classical.arbitrary α,by simp,by simp⟩
      have le : wt R P S ≤ ∑ _ ∈ S, P.card := sum_le_sum fun _ _ => card_filter_le ..
      simp only [sum_const,smul_eq_mul,pow_zero,one_mul] at le ⊢
      exact le.trans ((Nat.mul_le_mul_right _ one).trans (by simp))
    | succ s =>
      obtain ⟨L,U,e,size,hl,hu,lt⟩ := halves P hp
      subst P
      let A := live R L S
      let B := live R U S
      let G := A ∩ B
      have asub : A ⊆ S := filter_subset _ _
      have bsub : B ⊆ S := filter_subset _ _
      have ga : G ⊆ A := inter_subset_left
      have gb : G ⊆ B := inter_subset_right
      have fl : Free R L G s := by
        intro a ha b hb ne alt
        exact hf a (asub (ga ha)) b (asub (ga hb)) ne (alt.last lt (gb ha) (gb hb))
      have fu : Free R U G s := by
        intro a ha b hb ne alt
        exact hf b (asub (ga hb)) a (asub (ga ha)) ne.symm (alt.first lt (ga hb))
      have h1 := ih hl (hf.sub subset_union_left (sdiff_subset.trans asub) (T := A \ G))
      have h2 := ih hu (hf.sub subset_union_right (sdiff_subset.trans bsub) (T := B \ G))
      have h3 := ih hl fl
      have h4 := ih hu fu
      have counts : (A \ G).card + (B \ G).card + G.card ≤ S.card := by
        have e : (A ∪ B).card + G.card = A.card + B.card := card_union_add_card_inter _ _
        have k := card_le_card (union_subset asub bsub)
        rw [card_sdiff_of_subset ga,card_sdiff_of_subset gb]
        have s1 := card_le_card ga
        have s2 := card_le_card gb
        omega
      have pow : (p+1)^(s+1)+(p+1)^s ≤ (p+1+1)^(s+1) := by
        rw [pow_succ,pow_succ]
        simpa only [mul_add,mul_one] using
          Nat.mul_le_mul_right (p+1+1) (Nat.pow_le_pow_left (Nat.le_succ (p+1)) s)
      rw [wt_split lt,wt_live (P := L),wt_live (P := U),wt_parts ga,wt_parts gb,← size]
      have c := Nat.mul_le_mul_left (2^(s+1)) counts
      rw [pow_succ] at c h1 h2 ⊢
      linarith only [c,h1,h2,h3,h4,Nat.mul_le_mul_right (L.card+U.card) pow]


/- 按公共内点的极角排序。两列至多相交一次时，十二次交替至少有半段全为排他的六次交替。 -/
omit [LinearOrder α] in
theorem polar [Nonempty α] (hp : P.card ≤ 2^p)
    (rare : ∀ a b, a ≠ b → ∀ x y, R a x → R b x → R a y → R b y → x = y)
    (z : ℝ × ℝ) (pt : α → ℝ × ℝ) (F : β → SemiAxisEllipse2 ℝ)
    (pole : ∀ a, (F a).contains z)
    (rep : ∀ a x, R a x ↔ (F a).contains (pt x)) :
    wt R P S ≤ 2^12*S.card + (p+1)^12*P.card := by
  obtain ⟨o,mono⟩ := Alternation.key_order (fun i => toLex (polarTier z (pt i),polarU z (pt i)))
  let _ : LinearOrder α := o
  apply bound hp
  rintro a _ b _ ne ⟨f,hf,inc⟩
  have bad (j : ℕ) (hj : j ≤ 6) (ev : j%2 = 0) :
      ∃ i : Fin 6, R a (f (j+i.val)) ∧ R b (f (j+i.val)) := by
    by_contra h
    apply origin_stabbed_ellipses_no_six_polar_alternation z (F a) (F b) (pole a) (pole b)
      (fun k => pt (f (j+k.val)))
    · intro i
      exact Prod.Lex.toLex_le_toLex.mp (mono (inc (j+i.val) (j+(i.val+1)) (by omega) (by omega)).le)
    intro i
    have r := (hf (j+i.val) (by omega)).2
    have g : ¬(R a (f (j+i.val)) ∧ R b (f (j+i.val))) := fun c => h ⟨i,c⟩
    simp only [← rep]
    split
    · rw [ite_eq_left (show (j+i.val)%2 = 0 by omega)] at r
      exact ⟨r,fun e => g ⟨r,e⟩⟩
    · rw [ite_eq_right (show (j+i.val)%2 ≠ 0 by omega)] at r
      exact ⟨r,fun e => g ⟨e,r⟩⟩
  obtain ⟨i,ai,bi⟩ := bad 0 (by decide) rfl
  obtain ⟨j,aj,bj⟩ := bad 6 (by decide) rfl
  exact (inc (0+i.val) (6+j.val) (by omega) (by omega)).ne (rare a b ne _ _ ai bi aj bj)

end
end EpsNets3D.BlockCount
