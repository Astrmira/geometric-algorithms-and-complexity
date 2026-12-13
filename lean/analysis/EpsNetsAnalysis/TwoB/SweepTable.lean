module

public import EpsNetsAnalysis.TwoB.SweepFan
public import EpsNetsAnalysis.TwoB.LayerPlan

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X Y V : Type} {S : Finset V} {Z : Finset X} {U : V → X → Prop} {g : V → Y}
  {p : X → Pt} {a b c d : X} {i j : V}

/-- 同色列族的两个几何性质。对不同组只禁止两条真实独占弦相交。 -/
structure PlaneTable (U : V → X → Prop) (S : Finset V) (g : V → Y) (p : X → Pt) : Prop where
  inj : Function.Injective (fun x => (p x).1)
  convex : ∀ i ∈ S, ∀ a c b, U i a → U i c → Segment (p a) (p c) (p b) → U i b
  cross : ∀ i ∈ S, ∀ j ∈ S, ∀ a c b d z,
    DS.Flag U U i j a → DS.Flag U U i j c → DS.Flag U U j i b → DS.Flag U U j i d →
    Segment (p a) (p c) z → Segment (p b) (p d) z → g i = g j

theorem PlaneTable.sub {R : Finset V} (h : PlaneTable U S g p) (u : R ⊆ S) :
    PlaneTable U R g p :=
  ⟨h.inj,fun _ i => h.convex _ (u i),fun _ i _ j => h.cross _ (u i) _ (u j)⟩

def mirror (p : Pt) : Pt := (-p.1,p.2)
@[simp] theorem mirror_twice (p : Pt) : mirror (mirror p) = p := by simp [mirror]

theorem Segment.mirror {a c z : Pt} (s : Segment a c z) :
    Segment (Upper.mirror a) (Upper.mirror c) (Upper.mirror z) := by
  obtain ⟨d,x,i,l,rfl⟩ := s
  refine ⟨fun e => d (by simpa only [mirror_twice] using congrArg Upper.mirror e),x,i,l,?_⟩
  apply Prod.ext <;> simp only [blend,Upper.mirror]
  ring

theorem PlaneTable.reverse (h : PlaneTable U S g p) : PlaneTable U S g (mirror ∘ p) := by
  refine ⟨fun x y e => h.inj (neg_injective e),?_,?_⟩
  · intro i hi a c b u v r
    exact h.convex _ hi _ _ _ u v (by simpa only [Function.comp_apply,mirror_twice] using r.mirror)
  · intro i hi j hj a c b d z u v r s f e
    apply h.cross _ hi _ hj _ _ _ _ (mirror z) u v r s
    · simpa only [Function.comp_apply,mirror_twice] using f.mirror
    · simpa only [Function.comp_apply,mirror_twice] using e.mirror

def traceOn (U : V → X → Prop) (Z : Finset X) (i : V) := Z.filter (U i)

@[simp] theorem in_trace : a ∈ traceOn U Z i ↔ a ∈ Z ∧ U i a := by simp [traceOn]

def outward (U : V → X → Prop) (S : Finset V) (g : V → Y) (p : X → Pt)
    (Z : Finset X) (a : X) :=
  ((rows U S a).filter fun i => ∃ c ∈ Z, (p a).1 < (p c).1 ∧ traceOn U Z i = {a,c}).image g

def RayWitness (U : V → X → Prop) (S : Finset V) (g : V → Y)
    (p : X → Pt) (Z : Finset X) (a : X) (y : Y) (c : X) :=
  c ∈ Z ∧ (p a).1 < (p c).1 ∧ ∃ i ∈ S, g i = y ∧ traceOn U Z i = {a,c}

theorem choose_rays (U : V → X → Prop) (S : Finset V) (g : V → Y) (p : X → Pt) (Z : Finset X) :
    ∃ d : X → Y → X,
      ∀ a y, y ∈ outward U S g p Z a → RayWitness U S g p Z a y (d a y) := by
  have w (a y) : ∃ c, y ∈ outward U S g p Z a → RayWitness U S g p Z a y c := by
    by_cases u : y ∈ outward U S g p Z a
    · obtain ⟨i,hi,w⟩ := mem_image.mp u
      obtain ⟨v,c,m,l,r⟩ := mem_filter.mp hi
      exact ⟨c,fun _ => ⟨m,l,i,(in_rows.mp v).1,w,r⟩⟩
    · exact ⟨a,fun h => (u h).elim⟩
  choose d f using w
  exact ⟨d,f⟩

theorem endpoints (u : traceOn U Z i = {a,c}) : U i a ∧ U i c :=
  ⟨(in_trace.mp (show a ∈ traceOn U Z i by rw [u]; simp)).2,
    (in_trace.mp (show c ∈ traceOn U Z i by rw [u]; simp)).2⟩

theorem outside (u : traceOn U Z i = {a,c}) (bz : b ∈ Z) (a' : a ≠ b) (c' : c ≠ b) :
    ¬ U i b := by
  intro f
  have m := in_trace.mpr ⟨bz,f⟩
  rw [u] at m
  exact (mem_insert.mp m).elim (Ne.symm a') (fun l => c' (mem_singleton.mp l).symm)

theorem asc_ne (h : (p a).1 < (p c).1) : a ≠ c := fun e => h.ne (by rw [e])

variable {y w : Y}

