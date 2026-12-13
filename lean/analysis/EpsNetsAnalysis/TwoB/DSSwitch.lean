module

public import EpsNetsAnalysis.TwoB.DSGroups
public import EpsNetsAnalysis.TwoB.EnvSample

@[expose] public section

namespace EpsNets3D.TwoB.DS
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [LinearOrder X] {S T : Finset X} {f : X → V} {b : X → ℕ} {m : ℕ}

def Ends (S : Finset X) (f : X → V) := first S f ∪ last S f

def cut (S : Finset X) (f : X → V) (x : X) :=
  ((Ends S f).filter (· ≤ x)).card

theorem cut_mono (S : Finset X) (f : X → V) : Monotone (cut S f) := by
  intro i j h
  exact card_le_card (monotone_filter_right _ (fun _ _ h' => h'.trans h))

theorem cut_lt {i j x : X} (h : x ∈ Ends S f) (l : i < x) (r : x ≤ j) :
    cut S f i < cut S f j := by
  apply card_lt_card
  refine ⟨fun t ht => ?_,fun s => ?_⟩
  · obtain ⟨u,v⟩ := mem_filter.mp ht
    exact mem_filter.mpr ⟨u,v.trans (l.le.trans r)⟩
  · exact l.not_ge (mem_filter.mp (s (mem_filter.mpr ⟨h,r⟩))).2

theorem ends_between {i j x : X} (hx : x ∈ S) (l : i < x) (r : x < j) (ne : f i ≠ f x)
    (e : cut S f i = cut S f j) :
    (∃ z ∈ S, f z = f x ∧ z < i) ∧ ∃ z ∈ S, f z = f x ∧ j < z := by
  let T := S.filter (fun z => f z = f x)
  have m : x ∈ T := mem_filter.mpr ⟨hx,rfl⟩
  obtain ⟨u,hu,a⟩ := exists_min_image T id ⟨x,m⟩
  obtain ⟨v,hv,c⟩ := exists_max_image T id ⟨x,m⟩
  obtain ⟨su,eu⟩ := mem_filter.mp hu
  obtain ⟨sv,ev⟩ := mem_filter.mp hv
  have u' : u ∈ Ends S f := mem_union_left _ (mem_filter.mpr
    ⟨su,fun z hz ez => a z (mem_filter.mpr ⟨hz,ez.trans eu⟩)⟩)
  have v' : v ∈ Ends S f := mem_union_right _ (mem_filter.mpr
    ⟨sv,fun z hz ez => c z (mem_filter.mpr ⟨hz,ez.trans ev⟩)⟩)
  have iu : u ≤ i := le_of_not_gt (fun b =>
    (cut_lt u' b (le_trans (a x m) r.le)).ne e)
  have jv : j < v := lt_of_not_ge (fun b =>
    (cut_lt v' (l.trans_le (c x m)) b).ne e)
  exact ⟨⟨u,su,eu,lt_of_le_of_ne iu (fun v => ne (v ▸ eu))⟩,v,sv,ev,jv⟩

/-- 每个选中的右端点有一个不同名的左端点，两两开区间互不重叠。 -/
def Changes (S T : Finset X) (f : X → V) :=
  T ⊆ S ∧ ∀ x ∈ T, ∃ y ∈ S, y < x ∧ f y ≠ f x ∧
    ∀ z ∈ T, z < x → z ≤ y

theorem Three.cut (h : Three f S) (c : Changes S T f) :
    Blocks f T (DS.cut S f) (2*(S.image f).card+1) := by
  have same {x z : X} (u : x ∈ T) (v : z ∈ T) (a : x < z)
      (eq : DS.cut S f x = DS.cut S f z) (d : f x = f z) : False := by
    obtain ⟨y,hy,r,ne,b⟩ := c.2 _ v
    have l : x < y := lt_of_le_of_ne (b x u a) (fun e => ne (e ▸ d))
    obtain ⟨⟨p,hp,ep,pl⟩,q,hq,eq',qr⟩ := ends_between hy l r (d.trans_ne ne.symm) eq
    exact h p hp x (c.1 u) y hy z (c.1 v) q hq pl l r qr
      (fun e => ne (ep.symm.trans (e.trans d))) ep d eq'.symm
  refine ⟨fun _ _ _ _ e => cut_mono _ _ e.le, ?_,?_⟩
  · intro x _
    apply Nat.lt_succ_of_le
    apply (card_filter_le _ _).trans
    apply (card_union_le _ _).trans
    rw [two_mul]
    exact Nat.add_le_add (card_first _ _) (card_last _ _)
  · intro x u z v eq d
    exact le_antisymm (le_of_not_gt fun g => same v u g eq.symm d.symm)
      (le_of_not_gt fun g => same u v g eq d)

theorem Two.three (h : Two f S) : Three f S :=
  fun x hx y hy z hz w hw _ _ a b c _ ne e d _ => h x hx y hy z hz w hw a b c ne e d

theorem Two.changes (h : Two f S) (c : Changes S T f) :
    T.card ≤ 4*(S.image f).card+1 := by
  have a := bound_two (h.three.cut c)
    (show Two f T from fun x u y v z w i j => h x (c.1 u) y (c.1 v) z (c.1 w) i (c.1 j))
  have b := card_le_card (image_subset_image (f := f) c.1)
  omega

theorem Three.changes (h : Three f S) (c : Changes S T f) {i : ℕ}
    (hc : 2*(S.image f).card+1 ≤ ack i 3) :
    T.card ≤ 52*(i+1)*(S.image f).card := by
  have a := bound X V i 3 T f _ _ (h.cut c) (h.sub c.1) hc
  rw [Nat.add_sub_cancel] at a
  have b := card_le_card (image_subset_image (f := f) c.1)
  linarith only [a,Nat.mul_le_mul_left (4*(i+1)) b]

/-- 只需对右端点给出不同名的左端点，不要求整个输入词无相邻重复。 -/
theorem change_endpoints {Y : Type} (z : Y → X) (iz : Function.Injective z)
    (I : Finset (Y × Y)) (lt : ∀ p ∈ I, z p.1 < z p.2 ∧ f (z p.1) ≠ f (z p.2))
    (dis : ∀ p ∈ I, ∀ q ∈ I, p ≠ q → z p.2 ≤ z q.1 ∨ z q.2 ≤ z p.1)
    (ends : ∀ p ∈ I, z p.1 ∈ S ∧ z p.2 ∈ S) :
    ∃ T : Finset X, T.card = I.card ∧ Changes S T f := by
  let v (p : Y × Y) := z p.2
  have inj : Set.InjOn v ↑I := by
    intro p hp q hq e
    by_contra ne
    have u : z p.2 = z q.2 := congrArg z (iz e)
    rcases dis p hp q hq ne with l|l
    · exact (l.trans_lt (lt q hq).1).ne u
    · exact (l.trans_lt (lt p hp).1).ne u.symm
  refine ⟨I.image v,card_image_of_injOn inj,?_,?_⟩
  · intro x hx
    obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
    exact (ends p hp).2
  · intro x hx
    obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
    refine ⟨z p.1,(ends p hp).1,(lt p hp).1,(lt p hp).2,?_⟩
    intro y hy g
    obtain ⟨q,hq,rfl⟩ := mem_image.mp hy
    rcases dis q hq p hp (fun e => g.ne (congrArg v e)) with l|l
    · exact l
    · exact False.elim (g.not_ge (l.trans (lt q hq).1.le))


end
end EpsNets3D.TwoB.DS
