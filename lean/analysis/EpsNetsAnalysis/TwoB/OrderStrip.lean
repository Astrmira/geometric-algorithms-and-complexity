module

public import EpsNetsAnalysis.TwoB.OrderGrid

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] {I S : Finset V} {U B : V → X → Prop}
  {t D L : ℕ} {z : X → ℝ} {e i j : V} {a b : X}

/-- 带标记的一个有序组。区间性质只在至少被某一列标记的行上要求。 -/
structure Strip (U B : V → X → Prop) (I : Finset V) (z : X → ℝ) (t : ℕ) : Prop where
  inj : Function.Injective z
  sub : ∀ i ∈ I, ∀ x, B i x → U i x
  mass : ∀ i ∈ I, 128*t ≤ 8*(col B i).card
  between : ∀ i ∈ I, ∀ j ∈ I, ∀ x y w, B i x → B i y → B j w → U i w →
    z x ≤ z w → z w ≤ z y → B i w
  five : DS.NoFive I z B U

def coreRows (B : V → X → Prop) (z : X → ℝ) (t : ℕ) (i : V) (x : X) :=
  trimmed (col B i) z (2*t) x

def farRight (B : V → X → Prop) (z : X → ℝ) (t : ℕ) (b : X) (i : V) :=
  t ≤ (before (col B i) (reflected z) b).card

theorem Strip.flip (s : Strip U B I z t) : Strip U B I (reflected z) t := by
  refine ⟨reflect_inj s.inj,s.sub,s.mass,?_,?_⟩
  · intro i hi j hj x y w p q r u h k
    exact s.between i hi j hj y x w q p r u (neg_le_neg_iff.mp k) (neg_le_neg_iff.mp h)
  · intro i hi j hj n p q r v w m a b c f g h k l
    exact s.five _ hi _ hj n w v r q p (neg_lt_neg_iff.mp c) (neg_lt_neg_iff.mp b)
      (neg_lt_neg_iff.mp a) (neg_lt_neg_iff.mp m) l k h g f

@[simp] theorem core_flip (B : V → X → Prop) (z : X → ℝ) (t : ℕ) :
    coreRows B (reflected z) t = coreRows B z t := by
  funext i x
  simp only [coreRows,trim_reflect]

theorem core_mem {x : X} (h : coreRows B z t i x) : B i x := in_col.mp h.1

theorem Strip.core_mass (s : Strip U B I z t) (hi : i ∈ I) :
    128*t ≤ 16*(col (coreRows B z t) i).card := by
  have q : col (coreRows B z t) i = (col B i).filter (trimmed (col B i) z (2*t)) := by
    ext x
    rw [in_col,mem_filter]
    exact ⟨fun v => ⟨v.1,v⟩,And.right⟩
  rw [q]
  have := trim_count (col B i) s.inj (2*t)
  have := s.mass i hi
  omega

theorem Strip.sub_col (s : Strip U B I z t) (hi : i ∈ I) : col B i ⊆ col U i :=
  fun _ h => in_col.mpr (s.sub _ hi _ (in_col.mp h))

theorem Strip.overlap (s : Strip U B I z t) (hi : i ∈ I)
    (c : (col U i ∩ col U j).card < t) : (col B i ∩ col U j).card < t :=
  lt_of_le_of_lt (card_le_card (inter_subset_inter (s.sub_col hi) Subset.rfl)) c

/-- 一个公共标记区间被网格切开，另一列必须在至少一侧伸出。 -/
theorem Strip.extend (s : Strip U B I z t) (he : e ∈ I) (hi : i ∈ I) (ne : e ≠ i)
    (ha : B e a) (hb : B e b) (oa : ¬ U i a) (ob : ¬ U i b)
    (c : (col U i ∩ col U e).card < t)
    {u w y : X} (u1 : coreRows B z t i u) (w1 : coreRows B z t i w)
    (hy : B e y) (oy : ¬ U i y) (p : z u ≤ z y) (q : z y ≤ z w) :
    farRight B z t b i ∨ farRight B (reflected z) t a i := by
  by_contra! d
  unfold farRight at d
  rw [reflect_twice] at d
  obtain ⟨x,hx,xo,xa,xu⟩ := between_out (a := a) (u := u) s.inj
    (fun v => oa (s.sub _ hi _ (in_col.mp v))) (s.overlap hi c) (lt_of_not_ge d.2) u1.2.1
  obtain ⟨v,hv,vo,vb,vw⟩ := between_out (a := b) (u := w) (reflect_inj s.inj)
    (fun h => ob (s.sub _ hi _ (in_col.mp h))) (s.overlap hi c) (lt_of_not_ge d.1) w1.2.2
  exact s.five _ he _ hi ne a x y v b xa (xu.trans_le p) (q.trans_lt (neg_lt_neg_iff.mp vw))
    (neg_lt_neg_iff.mp vb) ⟨ha,oa⟩ ⟨in_col.mp hx,mt in_col.mpr xo⟩ ⟨hy,oy⟩
    ⟨in_col.mp hv,mt in_col.mpr vo⟩ ⟨hb,ob⟩

end
end EpsNets3D.TwoB.Upper
