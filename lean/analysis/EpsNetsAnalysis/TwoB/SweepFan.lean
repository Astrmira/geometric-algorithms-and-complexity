module

public import EpsNetsAnalysis.TwoB.SweepLine

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X Y : Type} {Z : Finset X} {p : X → Pt} {O : X → Finset Y} {d : X → Y → X}
  {a b z : X} {i j k l : Y}

def incline (p : X → Pt) (d : X → Y → X) (a : X) (i : Y) := slope (p a) (p (d a i))
def beam (p : X → Pt) (d : X → Y → X) (a : X) (i : Y) (t : ℝ) :=
  height (p a) (p (d a i)) t

/-- 每个点的每个向右标签只保留一条线段。允许同标签线段相交。 -/
structure Fan (Z : Finset X) (p : X → Pt) (O : X → Finset Y) (d : X → Y → X) : Prop where
  inj : ∀ a ∈ Z, ∀ b ∈ Z, (p a).1 = (p b).1 → a = b
  dest : ∀ a ∈ Z, ∀ i ∈ O a, d a i ∈ Z
  right : ∀ a ∈ Z, ∀ i ∈ O a, (p a).1 < (p (d a i)).1
  unique : ∀ a ∈ Z, ∀ i ∈ O a, ∀ j ∈ O a, incline p d a i = incline p d a j → i = j
  force : ∀ a ∈ Z, ∀ i ∈ O a, ∀ b ∈ Z, ∀ j ∈ O b, ∀ t : ℝ,
    (p a).1 < (p b).1 → (p b).1 < t → t ≤ (p (d a i)).1 → t ≤ (p (d b j)).1 →
    SwapAt (p a) (p (d a i)) (p b) (p (d b j)) t → i = j

def lowKeys (p : X → Pt) (O : X → Finset Y) (d : X → Y → X) (a : X) :=
  (O a).filter fun i => ∃ j ∈ O a, incline p d a i < incline p d a j

def betweenBeams (p : X → Pt) (d : X → Y → X) (a : X) (i j : Y) (z : X) :=
  (p a).1 < (p z).1 ∧ beam p d a i (p z).1 ≤ (p z).2 ∧ (p z).2 ≤ beam p d a j (p z).1

structure Wedge (Z : Finset X) (p : X → Pt) (O : X → Finset Y) (d : X → Y → X)
    (a : X) (i j : Y) (z : X) : Prop where
  src : a ∈ Z
  lo : i ∈ O a
  hi : j ∈ O a
  lt : incline p d a i < incline p d a j
  adj : ∀ k ∈ O a, incline p d a i < incline p d a k → incline p d a j ≤ incline p d a k
  mem : z ∈ Z
  at_end : betweenBeams p d a i j z
  first : ∀ b ∈ Z, betweenBeams p d a i j b → (p z).1 ≤ (p b).1

theorem Fan.low_count (h : Fan Z p O d) (u : a ∈ Z) :
    (O a).card ≤ (lowKeys p O d a).card+1 := by
  have bound : (O a \ lowKeys p O d a).card ≤ 1 := by
    apply card_le_one.mpr
    intro i hi j hj
    obtain ⟨x,b⟩ := mem_sdiff.mp hi
    obtain ⟨y,c⟩ := mem_sdiff.mp hj
    apply h.unique a u i x j y
    exact le_antisymm (le_of_not_gt (fun e => c (mem_filter.mpr ⟨y,i,x,e⟩)))
      (le_of_not_gt (fun e => b (mem_filter.mpr ⟨x,j,y,e⟩)))
  have s : lowKeys p O d a ⊆ O a := filter_subset _ _
  rw [card_sdiff_of_subset s] at bound
  omega

theorem make_wedge (u : a ∈ Z) (v : i ∈ lowKeys p O d a) (h : Fan Z p O d) :
    ∃ j z, Wedge Z p O d a i j z := by
  obtain ⟨l,k,q,f⟩ := mem_filter.mp v
  let B := (O a).filter (fun j => incline p d a i < incline p d a j)
  have e : B.Nonempty := ⟨k,mem_filter.mpr ⟨q,f⟩⟩
  obtain ⟨j,hj,c⟩ := exists_min_image _ (incline p d a) e
  obtain ⟨r,y⟩ := mem_filter.mp hj
  let T := Z.filter (betweenBeams p d a i j)
  have x := h.right _ u _ l
  have g : T.Nonempty := by
    refine ⟨d a i,mem_filter.mpr ⟨h.dest _ u _ l,x,(height_end x).le,?_⟩⟩
    exact (height_end x).symm.le.trans (height_lt x y).le
  obtain ⟨z,hz,b⟩ := exists_min_image _ (fun z => (p z).1) g
  obtain ⟨m,t⟩ := mem_filter.mp hz
  exact ⟨j,z,u,l,r,y,fun k v w => c k (mem_filter.mpr ⟨v,w⟩),
    m,t,fun k v w => b k (mem_filter.mpr ⟨v,w⟩)⟩

