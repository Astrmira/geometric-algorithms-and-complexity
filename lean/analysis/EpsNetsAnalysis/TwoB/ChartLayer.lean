module

public import EpsNetsAnalysis.TwoB.ChartGrid
public import EpsNetsAnalysis.TwoB.SampleLoad

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} {U : V → X → Prop} {I : Finset V}
  {E : V → Ell} {p : X → Pt} {A : V → ℤ} {v : V → Turn} {t : ℕ}

/-- 两坐标都单射，整个成员表上正负判定严格。不对切线、共线点等施加额外限制。 -/
structure Model (U : V → X → Prop) (I : Finset V) (E : V → Ell) (p : X → Pt) : Prop where
  x : Function.Injective (fun a => (p a).1)
  y : Function.Injective (fun a => (p a).2)
  norm : ∀ i ∈ I, Normal (E i)
  yes : ∀ i ∈ I, ∀ x, U i x → radialSq (E i) (p x) < 1
  no : ∀ i ∈ I, ∀ x, ¬ U i x → 1 < radialSq (E i) (p x)

def keyRow (p : X → Pt) (y : Tile) (x : X) := (turnP y.turn (p x)).1

def boxKey (E : V → Ell) (A : V → ℤ) (v : V → Turn) (i : V) := tile (E i) (A i) (v i)

theorem Model.ordered (m : Model U I E p) (y : Tile) : Function.Injective (keyRow p y) := by
  intro x w e
  have step (u : Bool) : Function.Injective (flipVal u) := by
    cases u
    · exact Function.injective_id
    · exact neg_injective
  have a := step y.turn.2.1 (show flipVal y.turn.2.1 (if y.turn.1 then (p x).2 else (p x).1) =
    flipVal y.turn.2.1 (if y.turn.1 then (p w).2 else (p w).1) from e)
  by_cases h : y.turn.1
  · exact m.y (by simpa only [h,ite_true] using a)
  · exact m.x (by simpa only [h,Bool.false_eq_true,ite_false] using a)

