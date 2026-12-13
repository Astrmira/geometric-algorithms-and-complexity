module

public import EpsNetsAnalysis.TwoB.SweepTable

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X Y V : Type} {S : Finset V} {Z : Finset X} {U : V → X → Prop} {g : V → Y}
  {p : X → Pt} {a b c d : X} {i j : V}

variable {C : Type} [Fintype C] {f : V → C}

def Colorable (U : V → X → Prop) (S : Finset V) (g : V → Y) (p : X → Pt) (f : V → C) :=
  ∀ j, PlaneTable U (group S f j) g p

omit [Fintype C] in
theorem Colorable.sub {R : Finset V} (h : Colorable U S g p f) (s : R ⊆ S) :
    Colorable U R g p f := fun j =>
  (h j).sub (fun _ a => group_in.mpr ⟨s (group_in.mp a).1,(group_in.mp a).2⟩)

theorem Colorable.simple (h : Colorable U S g p f) (inj : Set.InjOn (traceOn U Z) ↑S)
    (two : ∀ i ∈ S, (traceOn U Z i).card = 2) :
    countOn U S g Z ≤ 14*Fintype.card C*Z.card := by
  let H := fun j x => (rows U (group S f j) x).image g
  have sub (x) : (rows U S x).image g ⊆ univ.biUnion (fun j => H j x) := by
    intro y hy
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hy
    obtain ⟨v,w⟩ := in_rows.mp hi
    exact mem_biUnion.mpr ⟨f i,mem_univ _,
      mem_image_of_mem _ (in_rows.mpr ⟨group_in.mpr ⟨v,rfl⟩,w⟩)⟩
  have e (j) : ∑ x ∈ Z, (H j x).card ≤ 14*Z.card :=
    (h j).count (inj.mono (filter_subset _ _)) (fun _ a => two _ (group_in.mp a).1)
  have a := sum_le_sum (s := Z) (fun x _ => (card_le_card (sub x)).trans card_biUnion_le)
  rw [sum_comm] at a
  apply a.trans
  apply (sum_le_sum (fun j _ => e j)).trans_eq
  rw [sum_const,card_univ,smul_eq_mul]
  ring

def paired (U : V → X → Prop) (S : Finset V) (Z : Finset X) :=
  S.filter (fun i => (traceOn U Z i).card = 2)

theorem countOn_split (U : V → X → Prop) (S R : Finset V) (g : V → Y) (Z : Finset X)
    (two : ∀ i ∈ S, (traceOn U Z i).card = 2) :
    countOn U S g Z ≤ countOn U R g Z + 2*(S \ R).card := by
  have sub (x : X) :
      (rows U S x).image g ⊆ (rows U R x).image g ∪ (rows U (S \ R) x).image g := by
    intro y a
    obtain ⟨i,b,rfl⟩ := mem_image.mp a
    obtain ⟨si,u⟩ := in_rows.mp b
    by_cases m : i ∈ R
    · exact mem_union_left _ (mem_image_of_mem _ (in_rows.mpr ⟨m,u⟩))
    · exact mem_union_right _
        (mem_image_of_mem _ (in_rows.mpr ⟨mem_sdiff.mpr ⟨si,m⟩,u⟩))
  have r (x) := (card_le_card (sub x)).trans ((card_union_le _ _).trans
    (Nat.add_le_add_left card_image_le _))
  have h := sum_le_sum (s := Z) (fun x _ => r x)
  rw [sum_add_distrib] at h
  apply h.trans
  apply Nat.add_le_add_left
  have u : ∑ x ∈ Z, (rows U (S \ R) x).card = ∑ i ∈ S \ R, (traceOn U Z i).card := by
    simp only [rows,traceOn,card_filter_sum]
    rw [sum_comm]
  rw [u]
  have w := sum_congr (s₁ := S \ R) rfl (fun i a => two i (mem_sdiff.mp a).1)
  rw [w,sum_const,smul_eq_mul,mul_comm]

variable [Fintype X]

def twoHit (W Z : Finset X) : ℕ := if 2 ≤ (W ∩ Z).card then 1 else 0

def collision (U : V → X → Prop) (S : Finset V) (Z : Finset X) :=
  ∑ i ∈ S, ∑ j ∈ S.erase i, twoHit (col U i ∩ col U j) Z

theorem duplicates {R : Finset V}
    (s : R ⊆ paired U S Z)
    (h : ∀ i ∈ paired U S Z, ∃ j ∈ R, traceOn U Z j = traceOn U Z i) :
    (paired U S Z \ R).card ≤ collision U S Z := by
  let T := paired U S Z \ R
  have b (i : V) (m : i ∈ T) : 1 ≤ ∑ j ∈ S.erase i, twoHit (col U i ∩ col U j) Z := by
    obtain ⟨q,w⟩ := mem_sdiff.mp m
    obtain ⟨j,hj,e⟩ := h i q
    have jj : j ∈ S.erase i :=
      mem_erase.mpr ⟨fun v => w (v ▸ hj),(mem_filter.mp (s hj)).1⟩
    have sub : traceOn U Z i ⊆ col U i ∩ col U j ∩ Z := by
      intro x hx
      obtain ⟨a,b⟩ := in_trace.mp hx
      have d : U j x := (in_trace.mp (show x ∈ traceOn U Z j by rwa [e])).2
      exact mem_inter.mpr ⟨mem_inter.mpr ⟨in_col.mpr b,in_col.mpr d⟩,a⟩
    have le : 2 ≤ (col U i ∩ col U j ∩ Z).card :=
      (mem_filter.mp q).2.ge.trans (card_le_card sub)
    apply le_trans _ (single_le_sum (f := fun j => twoHit (col U i ∩ col U j) Z)
      (fun _ _ => Nat.zero_le _) jj)
    simp only [twoHit,le,↓reduceIte,le_refl]
  have a := sum_le_sum (s := T) b
  have u : T ⊆ S := fun _ v => (mem_filter.mp (mem_sdiff.mp v).1).1
  rw [sum_const,smul_eq_mul,mul_one] at a
  exact a.trans (sum_le_sum_of_subset u)

/-- 同端点的额外列只向自己的有序重边索引付费一次。 -/
theorem Colorable.estimate (pl : Colorable U S g p f) (Z : Finset X) :
    countOn U (paired U S Z) g Z ≤ 14*Fintype.card C*Z.card + 2*collision U S Z := by
  let T := paired U S Z
  obtain ⟨R,s,inj,e⟩ := DS.representatives T (traceOn U Z)
  have q : T ⊆ S := filter_subset _ _
  have a : ∀ i ∈ T, ∃ j ∈ R, traceOn U Z j = traceOn U Z i := by
    intro i hi
    have sub := image_subset_image (f := traceOn U Z) s
    have eq : R.image (traceOn U Z) = T.image (traceOn U Z) :=
      eq_of_subset_of_card_le sub (by rw [card_image_of_injOn inj]; exact e.le)
    have v : traceOn U Z i ∈ R.image (traceOn U Z) := by
      rw [eq]
      exact mem_image_of_mem _ hi
    exact mem_image.mp v
  have two (i) (hi : i ∈ T) : (traceOn U Z i).card = 2 := (mem_filter.mp hi).2
  exact (countOn_split U T R g Z two).trans (Nat.add_le_add
    ((pl.sub (s.trans q)).simple inj (fun _ r => two _ (s r)))
    (Nat.mul_le_mul_left _ (duplicates s a)))

end
end EpsNets3D.TwoB.Upper
