module

public import EpsNetsAnalysis.TwoB.Growth

@[expose] public section

namespace EpsNets3D.TwoB.DS
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [LinearOrder X] {S T : Finset X} {f : X → V} {b : X → ℕ} {m : ℕ}

/-- 以下三个条件只禁止交替子序列，允许原词有相邻重复。 -/
def One (f : X → V) (S : Finset X) : Prop :=
  ∀ x ∈ S, ∀ y ∈ S, ∀ z ∈ S, x < y → y < z → f x ≠ f y → f x = f z → False

def Two (f : X → V) (S : Finset X) : Prop :=
  ∀ x ∈ S, ∀ y ∈ S, ∀ z ∈ S, ∀ w ∈ S, x < y → y < z → z < w →
    f x ≠ f y → f x = f z → f y = f w → False

def Three (f : X → V) (S : Finset X) : Prop :=
  ∀ x ∈ S, ∀ y ∈ S, ∀ z ∈ S, ∀ w ∈ S, ∀ v ∈ S,
    x < y → y < z → z < w → w < v →
    f x ≠ f y → f x = f z → f y = f w → f z = f v → False

theorem Three.sub (h : Three f S) (s : T ⊆ S) : Three f T :=
  fun x a y b z c w d v e => h x (s a) y (s b) z (s c) w (s d) v (s e)

/-- 块允许为空，每块内部不重复。 -/
structure Blocks (f : X → V) (S : Finset X) (b : X → ℕ) (m : ℕ) : Prop where
  mono : ∀ x ∈ S, ∀ y ∈ S, x < y → b x ≤ b y
  below : ∀ x ∈ S, b x < m
  inj : ∀ x ∈ S, ∀ y ∈ S, b x = b y → f x = f y → x = y

theorem Blocks.sub (h : Blocks f S b m) (s : T ⊆ S) : Blocks f T b m :=
  ⟨fun x a y c => h.mono x (s a) y (s c),fun x a => h.below x (s a),
    fun x a y c => h.inj x (s a) y (s c)⟩

theorem Blocks.small (h : Blocks f S b m) : S.card ≤ (S.image f).card*m := by
  rw [← card_range m, ← card_product]
  apply card_le_card_of_injOn (fun x => (f x,b x))
  · exact fun x hx => mem_product.mpr ⟨mem_image_of_mem _ hx,mem_range.mpr (h.below x hx)⟩
  · exact fun x hx y hy e => h.inj _ hx _ hy (Prod.mk.inj e).2 (Prod.mk.inj e).1

def first (S : Finset X) (f : X → V) :=
  S.filter (fun x => ∀ y ∈ S, f y = f x → x ≤ y)

def last (S : Finset X) (f : X → V) :=
  S.filter (fun x => ∀ y ∈ S, f y = f x → y ≤ x)

theorem card_first (S : Finset X) (f : X → V) : (first S f).card ≤ (S.image f).card := by
  apply card_le_card_of_injOn f
  · exact fun x h => mem_image_of_mem _ (mem_filter.mp h).1
  · intro x hx y hy e
    obtain ⟨a,p⟩ := mem_filter.mp hx
    obtain ⟨b,q⟩ := mem_filter.mp hy
    exact le_antisymm (p y b e.symm) (q x a e)

theorem card_last (S : Finset X) (f : X → V) : (last S f).card ≤ (S.image f).card := by
  apply card_le_card_of_injOn f
  · exact fun x h => mem_image_of_mem _ (mem_filter.mp h).1
  · intro x hx y hy e
    obtain ⟨a,p⟩ := mem_filter.mp hx
    obtain ⟨b,q⟩ := mem_filter.mp hy
    exact le_antisymm (q x a e) (p y b e.symm)

theorem earlier {x : X} (hx : x ∈ S) (e : x ∉ first S f) :
    ∃ z ∈ S, f z = f x ∧ z < x := by
  by_contra! n
  exact e (mem_filter.mpr ⟨hx,n⟩)

