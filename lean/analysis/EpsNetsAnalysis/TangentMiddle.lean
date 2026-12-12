module

public import EpsNetsAnalysis.TangentEnds

@[expose] public section

namespace EpsNets3D.TangentBucket
noncomputable section
open scoped Classical
open Finset

open Alternation

def tile (x : ℝ) : ℤ := ⌊8*x⌋
def middle (y : ℝ) := 1/8 < y ∧ y < 3/2
def strip (j : ℤ) (A : Test) (p : Pt) :=
  middle p.2 ∧ tile p.1 = tile A.1+j ∧ inside A p

def shift (j : ℤ) (x : ℝ) := if j < 0 then x else -x

theorem Wmin {y a : ℝ} (ha : valid a) (hy : middle y) : 1/8 < W a y := by
  have px : 0 < y := by linarith [hy.1]
  have l : 1/12 ≤ a*y := by nlinarith [hy.1,ha.1]
  have u : a*y ≤ 3/2 := by nlinarith [hy.2,ha.2]
  have e := Wsq ha px.le (show a*y ≤ 2 by linarith)
  nlinarith [Wnonneg a y]

theorem tile_bounds (x : ℝ) : (tile x:ℝ) ≤ 8*x ∧ 8*x < tile x + (1:ℝ) :=
  ⟨Int.floor_le _,Int.lt_floor_add_one _⟩

theorem strip_iff {j : ℤ} {A : Test} {p : Pt} (hy : middle p.2)
    (eq : tile p.1 = tile A.1+j) :
    inside A p ↔ shift j A.1 - W A.2.val p.2 < shift j p.1 := by
  have l := Wmin A.2.property hy
  have hx := tile_bounds p.1
  have ha := tile_bounds A.1
  unfold inside horizontal shift
  split
  · rename_i h
    have he : (tile p.1:ℝ)+1 ≤ tile A.1 := by
      exact_mod_cast (show tile p.1+1 ≤ tile A.1 by omega)
    exact and_iff_left (by linarith)
  · rename_i h
    have he : (tile A.1:ℝ) ≤ tile p.1 := by
      exact_mod_cast (show tile A.1 ≤ tile p.1 by omega)
    constructor
    · intro k; linarith
    · intro k; constructor <;> linarith

theorem exclusive {j : ℤ} {A B : Test} {p : Pt} (h : strip j A p)
    (tileB : tile p.1 = tile B.1+j) (miss : ¬strip j B p) :
    shift j A.1 - shift j B.1 < W A.2.val p.2-W B.2.val p.2 := by
  have a := (strip_iff h.1 h.2.1).mp h.2.2
  have b : ¬inside B p := fun e => miss ⟨h.1,tileB,e⟩
  rw [strip_iff h.1 tileB] at b
  linarith

def key (p : Pt) : ℤ ×ₗ ℝ := toLex (tile p.1,p.2)

theorem strip_ordered (j : ℤ) : Ordered (strip j) key := by
  intro A B x y z w xy yz zw hx nx hy ny hz nz hw nw
  have le {p q : Pt} (e : key p ≤ key q) :
      tile p.1 < tile q.1 ∨ tile p.1 = tile q.1 ∧ p.2 ≤ q.2 := Prod.Lex.toLex_le_toLex.mp e
  have l := le xy
  have m := le yz
  have n := le zw
  have ex := hx.2.1
  have ey := hy.2.1
  have ez := hz.2.1
  have ew := hw.2.1
  have xx := exclusive hx (B := B) (by omega) nx
  have yy := exclusive hy (B := A) (by omega) ny
  have zz := exclusive hz (B := B) (by omega) nz
  have ww := exclusive hw (B := A) (by omega) nw
  have l' := (l.resolve_left (by omega)).2
  have m' := (m.resolve_left (by omega)).2
  have n' := (n.resolve_left (by omega)).2
  rcases le_total B.2.val A.2.val with e|e
  · have r := ridge A.2.property B.2.property e (show 0 < x.2 by linarith [hx.1.1])
      l' m' hz.1.2.le
    exact (lt_min xx zz).not_ge (r.trans (by linarith only [yy]))
  have r := ridge B.2.property A.2.property e (show 0 < y.2 by linarith [hy.1.1])
    m' n' hw.1.2.le
  exact (lt_min yy ww).not_ge (r.trans (by linarith only [zz]))