theorem Wedge.limits (w : Wedge Z p O d a i j z) (h : Fan Z p O d) :
    (p z).1 ≤ (p (d a i)).1 ∧ (p z).1 ≤ (p (d a j)).1 := by
  have u := h.right _ w.src _ w.lo
  have v := h.right _ w.src _ w.hi
  exact ⟨w.first _ (h.dest _ w.src _ w.lo)
      ⟨u,(height_end u).le,(height_end u).symm.le.trans (height_lt u w.lt).le⟩,
    w.first _ (h.dest _ w.src _ w.hi)
      ⟨v,(height_lt v w.lt).le.trans (height_end v).le,(height_end v).symm.le⟩⟩

/-- 终点可能就在某条边上。只额外记一个比特，以便交叉时都用严格不等式。 -/
def sideBit (p : X → Pt) (d : X → Y → X) (a : X) (i : Y) (z : X) : Bool :=
  decide (beam p d a i (p z).1 < (p z).2)

theorem Wedge.room (w : Wedge Z p O d a i j z) (u : Wedge Z p O d b k l z)
    (e : sideBit p d a i z = sideBit p d b k z) :
    beam p d a i (p z).1 < beam p d b l (p z).1 := by
  by_cases t : beam p d a i (p z).1 < (p z).2
  · exact t.trans_le u.at_end.2.2
  have q : ¬ beam p d b k (p z).1 < (p z).2 := by
    intro f
    simp [sideBit,f,t] at e
  exact (w.at_end.2.1.trans (le_of_not_gt q)).trans_lt (height_lt u.at_end.1 u.lt)

theorem Wedge.compare (w : Wedge Z p O d a i j z) (u : Wedge Z p O d b k l z)
    (h : Fan Z p O d) (e : sideBit p d a i z = sideBit p d b k z)
    (r : (p a).1 < (p b).1) : i = l ∨ j = k := by
  have w' := w.limits h
  have u' := u.limits h
  have q := u.at_end.1
  by_cases f : (p b).2 < beam p d a i (p b).1
  · exact Or.inl (h.force _ w.src _ w.lo _ u.src _ u.hi _ r q w'.1 u'.2
      (Or.inl ⟨f,w.room u e⟩))
  have t : beam p d a j (p b).1 < (p b).2 := lt_of_not_ge fun o =>
    q.not_ge (w.first _ u.src ⟨r,le_of_not_gt f,o⟩)
  exact Or.inr (h.force _ w.src _ w.hi _ u.src _ u.lo _ r q w'.2 u'.1
    (Or.inr ⟨t,u.room w e.symm⟩))

theorem Wedge.collision (w : Wedge Z p O d a i j z) (u : Wedge Z p O d b k l z)
    (h : Fan Z p O d) (e : sideBit p d a i z = sideBit p d b k z) :
    (a = b ∧ i = k) ∨ i = l ∨ j = k := by
  rcases lt_trichotomy (p a).1 (p b).1 with r|r|r
  · exact .inr (w.compare u h e r)
  · have t := h.inj _ w.src _ u.src r
    subst b
    left
    refine ⟨rfl,h.unique _ w.src _ w.lo _ u.lo ?_⟩
    rcases lt_trichotomy (incline p d a i) (incline p d a k) with f|f|f
    · exact False.elim ((u.room w e.symm).not_ge (height_le w.at_end.1 (w.adj _ u.lo f)))
    · exact f
    · exact False.elim ((w.room u e).not_ge (height_le u.at_end.1 (u.adj _ w.lo f)))
  · exact .inr ((u.compare w h e.symm r).elim
      (fun f => .inr f.symm) (fun f => .inl f.symm))

theorem Wedge.ne (w : Wedge Z p O d a i j z) : i ≠ j :=
  fun e => w.lt.ne (congrArg (incline p d a) e)

