module

public import EpsNetsAnalysis.TwoB.GuardLocal

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} {W : Finset X} {z : X → ℝ} {k D q t : ℕ}

def before (W : Finset X) (z : X → ℝ) (u : X) := W.filter (fun x => z x < z u)

def reflected (z : X → ℝ) (x : X) := -z x

@[simp] theorem reflect_twice (z : X → ℝ) : reflected (reflected z) = z := by
  funext x
  simp [reflected]

theorem reflect_inj (h : Function.Injective z) : Function.Injective (reflected z) := by
  intro x y e
  exact h (neg_injective e)

def trimmed (W : Finset X) (z : X → ℝ) (q : ℕ) (x : X) :=
  x ∈ W ∧ q ≤ (before W z x).card ∧ q ≤ (before W (reflected z) x).card

@[simp] theorem trim_reflect {x : X} :
    trimmed W (reflected z) q x ↔ trimmed W z q x := by
  simp only [trimmed,reflect_twice]
  tauto

theorem few_first (W : Finset X) (inj : Function.Injective z) (q : ℕ) :
    (W.filter (fun x => (before W z x).card < q)).card ≤ q := by
  let T := W.filter (fun x => (before W z x).card < q)
  by_cases e : T.Nonempty
  · obtain ⟨x,hx,m⟩ := exists_max_image T z e
    have s : T ⊆ insert x (before W z x) := by
      intro y hy
      obtain ⟨u,_⟩ := mem_filter.mp hy
      rcases (m y hy).eq_or_lt with r | r
      · exact mem_insert.mpr (.inl (inj r))
      · exact mem_insert.mpr (.inr (mem_filter.mpr ⟨u,r⟩))
    exact (card_le_card s).trans ((card_insert_le _ _).trans (mem_filter.mp hx).2)
  · change T.card ≤ q
    rw [not_nonempty_iff_eq_empty.mp e,card_empty]
    omega

theorem trim_count (W : Finset X) (inj : Function.Injective z) (q : ℕ) :
    W.card ≤ (W.filter (trimmed W z q)).card+2*q := by
  let bad := fun f => W.filter (fun x => (before W f x).card < q)
  have s : W ⊆ W.filter (trimmed W z q) ∪ (bad z ∪ bad (reflected z)) := by
    intro x a
    by_cases u : (before W z x).card < q
    · exact mem_union_right _ (mem_union_left _ (mem_filter.mpr ⟨a,u⟩))
    by_cases v : (before W (reflected z) x).card < q
    · exact mem_union_right _ (mem_union_right _ (mem_filter.mpr ⟨a,v⟩))
    exact mem_union_left _ (mem_filter.mpr ⟨a,a,le_of_not_gt u,le_of_not_gt v⟩)
  apply (card_le_card s).trans
  apply (card_union_le _ _).trans
  rw [two_mul]
  exact Nat.add_le_add_left ((card_union_le _ _).trans
    (Nat.add_le_add (few_first W inj q) (few_first W (reflect_inj inj) q))) _

def Grid (W G : Finset X) (z : X → ℝ) (k D : ℕ) :=
  ∀ T ⊆ W, k ≤ D*(T : Finset X).card →
    ∃ x ∈ G, ∃ u ∈ T, ∃ w ∈ T, z u ≤ z x ∧ z x ≤ z w