def piecesAt (j : ℤ) : Test → Pt → Prop :=
  if j = -9 then endRange true else if j = 9 then endRange false else strip j
def pieceKey (j : ℤ) : Pt → ℤ ×ₗ ℝ :=
  if j = -9 ∨ j = 9 then (fun p => toLex (0,p.1)) else key

theorem orderedAt (j : ℤ) : Ordered (piecesAt j) (pieceKey j) := by
  have endOrd (lo : Bool) :
      Ordered (endRange lo) (fun p => toLex ((0:ℤ),p.1)) := by
    intro A B x y z w xy yz zw
    apply ends_ordered lo A B x y z w
    · simpa [Prod.Lex.toLex_le_toLex] using xy
    · simpa [Prod.Lex.toLex_le_toLex] using yz
    · simpa [Prod.Lex.toLex_le_toLex] using zw
  by_cases h : j = -9
  · simpa [piecesAt,pieceKey,h] using endOrd true
  by_cases k : j = 9
  · simpa [piecesAt,pieceKey,k] using endOrd false
  simpa [piecesAt,pieceKey,h,k] using strip_ordered j

theorem positive_height {A : Test} {p : Pt} (h : inside A p) : 0 < p.2 := by
  have he : 0 < W A.2.val p.2 := by unfold inside horizontal at h; linarith
  have he' := Real.sqrt_pos.mp he
  have pa := valid.pos A.2.property
  by_contra! bad
  have e := mul_nonpos_of_nonneg_of_nonpos pa.le bad
  exact he'.not_ge (mul_nonpos_of_nonpos_of_nonneg e (by linarith))

theorem sparse {α : Type} (g : α → Pt) : Sparse (fun A x => inside A (g x)) (6*(Icc (-9:ℤ) 9).card) := by
  intro P S t ht free
  refine pieces (Icc (-9:ℤ) 9) (fun i A x => piecesAt i A (g x)) (fun i x => pieceKey i (g x))
    ?_ ?_ (fun j _ A B x y z w => orderedAt j A B (g x) (g y) (g z) (g w)) ht free
  · intro i _ A p h
    unfold piecesAt at h
    split at h
    · exact h.2
    split at h
    · exact h.2
    exact h.2.2
  intro A x h
  let p := g x
  change inside A p at h
  change ∃ j ∈ Icc (-9:ℤ) 9, piecesAt j A p
  by_cases lo : p.2 ≤ 1/8
  · refine ⟨-9,by simp,?_⟩
    rw [piecesAt,ite_eq_left rfl]
    exact ⟨⟨positive_height h,lo⟩,h⟩
  by_cases hi : 3/2 ≤ p.2
  · refine ⟨9,by simp,?_⟩
    rw [piecesAt,ite_eq_right (by decide : (9:ℤ) ≠ -9),ite_eq_left rfl]
    exact ⟨hi,h⟩
  let j := tile p.1-tile A.1
  have hj : -9 < j ∧ j < 9 := by
    have w := Wbound A.2.val p.2
    have hp := tile_bounds p.1
    have ha := tile_bounds A.1
    unfold inside horizontal at h
    unfold j
    exact_mod_cast (show -(9:ℝ) < (tile p.1:ℝ)-tile A.1 ∧ (tile p.1:ℝ)-tile A.1 < 9 by constructor <;> linarith)
  refine ⟨j,mem_Icc.mpr ⟨hj.1.le,hj.2.le⟩,?_⟩
  rw [piecesAt,ite_eq_right hj.1.ne',ite_eq_right hj.2.ne]
  exact ⟨⟨lt_of_not_ge lo,lt_of_not_ge hi⟩,by unfold j; omega,h⟩

end
end EpsNets3D.TangentBucket