/-- 每对不同项之间必须有一次首尾相接，且不允许环。 -/
theorem directed_three {T : Finset X} (f g : X → Y)
    (n : ∀ x ∈ T, f x ≠ g x) (pair : ∀ x ∈ T, ∀ y ∈ T, x ≠ y → f x = g y ∨ g x = f y) :
    T.card ≤ 3 := by
  by_cases ht : T.Nonempty
  · obtain ⟨a,ha⟩ := ht
    let U := T.filter (fun x => f x = g a)
    let V := T.filter (fun x => g x = f a)
    have u : U.card ≤ 1 := by
      apply card_le_one.mpr
      intro x hx y hy
      obtain ⟨i,c⟩ := mem_filter.mp hx
      obtain ⟨j,d⟩ := mem_filter.mp hy
      exact by_contra fun e => (pair x i y j e).elim
        (fun h => n y j (d.trans (c.symm.trans h)))
        (fun h => n x i (c.trans (d.symm.trans h.symm)))
    have v : V.card ≤ 1 := by
      apply card_le_one.mpr
      intro x hx y hy
      obtain ⟨i,c⟩ := mem_filter.mp hx
      obtain ⟨j,d⟩ := mem_filter.mp hy
      exact by_contra fun e => (pair x i y j e).elim
        (fun h => n x i (h.trans (d.trans c.symm)))
        (fun h => n y j (h.symm.trans (c.trans d.symm)))
    have b : T ⊆ insert a (U ∪ V) := by
      intro x hx
      by_cases m : x = a
      · exact mem_insert.mpr (.inl m)
      exact mem_insert_of_mem ((pair x hx a ha m).elim
        (fun h => mem_union_left _ (mem_filter.mpr ⟨hx,h⟩))
        (fun h => mem_union_right _ (mem_filter.mpr ⟨hx,h⟩)))
    have c := (card_le_card b).trans (card_insert_le _ _)
    have d := card_union_le U V
    omega
  · rw [not_nonempty_iff_eq_empty.mp ht]
    simp

theorem charge_to [DecidableEq Y] {T : Finset X} {R : Finset Y} (f : X → Y) (n : ℕ)
    (m : ∀ x ∈ T, f x ∈ R)
    (b : ∀ y ∈ R, (T.filter fun x => f x = y).card ≤ n) :
    T.card ≤ R.card*n := by
  have a := sum_le_sum (s := R) b
  rw [sum_const,smul_eq_mul] at a
  exact le_trans (le_of_eq (card_eq_sum_card_fiberwise (f := f) m)) a

theorem Fan.count (h : Fan Z p O d) : ∑ a ∈ Z, (O a).card ≤ 7*Z.card := by
  let T := Z.sigma (lowKeys p O d)
  let W := ↥T
  choose j z w using fun e : W => make_wedge (mem_sigma.mp e.property).1
    (mem_sigma.mp e.property).2 h
  let f (e : W) := e.val.2
  let F (e : W) := (z e,sideBit p d e.val.1 (f e) (z e))
  let R := Z ×ˢ (univ : Finset Bool)
  have charge : (univ : Finset W).card ≤ R.card*3 := by
    apply charge_to F
    · intro e _
      exact mem_product.mpr ⟨(w e).mem,mem_univ _⟩
    intro y _
    apply directed_three f j (fun x _ => (w x).ne)
    intro x hx v hv ne
    have eq := (mem_filter.mp hx).2.trans (mem_filter.mp hv).2.symm
    have e : z x = z v := congrArg Prod.fst eq
    have u : Wedge Z p O d v.val.1 (f v) (j v) (z x) := e.symm ▸ w v
    have b : sideBit p d x.val.1 (f x) (z x) = sideBit p d v.val.1 (f v) (z v) :=
      congrArg Prod.snd eq
    rw [← e] at b
    rcases (w x).collision u h b with a|a
    · exact False.elim (ne (Subtype.ext (Sigma.ext a.1 (heq_of_eq a.2))))
    · exact a
  simp only [card_univ,W,Fintype.card_coe,T,card_sigma,R,card_product,Fintype.card_bool] at charge
  apply (sum_le_sum (s := Z) (fun x hx => h.low_count hx)).trans
  rw [sum_add_distrib,sum_const,smul_eq_mul]
  omega

end
end EpsNets3D.TwoB.Upper