theorem later {x : X} (hx : x ∈ S) (e : x ∉ last S f) :
    ∃ z ∈ S, f z = f x ∧ x < z := by
  by_contra! n
  exact e (mem_filter.mpr ⟨hx,n⟩)

theorem cut_bound (h : Blocks f S b m) (B : Finset X)
    (sep : ∀ x ∈ S, ∀ y ∈ S, x < y → x ∉ B → y ∉ B → b x ≠ b y) :
    S.card ≤ B.card + m := by
  have a : (S \ B).card ≤ (range m).card := by
    apply card_le_card_of_injOn b
    · exact fun x hx => mem_range.mpr (h.below _ (mem_sdiff.mp hx).1)
    · intro x hx y hy e
      obtain ⟨u,v⟩ := mem_sdiff.mp hx
      obtain ⟨w,z⟩ := mem_sdiff.mp hy
      exact le_antisymm (le_of_not_gt fun g => sep y w x u g z v e.symm)
        (le_of_not_gt fun g => sep x u y w g v z e)
  rw [card_range] at a
  have q := card_sdiff_add_card_inter S B
  have w := card_le_card (inter_subset_right (s₁ := S) (s₂ := B))
  omega

theorem Blocks.later {x y : X} (h : Blocks f S b m) (u : x ∈ S) (v : y ∈ S)
    (_l : x < y) (e : b x = b y) (a : x ∉ last S f) :
    ∃ z ∈ S, f z = f x ∧ y < z := by
  obtain ⟨z,hz,fz,lt⟩ := DS.later u a
  refine ⟨z,hz,fz,?_⟩
  by_contra! hf
  have t : b z ≤ b y := hf.eq_or_lt.elim (fun r => r ▸ le_rfl) (h.mono _ hz _ v)
  exact lt.ne (h.inj _ u _ hz (le_antisymm (h.mono _ u _ hz lt) (e ▸ t)) fz.symm)

theorem Blocks.earlier {x y : X} (h : Blocks f S b m) (u : x ∈ S) (v : y ∈ S)
    (_l : x < y) (e : b x = b y) (a : y ∉ first S f) :
    ∃ z ∈ S, f z = f y ∧ z < x := by
  obtain ⟨z,hz,fz,lt⟩ := DS.earlier v a
  refine ⟨z,hz,fz,?_⟩
  by_contra! hf
  have t : b x ≤ b z := hf.eq_or_lt.elim (fun r => (congrArg b r).le) (h.mono _ u _ hz)
  exact lt.ne (h.inj _ hz _ v (le_antisymm (h.mono _ hz _ v lt) (e ▸ t)) fz)

theorem bound_one (h : Blocks f S b m) (u : One f S) : S.card ≤ (S.image f).card + m := by
  apply le_trans _ (Nat.add_le_add_right (card_last S f) m)
  apply cut_bound h
  intro x hx y hy lt a _ e
  obtain ⟨z,hz,eq,l⟩ := h.later hx hy lt e a
  exact u x hx y hy z hz lt l (fun t => lt.ne (h.inj _ hx _ hy e t)) eq.symm

theorem bound_two (h : Blocks f S b m) (u : Two f S) : S.card ≤ 2*(S.image f).card + m := by
  have v : (first S f ∪ last S f).card ≤ 2*(S.image f).card := by
    rw [two_mul]
    exact (card_union_le _ _).trans (Nat.add_le_add (card_first _ _) (card_last _ _))
  apply le_trans _ (Nat.add_le_add_right v m)
  apply cut_bound h
  intro x hx y hy lt a c e
  obtain ⟨z,hz,ez,l⟩ := h.later hx hy lt e (fun r => a (mem_union_right _ r))
  obtain ⟨w,hw,ew,p⟩ := h.earlier hx hy lt e (fun r => c (mem_union_left _ r))
  exact u w hw x hx y hy z hz p lt l
    (fun t => lt.ne (h.inj _ hx _ hy e (t.symm.trans ew))) ew ez.symm


end
end EpsNets3D.TwoB.DS