theorem RayWitness.sep (h : RayWitness U S g p Z a y c) (u : RayWitness U S g p Z a w d)
    (pl : PlaneTable U S g p) (lt : (p c).1 < (p d).1) : slope (p a) (p c) ≠ slope (p a) (p d) := by
  intro eq
  obtain ⟨j,hj,_,v⟩ := u.2.2
  have m := height_inner h.2.1 lt eq
  exact outside v h.1 (asc_ne h.2.1) (asc_ne lt).symm
    (pl.convex _ hj a d c (endpoints v).1 (endpoints v).2 m)

theorem RayWitness.unique (h : RayWitness U S g p Z a y c) (u : RayWitness U S g p Z a w d)
    (pl : PlaneTable U S g p) (inj : Set.InjOn (traceOn U Z) ↑S)
    (eq : slope (p a) (p c) = slope (p a) (p d)) : y = w := by
  rcases lt_trichotomy (p c).1 (p d).1 with r|r|r
  · exact False.elim (h.sep u pl r eq)
  · have cd : c = d := pl.inj r
    subst d
    obtain ⟨i,hi,rfl,r⟩ := h.2.2
    obtain ⟨j,hj,rfl,s⟩ := u.2.2
    exact congrArg g (inj hi hj (r.trans s.symm))
  · exact False.elim (u.sep h pl r eq.symm)

theorem RayWitness.swap (h : RayWitness U S g p Z a y c) (u : RayWitness U S g p Z b w d)
    (pl : PlaneTable U S g p) (ha : a ∈ Z) (hb : b ∈ Z)
    {t : ℝ} (l : (p a).1 < (p b).1) (m : (p b).1 < t)
    (r : t ≤ (p c).1) (s : t ≤ (p d).1) (f : SwapAt (p a) (p c) (p b) (p d) t) :
    y = w := by
  obtain ⟨z,i,j⟩ := f.intersect l m r s
  have cd : c ≠ d := fun e => f.ends l m r (congrArg p e)
  obtain ⟨v,hv,rfl,q⟩ := h.2.2
  obtain ⟨o,ho,rfl,e⟩ := u.2.2
  have ac := endpoints q
  have bd := endpoints e
  have ab := asc_ne l
  have ad := asc_ne (l.trans u.2.1)
  have bc := asc_ne (m.trans_le r)
  exact pl.cross _ hv _ ho a c b d z
    ⟨ac.1,outside e ha ab.symm ad.symm⟩ ⟨ac.2,outside e h.1 bc cd.symm⟩
    ⟨bd.1,outside q hb ab bc.symm⟩ ⟨bd.2,outside q u.1 ad cd⟩ i j

theorem PlaneTable.out_bound (pl : PlaneTable U S g p) (inj : Set.InjOn (traceOn U Z) ↑S) :
    ∑ a ∈ Z, (outward U S g p Z a).card ≤ 7*Z.card := by
  obtain ⟨d,f⟩ := choose_rays U S g p Z
  apply Fan.count (d := d) (p := p)
  exact ⟨fun _ _ _ _ r => pl.inj r,fun a _ y h => (f a y h).1,
    fun a _ y h => (f a y h).2.1,
    fun a _ i hi j hj r => (f a i hi).unique (f a j hj) pl inj r,
    fun a ha i hi b hb j hj _ => (f a i hi).swap (f b j hj) pl ha hb⟩

def countOn (U : V → X → Prop) (S : Finset V) (g : V → Y) (Z : Finset X) :=
  ∑ x ∈ Z, ((rows U S x).image g).card

theorem two_ends (h : (traceOn U Z i).card = 2) (ha : a ∈ Z) (v : U i a) :
    ∃ c ∈ Z, a ≠ c ∧ traceOn U Z i = {a,c} := by
  obtain ⟨x,y,n,e⟩ := card_eq_two.mp h
  have q := in_trace.mpr ⟨ha,v⟩
  rw [e] at q
  rcases mem_insert.mp q with rfl|r
  · exact ⟨y,(in_trace.mp (show y ∈ traceOn U Z i by rw [e]; simp)).1,n,e⟩
  · rw [mem_singleton] at r
    subst y
    exact ⟨x,(in_trace.mp (show x ∈ traceOn U Z i by rw [e]; simp)).1,n.symm,e.trans (pair_comm _ _)⟩

theorem PlaneTable.count (pl : PlaneTable U S g p) (inj : Set.InjOn (traceOn U Z) ↑S)
    (two : ∀ i ∈ S, (traceOn U Z i).card = 2) :
    countOn U S g Z ≤ 14*Z.card := by
  have sub (x : X) (hx : x ∈ Z) :
      (rows U S x).image g ⊆ outward U S g p Z x ∪ outward U S g (mirror ∘ p) Z x := by
    intro y hy
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hy
    obtain ⟨q,t⟩ := in_rows.mp hi
    obtain ⟨c,hc,m,e⟩ := two_ends (two i q) hx t
    rcases lt_or_gt_of_ne (show (p x).1 ≠ (p c).1 from fun r => m (pl.inj r)) with r|r
    · exact mem_union_left _ (mem_image_of_mem _ (mem_filter.mpr ⟨hi,c,hc,r,e⟩))
    · exact mem_union_right _ (mem_image_of_mem _ (mem_filter.mpr ⟨hi,c,hc,neg_lt_neg r,e⟩))
  have h := sum_le_sum (s := Z) (fun x hx => (card_le_card (sub x hx)).trans (card_union_le _ _))
  rw [sum_add_distrib] at h
  exact h.trans ((Nat.add_le_add (pl.out_bound inj) (pl.reverse.out_bound inj)).trans_eq
    (by ring))

end
end EpsNets3D.TwoB.Upper