/-- 选中最早累积到门槛的行，然后从后缀继续。无需对门槛取整。 -/
theorem grid (W : Finset X) (z : X → ℝ) (hk : 0 < k) (D : ℕ) :
    ∃ G ⊆ W, G.card*k ≤ D*W.card ∧ Grid W G z k D := by
  induction W using Finset.strongInductionOn with
  | _ W ih =>
    let pref := fun u => W.filter (fun x => z x ≤ z u)
    let B := W.filter (fun u => k ≤ D*(pref u).card)
    have ok (T : Finset X) (s : T ⊆ W) (t : k ≤ D*T.card) : ∃ v ∈ T, v ∈ B := by
      have a : T.Nonempty := by
        by_contra! e
        rw [e,card_empty,mul_zero] at t
        omega
      obtain ⟨v,hv,m⟩ := exists_max_image _ z a
      have sub : T ⊆ pref v := fun x h => mem_filter.mpr ⟨s h,m x h⟩
      exact ⟨v,hv,mem_filter.mpr ⟨s hv,t.trans (Nat.mul_le_mul_left _ (card_le_card sub))⟩⟩
    by_cases e : B.Nonempty
    · obtain ⟨x,a,m⟩ := exists_min_image _ z e
      obtain ⟨h,c⟩ := mem_filter.mp a
      let V := W.filter (fun y => ¬ z y ≤ z x)
      have w : V ⊂ W := ⟨filter_subset _ _,fun s => (mem_filter.mp (s h)).2 le_rfl⟩
      obtain ⟨G,s,b,u⟩ := ih V w
      refine ⟨insert x G,insert_subset h (Subset.trans s w.1),?_,?_⟩
      · have p : (pref x).card + V.card = W.card := card_filter_add_card_filter_not _
        apply (Nat.mul_le_mul_right _ (card_insert_le _ _)).trans
        rw [← p,mul_add,add_mul,one_mul,add_comm (G.card*k)]
        exact Nat.add_le_add c b
      intro T sub t
      by_cases l : ∃ y ∈ T, z y ≤ z x
      · obtain ⟨y,hy,v⟩ := l
        obtain ⟨o,ho,r⟩ := ok T sub t
        exact ⟨x,mem_insert_self _ _,y,hy,o,ho,v,m _ r⟩
      · have tv : T ⊆ V := fun y hy => mem_filter.mpr ⟨sub hy,fun f => l ⟨_,hy,f⟩⟩
        obtain ⟨p,hp,t'⟩ := u _ tv t
        exact ⟨p,mem_insert_of_mem hp,t'⟩
    · refine ⟨∅,empty_subset _,by simp,?_⟩
      intro T s t
      obtain ⟨x,_,h⟩ := ok T s t
      exact (e ⟨x,h⟩).elim

theorem between_out (inj : Function.Injective z) {a u : X} {E : Finset X}
    (ha : a ∉ W) (c : (W ∩ E).card < t)
    (l : (before W z a).card < t) (h : 2*t ≤ (before W z u).card) :
    ∃ x ∈ W, x ∉ E ∧ z a < z x ∧ z x < z u := by
  by_contra! fail
  have sub : before W z u ⊆ before W z a ∪ (W ∩ E) := by
    intro x hx
    obtain ⟨p,f⟩ := mem_filter.mp hx
    rcases lt_trichotomy (z x) (z a) with r|r|r
    · exact mem_union_left _ (mem_filter.mpr ⟨p,r⟩)
    · exact (ha ((inj r) ▸ p)).elim
    · exact mem_union_right _ (mem_inter.mpr ⟨p,by_contra fun n => (fail x p n r).not_gt f⟩)
  have := (card_le_card sub).trans (card_union_le _ _)
  omega

theorem before_out {a : X} {E : Finset X}
    (c : (W ∩ E).card < (before W z a).card) :
    ∃ x ∈ W, x ∉ E ∧ z x < z a := by
  by_contra! fail
  have sub : before W z a ⊆ W ∩ E := by
    intro x hx
    obtain ⟨p,f⟩ := mem_filter.mp hx
    exact mem_inter.mpr ⟨p,by_contra fun n => (fail x p n).not_gt f⟩
  exact c.not_ge (card_le_card sub)

theorem before_lt {x u : X} (h : x ∈ before W (reflected z) u) : z u < z x :=
  neg_lt_neg_iff.mp (mem_filter.mp h).2

end
end EpsNets3D.TwoB.Upper