theorem Model.colors (m : Model U I E p) (ax : ∀ i, InScale (E i) (A i)) (v : V → Turn) :
    Colorable U I (boxKey E A v) p (dye ∘ boxKey E A v) := by
  intro c
  refine ⟨m.x,?_,?_⟩
  · intro i hi a b x u w h
    have q := (group_in.mp hi).1
    by_contra e
    exact (m.no i q x e).not_ge (h.contains (m.yes i q a u) (m.yes i q b w)).le
  · intro i hi j hj a c b d z l r u w h h'
    obtain ⟨i',e⟩ := group_in.mp hi
    obtain ⟨j',f⟩ := group_in.mp hj
    exact tile_chord (m.norm _ i') (m.norm _ j') (ax i) (ax j) (e.trans f.symm)
      h h' (m.yes i i' _ l.1) (m.yes i i' _ r.1) (m.no i i' _ u.2) (m.no i i' _ w.2)
      (m.no j j' _ l.2) (m.no j j' _ r.2) (m.yes j j' _ u.1) (m.yes j j' _ w.1)

variable [Fintype X]

def sectorRows (U : V → X → Prop) (E : V → Ell) (p : X → Pt) (i : V) (v : Turn) :=
  (col U i).filter fun x => Sector (turnE v (E i)) (turnP v (p x))

def Rich (U : V → X → Prop) (I : Finset V) (E : V → Ell) (p : X → Pt) (v : V → Turn) :=
  ∀ i ∈ I, (col U i).card ≤ 8*(sectorRows U E p i (v i)).card

theorem Model.rich (m : Model U I E p) : ∃ v, Rich U I E p v := by
  choose v h using fun i => exists_max_image (univ : Finset Turn)
    (fun u => (sectorRows U E p i u).card) univ_nonempty
  refine ⟨v,?_⟩
  intro i hi
  have sub : col U i ⊆ univ.biUnion (sectorRows U E p i) := by
    intro x a
    obtain ⟨u,k⟩ := sector_cover (m.yes _ hi _ (in_col.mp a))
    exact mem_biUnion.mpr ⟨u,mem_univ _,mem_filter.mpr ⟨a,k⟩⟩
  apply (card_le_card sub).trans
  apply card_biUnion_le.trans
  apply (sum_le_sum (h i).2).trans_eq
  rw [sum_const,smul_eq_mul,card_univ,show Fintype.card Turn = 8 by decide]

def chartMark (U : V → X → Prop) (I : Finset V) (E : V → Ell) (p : X → Pt)
    (g : V → Tile) (i : V) (x : X) :=
  U i x ∧ (turnE (g i).turn (E i)).cx ≤ keyRow p (g i) x ∧
    ∀ j ∈ group I g (g i), Safe (turnE (g i).turn (E j)) (turnP (g i).turn (p x))

variable {g : V → Tile} {y : Tile}

omit [Fintype X] in
theorem chart_iff {i : V} {x : X} (e : g i = y) :
    chartMark U I E p g i x ↔ U i x ∧ (turnE y.turn (E i)).cx ≤ keyRow p y x ∧
    ∀ j ∈ group I g y, Safe (turnE y.turn (E j)) (turnP y.turn (p x)) := by
  unfold chartMark
  rw [e]

omit [Fintype X] in
theorem Model.exclusive (m : Model U I E p) {i j : V} {x : X}
    (a : i ∈ group I g y) (b : j ∈ group I g y)
    (h : DS.Flag (chartMark U I E p g) U i j x) :
    Exclusive (turnE y.turn (E i)) (turnE y.turn (E j)) (turnP y.turn (p x)) := by
  obtain ⟨q,r,w⟩ := (chart_iff (group_in.mp a).2).mp h.1
  exact ⟨w _ a,w _ b,r,by rw [turn_sq]; exact m.yes i (group_in.mp a).1 _ q,
    by rw [turn_sq]; exact m.no j (group_in.mp b).1 _ h.2⟩

theorem Model.strip (m : Model U I E p) (band : Band U I (128*t)) (rich : Rich U I E p v)
    (ax : ∀ i, InScale (E i) (A i)) (y : Tile) :
    Strip U (chartMark U I E p (boxKey E A v)) (group I (boxKey E A v) y) (keyRow p y) t := by
  let G := boxKey E A v
  have align (i) (a : i ∈ group I G y) (j) (b : j ∈ group I G y) :
      Aligned (turnE y.turn (E i)) (turnE y.turn (E j)) :=
    (tile_aligned (m.norm j (group_in.mp b).1) (ax j)
      ((group_in.mp a).2.trans (group_in.mp b).2.symm)).turn y.turn
  refine ⟨m.ordered _,fun _ _ _ q => q.1,?_,?_,?_⟩
  · intro i a
    obtain ⟨hi,e⟩ := group_in.mp a
    apply ((band.lo i hi).trans (rich i hi)).trans
    apply Nat.mul_le_mul_left
    apply card_le_card
    intro x hx
    obtain ⟨u,s⟩ := mem_filter.mp hx
    have eq : v i = y.turn := congrArg Tile.turn e
    rw [eq] at s
    exact in_col.mpr ((chart_iff e).mpr
      ⟨in_col.mp u,s.right,fun j p => (align i a j p).safe s⟩)
  · intro i a j b x _ w q _ r u h _
    obtain ⟨_,l,_⟩ := (chart_iff (group_in.mp a).2).mp q
    obtain ⟨_,_,k⟩ := (chart_iff (group_in.mp b).2).mp r
    exact (chart_iff (group_in.mp a).2).mpr ⟨u,l.trans h,k⟩
  · intro i a j b _ x q r s w l n k d x' q' r' s' w'
    exact no_exclusive_five (align _ b _ a).vertical (align _ a _ b).vertical
      l n k d (m.exclusive a b x') (m.exclusive b a q') (m.exclusive a b r')
      (m.exclusive b a s') (m.exclusive a b w')

/-- 几何分组所付的颜色数为绝对常数，与输入坐标、尺度和门槛无关。 -/
def paletteSize := Fintype.card Ink

theorem Model.layer (m : Model U I E p) (band : Band U I (128*t)) :
    ∃ (g : V → Tile) (z : Tile → X → ℝ) (B : V → X → Prop),
      Layer U B I g z t (crowdΓ paletteSize) (crowdA paletteSize) := by
  choose A ax using fun i => scale_exists (E i)
  obtain ⟨v,r⟩ := m.rich
  exact ⟨boxKey E A v,keyRow p,chartMark U I E p (boxKey E A v),
    m.strip band r ax,fun _ => (m.colors ax v).pop band⟩

end
end EpsNets3D.TwoB.Upper
